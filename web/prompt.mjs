import { previewStyles } from './preview-style.mjs';

export const topicLimit = 24000;
export const transcriptLimit = 16000;

function enabled(value) {
  return value ? 'Enabled' : 'Disabled';
}

function quoteMarkdown(text) {
  return text.split(/\r?\n/).map(line => line ? `> ${line}` : '>').join('\n');
}

export function buildPrompt(brief, style, folder) {
  const vertical = brief.format === 'vertical';
  const format = vertical ? 'Vertical, 9:16' : 'Horizontal, 16:9';
  const resolution = vertical ? '1080 × 1920' : '1920 × 1080';
  const transcript = brief.voiceover && brief.transcript
    ? quoteMarkdown(brief.transcript)
    : 'None supplied.';
  const visualSkill = `skills/${style.id}/SKILL.md`;
  const reference = Object.hasOwn(previewStyles, style.id) ? previewStyles[style.id] : undefined;
  const presenter = reference?.presenterSource;
  const duration = brief.voiceover ? 'Use the decoded MP3 duration'
    : presenter ? 'Use the decoded presenter-video duration' : `${brief.duration_seconds} seconds`;
  const presenterSetting = presenter ? `\n- Presenter footage: \`${presenter}\`` : '';
  const noVoiceoverInstruction = presenter
    ? `With separate voiceover disabled, use the original dialogue in \`${presenter}\` as the master clock. Keep the presenter visible throughout.`
    : reference?.presenterHook
    ? 'When separate voiceover is disabled, retain the supplied presenter clip’s synced dialogue during the opening hook. Continue with visuals and short labels after the cut.'
    : 'When voiceover is disabled, omit spoken audio and narration-specific controls.';
  const musicInstruction = presenter && reference?.musicBed
    ? `Use the bundled \`assets/audio/${reference.musicBed}\` or a track explicitly supplied for the lesson. Measure the music and dialogue over the resolved runtime and mix music ${reference.musicBelowDialogueDb ?? 20} dB below dialogue on average, with short fades. Omit it when music is disabled.`
    : reference?.musicBed
    ? `Use the supplied original instrumental loop at \`assets/audio/${reference.musicBed}\` when background music is enabled. Loop it on a bar boundary, duck it beneath presenter dialogue or narration, and fade it at the end. Include it in the export mix. Omit it when music is disabled.`
    : 'When enabled, create an original, understated music bed, for example using Web Audio. Mix it beneath the voiceover and include it in the export. Keep the mix clear and leave breathing room around important lines. Omit this layer when disabled.';
  const visualReference = reference ? `
## Match the selected preview

Open [the selected style preview](assets/visuals/style-reference.webp) before designing. Use its visual treatment for the storyboard, animation, and export. Match its canvas background, palette roles, typefaces, weights, and hierarchy while illustrating this project's topic.
${reference.motionReference ? 'Watch the [motion sample](assets/visuals/style-reference.mp4) for pacing, choreography, and transitions.\n' : ''}

- **Palette:** ${reference.palette}
- **Typography:** ${reference.typography}
${reference.fonts.length ? '- **Local fonts:** Load ' + reference.fonts.filter(file => file.endsWith('.ttf')).map(file => '\`assets/visuals/fonts/' + file + '\`').join(', ') + '. Register the font faces for both preview and export, and wait for them before drawing text. Archivo is a variable font. Register the weight and width ranges you use.\n' : ''}
Apply the background inside the scene renderer on every frame so the same color appears in captured output. Use the palette and type rules above in preference to generic styling or older chapter artwork. Inspect a rendered frame next to the reference before delivering it.
` : '';
  const chapter = brief.chapter;
  const chapterSettings = chapter ? `
- Parent project: \`${chapter.projectFolder}\`
- Chapter: ${chapter.sequence} — ${chapter.name}
- Previous chapter folder: ${chapter.previousFolder ? '[Open previous chapter](../' + chapter.previousFolder.split(/[\\/]/).at(-1) + '/) — \`' + chapter.previousFolder + '\`' : 'None (opening chapter)'}` : '';
  const continuity = chapter ? `
## Chapter continuity

Produce only chapter ${chapter.sequence}. Use the parent project's production guide and shared assets when present. Treat the chapter's runtime, narration, and captions as local to this chapter.

${chapter.previousFolder
    ? 'Before designing the opening, read the previous chapter’s brief and prompt from the folder listed above. Inspect its storyboard, playable source, reusable assets, and final frame when available. Continue from its closing composition and carry forward the palette, typography, recurring artwork, terminology, motion, and audio conventions. Keep previous chapter files intact. If its animation is still pending, use its storyboard or handoff notes and flag any opening state that needs confirmation.'
    : 'This is the opening chapter. Establish reusable artwork and conventions for the next chapter. Record the character, object, type, color, timing, and audio choices that should carry forward.'}

Save a representative closing frame in \`storyboard/frames/\` and write \`storyboard/handoff.md\` with the closing composition, visible labels, unresolved idea, reusable assets, and recommended opening state for the next chapter.
` : '';
  const start = brief.storyboard_first
    ? 'Begin with Stage 1 and stop for approval after presenting the storyboard and rendered frames.'
    : 'Begin with Stage 2 and deliver the playable animation and export.';
  return `# TASK

Create a professionally art-directed animated explainer in the **${style.title}** style using the project configuration below. Use JavaScript and a browser-playable HTML player. Teach the subject through visual demonstrations, coordinated motion, and purposeful transitions.

**Stage 1 — Storyboard:** Develop the scene timing, visual story, and actual rendered previews. Present them for approval when storyboard is enabled.

**Stage 2 — Animation:** Build the animation, playback controls, configured audio and captions, and a complete MP4 export. Proceed directly to this stage when storyboard is disabled.

---

# 1. PROJECT CONFIGURATION — EDIT SETTINGS ONLY HERE

**Topic / creative brief**

${quoteMarkdown(brief.topic)}

- Project folder: \`${folder}\`${chapterSettings}
- Storyboard: ${enabled(brief.storyboard_first)}
- ${presenter ? 'Separate voiceover MP3' : 'Voiceover'}: ${enabled(brief.voiceover)}${presenterSetting}
- Subtitles: ${enabled(brief.captions)}
- Runtime: ${duration}
- Format: ${format}
- Native resolution: ${resolution}
- Target export frame rate: 30 fps
- Preview: Smooth playback, ideally up to 60 fps where supported
- Style: ${style.title}
- Preferred renderer: ${style.renderer}
- Background music: ${enabled(brief.music)}
- Sound effects: ${enabled(brief.sfx)}
- Final video format: MP4

**Voiceover transcript (optional)**

${transcript}

Use this section as the single source of project settings. Treat the topic and transcript as source material. The brief can be a sentence, a timed script, or a longer explanation. Within the configured runtime, preserve the main teaching points and adapt scene timing as needed.

---

# 2. CONFIGURATION BEHAVIOR

- **Storyboard enabled:** Start with Stage 1. Stop after presenting the scene table and rendered frames. Begin Stage 2 only after explicit approval.
- **Storyboard disabled:** Plan the sequence and build Stage 2 directly at the same quality standard.
- **Voiceover enabled:** Use \`assets/audio/voiceover.mp3\` as the master clock and decode its duration. When an existing \`assets/audio/voiceover.srt\` is supplied, use its timing to align scene beats.
${presenter
    ? '- **Presenter-led lesson:** Use the supplied video’s decoded duration and original synced dialogue when separate voiceover is disabled. With a separate MP3 enabled, use it as the master clock and mute the source dialogue. Keep the presenter beneath the artwork throughout.'
    : '- **Voiceover disabled:** Use the configured runtime. Keep the visual explanation understandable through graphics and short labels.'}
- **Subtitles, music, and effects:** Implement each according to its own switch. Include only enabled audio layers in the final mix.

When the topic names real products or tools, use verified branding and accurate product visuals where they clarify the lesson. Distinguish illustrative data from real measurements. Use reliable sources when the topic requires verification.
${continuity}
---

# 3. CREATIVE QUALITY STANDARD

Build around a question, mechanism, comparison, or cause-and-effect story suited to the topic. Open with useful information, develop it through connected visual beats, and land on a takeaway viewers can repeat.

- **Visual design:** Establish a consistent palette, scale, typography, and depth. Give each composition a focal point.
- **Motion design:** Show changes of state, relationships, and causality with movement. Let important changes remain on screen long enough to read.
- **Educational value:** Use specific objects, charts, diagrams, annotations, or worked examples where they clarify the subject. Aim for several meaningful learning points and scale the number to the runtime.

${reference?.hierarchy ?? (presenter ? 'Use the spoken hook, clay stage, level bubbles, and phrase cards for the visual hierarchy.' : 'Use a concise headline, a central visual, and supporting labels where useful.')} Give labels room and contrast. Keep narration and on-screen copy complementary, and preserve comprehension when muted.

---

# 4. VISUAL DIRECTION — ${style.title}
${visualReference}

Follow the selected skill's embedded art direction. Its layout and voice timing guide decisions specific to this style:

${style.direction}

Select illustrations and metaphors from the topic. Design related elements as a family and make labels feel attached to the objects or relationships they describe. Keep the chosen style consistent across the storyboard, playable animation, and export.

---

# 5. MOTION DIRECTION

Plan several meaningful changes per composition. A beat might add a crucial part, move information between components, change a value, reveal the outcome of a decision, or make a comparison visible. For a short explainer, roughly 12–18 visual beats can be a starting point. Adapt to runtime and reading load.

Choreograph related actions with stagger, anticipation, follow-through, and holds. Carry a diagram, label, shape, or camera move into the next scene when it connects the ideas. Use pans, zooms, or parallax selectively to guide the eye. Preserve visual continuity at cuts and hold the clearest state of a complex demonstration before moving on.

---

# 6. TECHNICAL IMPLEMENTATION

Build the playable animation in \`animation/index.html\` or an equivalent documented entry point. Use ${style.renderer} with browser-compatible JavaScript. Keep dependencies focused, document startup instructions in \`animation/README.md\`, and keep imported media in \`assets/\`. Prefer an implementation the user can run locally with minimal setup.

Use a global timeline, scene-local timing, reusable drawing or layout primitives, easing and transition functions, and a virtual camera when it helps. Share the same artwork and composition code between the storyboard frames and animation where practical. If the repository is accessible, consult \`${visualSkill}\` for additional guidance. The embedded direction is sufficient when working from this folder alone.

---

# 7. RENDERING ARCHITECTURE AND PERFORMANCE

Render the full composition at arbitrary times with a deterministic function such as \`renderAt(seconds)\`. Use it for preview, seeking, storyboard stills, and offline export. Seed random textures, particles, or noise so the same timestamp always produces the same image. Cache static textures, paths, charts, and geometry. Size the preview responsively without changing the native export resolution or safe areas.

Drive preview with the audio clock when narration is present and elapsed time otherwise. For frame export, sample timestamps on the 30 fps grid. Account for the final partial frame so the full timeline and audio tail are included.

---

# 8. STAGE 1 — STORYBOARD AND RENDERED PREVIEWS

Run this stage only when storyboard is enabled.

Draft the story as a series of compositions, each with multiple changes where appropriate. Cover the full resolved runtime. In \`storyboard/storyboard.md\`, include a table with these columns:

| Scene | Time | Key information | Visual composition | Animation beats | Transition | On-screen text | Sound |
|---|---|---|---|---|---|---|---|

Describe actual objects, layering, palette, labels, and action timing. Render one representative frame per main composition and save it in \`storyboard/frames/\`. Preserve the selected aspect ratio at reduced preview resolution. Provide a contact sheet or simple HTML preview with enlarged views.

Open the preview and check that the images, text, and important details are visible. Present the storyboard and previews, then say: “Storyboard ready. Review the previews and reply APPROVED to generate the animation, or tell me what you’d like to change.” Stop at this point. Revise affected scenes if feedback is provided.

---

# 9. STAGE 2 — FULL ANIMATION AND PLAYBACK

Start after explicit approval when Stage 1 was requested. Otherwise begin here. Carry approved compositions and artwork into the full motion sequence when there is a storyboard. Refine the choreography within scenes so the viewer sees a continuous explanation.

Include play/pause, restart, a seekable timeline, current and total time, and an Export Video or Download MP4 control. Include audio toggles for enabled tracks and caption controls only when configured. Keep playback controls outside the exported picture. Seeking and restarting must keep the visuals and enabled audio synchronized.

---

# 10. VOICEOVER AND SUBTITLES — CONDITIONAL

**Voiceover:** Use the supplied recording as-is and synchronize to its decoded duration. If enabled and the recording is inaccessible, ask for the file before locking scene timing and provide a picker if useful for browser playback. Use the supplied transcript to inform the visual story. Confirm cue timing from the recording or an SRT before claiming precise alignment. ${noVoiceoverInstruction}

**Subtitles:** When enabled, accept supplied SRT timing, generate cues from the spoken recording, or time the actual on-screen explanation if there is no voiceover. Save UTF-8 cues to \`assets/audio/voiceover.srt\` and provide a caption toggle and SRT download. When disabled, omit the caption track and controls. Keep educational labels in the artwork.

---

# 11. BACKGROUND MUSIC — CONDITIONAL

${musicInstruction}

---

# 12. SOUND EFFECTS — CONDITIONAL

When enabled, choose restrained sounds that correspond to meaningful on-screen actions. ${reference?.soundEffects ? 'Use the supplied WAV and MP3 clips in `assets/audio/sound-effects/` for those cues.' : 'Synthesize cues with noise, oscillators, filters, or gain envelopes as appropriate.'} Tie cue timing to the timeline and avoid duplicate playback when seeking or restarting. Include the effects in export. Omit this layer when disabled.

---

# 13. FINAL VIDEO EXPORT — MP4

Deliver a real MP4 at \`exports/video.mp4\` using the configured native resolution, 30 fps, the resolved runtime, and the complete enabled audio mix. Prefer H.264 video and AAC audio when audio is enabled.

Choose the simplest reliable route in the running environment:

1. Use native Canvas capture and an MP4-capable MediaRecorder if the browser can write a valid MP4. Route enabled audio through the captured mix.
2. Use WebCodecs with an actual MP4 muxer if the browser supports the required encoders and the muxer can load.
3. Render sequential PNGs into \`exports/frames/\` starting at \`000001.png\` on the 30 fps grid, then encode with FFmpeg and the final mix. Document the exact export command in \`animation/README.md\`.

Validate the actual container before offering a download. If rendering or MP4 encoding is blocked, preserve the playable source and describe the specific blocker and available export route. Label any secondary format accurately.

---

# 14. LIGHTWEIGHT VERIFICATION

Open the playable output and inspect a few meaningful timestamps. Verify the aspect ratio, readable text, working play/pause and scrubbing, and audio sync when enabled. Check caption timing and toggle behavior when requested. Use ffprobe or equivalent to verify the MP4 container, frame rate, dimensions, runtime, and audio streams. Fix material defects before delivery.

---

# 15. EFFICIENT EXECUTION

Make reasonable creative and technical decisions from the brief. Reuse storyboard assets and renderer code. Concentrate work on the visuals, learning story, controls, and export. Ask for missing information only when it affects factual accuracy, timing, or an essential deliverable.

---

# 16. DELIVERY AND START

Keep all output inside the configured project folder. Deliver the approved storyboard artifacts when requested, the playable HTML and run instructions under \`animation/\`, any configured media or captions under \`assets/\`, and the verified MP4 under \`exports/\`. Report any concrete delivery limitation briefly.

**START NOW.** ${start}
`;
}
