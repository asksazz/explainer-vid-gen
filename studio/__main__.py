"""Local explainer video project commands."""

import argparse
import json
from pathlib import Path
import re
from shutil import copyfile
import subprocess
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
FORMATS = {"horizontal": (1920, 1080), "vertical": (1080, 1920)}
PROJECT_FOLDERS = (
    "script", "storyboard/frames", "assets/audio", "assets/visuals",
    "animation", "exports/frames",
)


def slug(value):
    if len(value) >= 64 or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", value):
        raise argparse.ArgumentTypeError("Use lowercase words or digits separated by hyphens.")
    return value


def style_details(name):
    path = SKILLS / name / "SKILL.md"
    if not path.is_file():
        raise ValueError(f"Unknown style: {name}")
    source = path.read_text()
    title = re.search(r"^# (.+)$", source, re.M)
    sections = re.search(r"^## Renderer\n\n(.+?)\n\n## Art direction\n\n(.+?)(?=\n## |\Z)", source, re.M | re.S)
    if not title or not sections:
        raise ValueError(f"{name} must define a title, Renderer and Art direction.")
    return title[1], sections[1].strip(), sections[2].strip()


def list_styles(_args):
    for path in sorted(SKILLS.glob("*/SKILL.md")):
        if re.search(r"^## Renderer$", path.read_text(), re.M):
            name = path.parent.name
            title, renderer, _ = style_details(name)
            print(f"{name:24} {title} ({renderer})")


def add_style(args):
    for value in (args.title, args.renderer, args.direction):
        if not value.strip() or len(value.splitlines()) != 1:
            raise ValueError("Title, renderer and direction must each be a nonempty single line.")
    folder = SKILLS / args.slug
    folder.mkdir()
    (folder / "SKILL.md").write_text(
        f"---\nname: {args.slug}\ndescription: >-\n"
        f"  Design explainer scenes in the {args.title} visual style.\n---\n"
        f"# {args.title}\n\n## Renderer\n\n{args.renderer}\n\n"
        f"## Art direction\n\n{args.direction}\n\n## Workflow\n\n"
        "Use the explainer-video skill for the shared production workflow.\n"
    )
    print(folder)


def project_path(name):
    return ROOT / "videos" / name


def style_profile(name):
    profile = SKILLS / name / "profile.json"
    return json.loads(profile.read_text()) if profile.is_file() else {}


def copy_profile_assets(folder, brief, profile):
    presenter = profile.get("presenterSource")
    if presenter:
        (folder / presenter).parent.mkdir(parents=True, exist_ok=True)
    public = ROOT / "public"
    if profile.get("motionReference"):
        for extension in ("webp", "mp4"):
            copyfile(public / "previews" / f"{brief['style']}.{extension}",
                     folder / "assets/visuals" / f"style-reference.{extension}")
    if brief["music"] and profile.get("musicBed"):
        music = profile["musicBed"]
        copyfile(public / "preview-music" / music, folder / "assets/audio" / music)
    if brief["sfx"] and profile.get("soundEffects"):
        destination = folder / "assets/audio/sound-effects"
        destination.mkdir()
        for effect in profile["soundEffects"]:
            copyfile(public / "sound-effects" / effect, destination / effect)


def new_project(args):
    style_details(args.style)
    profile = style_profile(args.style)
    presenter = profile.get("presenterSource")
    if not args.topic.strip():
        raise ValueError("Enter a topic.")
    if args.duration <= 0:
        raise ValueError("Duration must be positive.")
    if args.captions and not (args.voiceover or presenter):
        raise ValueError("Enable voiceover to request captions.")
    folder = project_path(args.project)
    folder.mkdir(parents=True)
    for subfolder in PROJECT_FOLDERS:
        (folder / subfolder).mkdir(parents=True)
    brief = {
        "topic": args.topic.strip(),
        "style": args.style,
        "format": args.format or profile.get("defaultFormat", "horizontal"),
        "duration_seconds": None if args.voiceover or presenter else args.duration,
        "storyboard_first": args.storyboard_first,
        "voiceover": args.voiceover,
        "captions": args.captions,
        "music": args.music,
        "sfx": args.sfx,
    }
    copy_profile_assets(folder, brief, profile)
    (folder / "brief.json").write_text(json.dumps(brief, indent=2, ensure_ascii=False) + "\n")
    print(folder)


def load_project(name):
    folder = project_path(name)
    return folder, json.loads((folder / "brief.json").read_text())


def build_prompt(folder, brief):
    style = slug(brief["style"])
    title, renderer, direction = style_details(style)
    profile = style_profile(style)
    presenter = profile.get("presenterSource")
    width, height = FORMATS[brief["format"]]
    lines = [
        "Create a playable animated explainer on this topic:",
        brief["topic"], "",
        f"Visual style: {title}. Rendering approach: {renderer}.",
        direction, "",
        f"Compose for {width} × {height} at 30 fps, with layout designed for that aspect ratio.",
    ]
    if profile.get("motionReference"):
        lines.append("Watch assets/visuals/style-reference.mp4 and inspect assets/visuals/style-reference.webp before building.")
    if brief["storyboard_first"]:
        lines.append(
            "First deliver a timed storyboard with narration or on-screen copy, visual action "
            "and representative preview frames. Stop and wait for approval before animating."
        )
    else:
        lines.append("Plan a timed sequence of scenes and proceed directly to the playable animation.")
    if brief["voiceover"]:
        lines.append(
            "Use the attached voiceover MP3 as the master clock and match its full duration. "
            "If an SRT is attached, use its cue timing to align scene beats. "
            "If the MP3 is missing, request it before animating."
        )
        transcript = folder / "script/voiceover.txt"
        if transcript.is_file() and transcript.read_text().strip():
            lines.extend(["", "Voiceover transcript:", transcript.read_text().strip(), ""])
        if brief["captions"]:
            lines.append(
                "Provide an SRT file and a captions toggle. If no SRT is supplied, "
                "transcribe and time the recording or request a timed SRT if needed."
            )
    elif presenter:
        lines.append(f"Use the decoded duration and original dialogue of {presenter} as the master clock.")
        if brief["captions"]:
            lines.append("Provide an SRT and a captions toggle, timed to the presenter’s dialogue.")
    else:
        lines.append(f"Target duration: {brief['duration_seconds']} seconds.")
    lines.extend([
        "Include background music." if brief["music"] else "Leave background music off.",
        "Add short sound effects on meaningful beats." if brief["sfx"] else "Leave sound effects off.",
        "Keep narration clear above music and effects when present.",
        "Build a player with play, pause and time scrubbing. Seek both audio and visuals together.",
        "Provide a 30 fps MP4 export with the full timeline and selected audio. "
        "If browser MP4 encoding is unavailable, provide a deterministic frame export and local MP4 build instructions.",
    ])
    return "\n".join(lines) + "\n"


def write_prompt(args):
    folder, brief = load_project(args.project)
    prompt = build_prompt(folder, brief)
    if args.save:
        target = folder / "prompt.md"
        target.write_text(prompt)
        print(target)
    else:
        print(prompt, end="")


def export_mp4(args):
    folder, brief = load_project(args.project)
    frames = folder / "exports/frames"
    expected = [f"{index:06d}.png" for index in range(1, len(list(frames.glob("*.png"))) + 1)]
    if not expected or sorted(path.name for path in frames.glob("*.png")) != expected:
        raise ValueError("Supply contiguous PNG frames starting with exports/frames/000001.png.")
    audio = args.audio
    if audio is None and brief["voiceover"]:
        if brief["music"] or brief["sfx"]:
            raise ValueError("Pass --audio with the final mix including voiceover and the selected audio layers.")
        audio = folder / "assets/audio/voiceover.mp3"
    if audio is None and (brief["music"] or brief["sfx"]):
        raise ValueError("Pass --audio with the final music/effects mix.")
    if audio is not None and not audio.is_file():
        raise ValueError(f"Audio file not found: {audio}")
    width, height = FORMATS[brief["format"]]
    output = folder / "exports/video.mp4"
    with TemporaryDirectory(dir=output.parent) as temp:
        encoded = Path(temp) / output.name
        command = [
            "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error",
            "-framerate", "30", "-i", str(frames / "%06d.png"),
        ]
        if audio is not None:
            command.extend(["-i", str(audio), "-map", "0:v:0", "-map", "1:a:0",
                            "-af", "apad", "-c:a", "aac"])
        command.extend([
            "-vf", f"scale={width}:{height}:force_original_aspect_ratio=decrease,"
            f"pad={width}:{height}:(ow-iw)/2:(oh-ih)/2,setsar=1",
            "-t", f"{len(expected) / 30:.9f}",
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            str(encoded),
        ])
        subprocess.run(command, check=True)
        encoded.replace(output)
    print(output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("list-styles").set_defaults(run=list_styles)
    add = commands.add_parser("add-style")
    add.add_argument("slug", type=slug)
    for field in ("title", "renderer", "direction"):
        add.add_argument(f"--{field}", required=True)
    add.set_defaults(run=add_style)
    new = commands.add_parser("new")
    new.add_argument("project", type=slug)
    new.add_argument("--topic", required=True)
    new.add_argument("--style", required=True, type=slug)
    new.add_argument("--format", choices=FORMATS)
    new.add_argument("--duration", type=int, default=30, help="Seconds for a video without voiceover")
    for option in ("storyboard-first", "voiceover", "captions"):
        new.add_argument(f"--{option}", action="store_true")
    for option in ("music", "sfx"):
        new.add_argument(f"--{option}", action=argparse.BooleanOptionalAction, default=True)
    new.set_defaults(run=new_project)
    prompt = commands.add_parser("prompt")
    prompt.add_argument("project", type=slug)
    prompt.add_argument("--save", action="store_true")
    prompt.set_defaults(run=write_prompt)
    export = commands.add_parser("export")
    export.add_argument("project", type=slug)
    export.add_argument("--audio", type=Path)
    export.set_defaults(run=export_mp4)
    args = parser.parse_args()
    try:
        args.run(args)
    except (OSError, ValueError, KeyError, subprocess.CalledProcessError) as error:
        parser.exit(1, f"Error: {error}\n")


if __name__ == "__main__":
    main()
