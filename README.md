# Explainer Video Generator

Choose a visual style, configure a brief, and generate a production prompt for Codex, Claude, or another coding agent. The app creates the project folder. The agent creates the storyboard, playable animation, and video inside it.

Based on [Explainer Videos with Claude](https://claude.ai/artifact/V2ZdmTZ3o6MUYG7ffBVWkw).

## Open the prompt generator

With Node.js 20.19+ or 22.12+, run these commands from the repository root:

```sh
npm ci
npm run sync:reference
npm run dev
```

Open the local URL printed in the terminal, normally `http://127.0.0.1:5173/`. Node runs the app and writes project files. Python is only needed if you use the optional CLI below.

1. Pick a style card to open video setup and play its sample. Enter a topic or paste a longer creative brief or timed script. Edit the suggested folder name and set the format, duration, and optional storyboard, caption, and audio settings.
2. Select **Create folder and prompt**. The app creates `videos/<folder-name>/` with production subfolders and `brief.json`. Choose a new name if that folder already exists.
3. For the source artifact's built-in styles, **Copy prompt** copies `prompt.md` for Claude. Open **Local agent prompt** to copy `agent-prompt.md` for an agent with local file access. If you selected voiceover, attach the MP3 (and optional SRT) in Claude or put the files in the local project's `assets/audio/` folder for the local agent.

The web app discovers visual skills in `skills/` when you load the page. For a build you can preview locally, run `npm run build` followed by `npm start`.

The built-in styles use the original templates and setting substitutions from the linked artifact. `npm run sync:reference` downloads the templates into an ignored local cache. The local agent prompt uses the app's production brief with output paths, chapter handoffs, and embedded art direction. Built-in styles also copy the reference frame to `assets/visuals/style-reference.webp` and bundle fonts and licenses under `assets/visuals/fonts/` as applicable. Custom styles use the local production brief as `prompt.md`.

### English Clay Cutouts

Choose **English Clay Cutouts** for the portrait style used in [Don't Always Say “Bye”!](public/previews/english-clay-cutouts.mp4). Enter the headline and phrases in speaking order, then add the new recording as `assets/video/presenter.mp4` in the generated project. Select **Approve storyboard first** to review the title and scenes before animation.

The [visual skill](skills/english-clay-cutouts/SKILL.md) covers cutout entrances, clay acting, moving speech bubbles, paper lettering and music 30 dB below speech. The sample and enabled audio assets travel with each project. The generator prepares a brief for the production agent.

```sh
python3 -m studio new greetings --style english-clay-cutouts --topic "Three ways to greet a friend" --storyboard-first
python3 -m studio prompt greetings --save
```

### English A1 to C2

Choose **English A1 to C2** to preview the finished portrait sample and create a presenter-led lesson. The preset defaults to portrait and direct production. Enter the new lesson brief, create the project, and add the talking-head recording as `assets/video/presenter.mp4`. With the default audio settings, the recording supplies the narration and sets the runtime. The generated project includes the reference video, still, music and sound effects, and a topic-specific prompt.

The [reusable prompt](resources/english-a1-to-c2-prompt.md) contains the full production instructions. The [visual skill](skills/english-a1-to-c2/SKILL.md) is the generator’s source for those directions.

### Add a chapter to an existing project

In the setup panel, set **Save as** to **Chapter in an existing project**, select a folder under `videos/`, and enter a chapter name and brief. The sequence starts at 1 and defaults to the next number. Chapters inherit the project's style and format when those settings exist.

Chapter 1 goes in a folder such as `videos/my-video/chapters/01-introduction/`. Chapter 2's local agent prompt links to Chapter 1's folder and tells the agent to reuse its visuals and start from its closing state. Each local chapter prompt asks for a closing frame and handoff notes for the next one. Open the parent project in the agent so it can read both chapter folders.

The 20 built-in previews in `public/previews/` are WebP frames and short MP4 clips rendered from the sample scenes in the linked artifact.

## Create a project from the optional CLI

Use Python 3.10 or newer from the repository root.

```sh
python3 -m studio list-styles
python3 -m studio new water-cycle --style paper-cut-out \
  --topic "How evaporation, condensation and precipitation move water" \
  --duration 30 --storyboard-first --no-music --no-sfx
python3 -m studio prompt water-cycle --save
```

Paste `videos/water-cycle/prompt.md` into a new Claude chat or ask a coding agent in this repository to produce the project from the brief. With `--storyboard-first`, approve the storyboard and preview frames before animation begins. Omit the flag to go straight to the playable video.

- Choose `--format horizontal` for 1920 × 1080 or `--format vertical` for 1080 × 1920.
- With `--voiceover`, place the recording in `assets/audio/voiceover.mp3` and attach it when sending the prompt. The MP3 determines the runtime. Add `script/voiceover.txt` before generating the prompt to include the optional script.
- Put a timed transcript in `assets/audio/voiceover.srt` and attach it with the MP3 for scene synchronization. Use `--captions` to request an SRT deliverable and a player captions toggle. The subtitle skill describes how to produce or verify the cues.
- Music and effects are enabled by default. Toggle them independently with `--no-music` and `--no-sfx`.

## Production folders

```text
skills/                        20 visual skills and four workflow skills
resources/script-style-guide.md  Optional guide shared across videos
studio/                        Python CLI
videos/<project>/
  brief.json                   Editable production settings
  prompt.md                    Generated by prompt --save
  script/                      Voiceover copy
  storyboard/frames/           Storyboard and preview frames
  assets/audio/                Voiceover, SRT, music, effects and mixes
  assets/visuals/              Video-specific images, fonts and source notes
  animation/                   Playable source and its build instructions
  exports/frames/              Numbered PNG frames for local encoding
  exports/video.mp4             Final export
```

The script guide skill extracts reusable techniques from three to five reference scripts. The script skill applies the guide to an original, runtime-appropriate narration. Each skill is a standalone `SKILL.md` that an agent can read directly.

## Export from rendered frames

Use the player’s MP4 export when it provides one. For local encoding, install FFmpeg with H.264 and AAC support and render sequential PNGs into `exports/frames/` starting at `000001.png`, with one frame per 1/30 second. Then run:

```sh
python3 -m studio export water-cycle
```

For a voiceover-only brief, export automatically uses the project's MP3. If music or effects are enabled, pass the final mixed track with `--audio path/to/mix.wav`. The encoder uses the frame sequence for runtime and pads or trims the audio to fit. The caption toggle belongs to the player. To produce an MP4 with visible captions, render the frames with captions enabled.

## Add skills

```sh
python3 -m studio add-style blueprint \
  --title "Blueprint" --renderer "Canvas 2D" \
  --direction "Reveal white technical linework over a navy drafting grid."
python3 -m studio list-styles
```

The new style becomes available to `new` and `prompt` immediately. For a workflow skill, create `skills/<name>/SKILL.md` with `name` and `description` frontmatter and concise Markdown instructions. `AGENTS.md` tells coding agents where to find the project skills. Edit a project's `brief.json` and regenerate its prompt to change its settings.
