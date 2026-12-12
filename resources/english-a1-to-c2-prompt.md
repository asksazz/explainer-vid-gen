# TASK

Create a professionally art-directed animated explainer in the **English A1 to C2** style using the project configuration below. Use JavaScript and a browser-playable HTML player. Teach the subject through visual demonstrations, coordinated motion, and purposeful transitions.

**Stage 1 — Storyboard:** Develop the scene timing, visual story, and actual rendered previews. Present them for approval when storyboard is enabled.

**Stage 2 — Animation:** Build the animation, playback controls, configured audio and captions, and a complete MP4 export. Proceed directly to this stage when storyboard is disabled.

---

# 1. PROJECT CONFIGURATION — EDIT SETTINGS ONLY HERE

**Topic / creative brief**

> [Paste the new lesson’s hook, the phrases and their situations, and the closing question. Include a timed transcript if available.]

- Project folder: `[new lesson folder]`
- Storyboard: Disabled
- Separate voiceover MP3: Disabled
- Presenter footage: `assets/video/presenter.mp4`
- Subtitles: Disabled
- Runtime: Use the decoded presenter-video duration
- Format: Vertical, 9:16
- Native resolution: 1080 × 1920
- Target export frame rate: 30 fps
- Preview: Smooth playback, ideally up to 60 fps where supported
- Style: English A1 to C2
- Preferred renderer: JavaScript, WebGL, Canvas 2D, and Web Audio
- Background music: Enabled
- Sound effects: Enabled
- Final video format: MP4

**Voiceover transcript (optional)**

None supplied.

Use this section as the single source of project settings. Treat the topic and transcript as source material. The brief can be a sentence, a timed script, or a longer explanation. Within the configured runtime, preserve the main teaching points and adapt scene timing as needed.

---

# 2. CONFIGURATION BEHAVIOR

- **Storyboard enabled:** Start with Stage 1. Stop after presenting the scene table and rendered frames. Begin Stage 2 only after explicit approval.
- **Storyboard disabled:** Plan the sequence and build Stage 2 directly at the same quality standard.
- **Voiceover enabled:** Use `assets/audio/voiceover.mp3` as the master clock and decode its duration. When an existing `assets/audio/voiceover.srt` is supplied, use its timing to align scene beats.
- **Presenter-led lesson:** Use the supplied video’s decoded duration and original synced dialogue when separate voiceover is disabled. With a separate MP3 enabled, use it as the master clock and mute the source dialogue. Keep the presenter beneath the artwork throughout.
- **Subtitles, music, and effects:** Implement each according to its own switch. Include only enabled audio layers in the final mix.

When the topic names real products or tools, use verified branding and accurate product visuals where they clarify the lesson. Distinguish illustrative data from real measurements. Use reliable sources when the topic requires verification.

---

# 3. CREATIVE QUALITY STANDARD

Build around a question, mechanism, comparison, or cause-and-effect story suited to the topic. Open with useful information, develop it through connected visual beats, and land on a takeaway viewers can repeat.

- **Visual design:** Establish a consistent palette, scale, typography, and depth. Give each composition a focal point.
- **Motion design:** Show changes of state, relationships, and causality with movement. Let important changes remain on screen long enough to read.
- **Educational value:** Use specific objects, charts, diagrams, annotations, or worked examples where they clarify the subject. Aim for several meaningful learning points and scale the number to the runtime.

Use the spoken hook, clay stage, level bubbles, and phrase cards for the visual hierarchy. Give labels room and contrast. Keep narration and on-screen copy complementary, and preserve comprehension when muted.

---

# 4. VISUAL DIRECTION — English A1 to C2

## Match the selected preview

Open [the selected style preview](assets/visuals/style-reference.webp) before designing. Use its visual treatment for the storyboard, animation, and export. Match its canvas background, palette roles, typefaces, weights, and hierarchy while illustrating this project's topic.
Watch the [motion sample](assets/visuals/style-reference.mp4) for pacing, choreography, and transitions.


- **Palette:** Warm cream #F3EEE8 with a peach-tinted vignette, cards #FFFDF8 and ink #2E2A3A. Butter #F6D57A, mint #9FD8C3, sky #9CC3EA, peach #F4B8A0 and lavender #B9A7E3 color the clay.
- **Typography:** Heavy system sans-serif for sentence-case phrases and CEFR badges. Match the sample’s short, high-contrast cards.

Apply the background inside the scene renderer on every frame so the same color appears in captured output. Use the palette and type rules above in preference to generic styling or older chapter artwork. Inspect a rendered frame next to the reference before delivering it.


Follow the selected skill's embedded art direction. Its layout and voice timing guide decisions specific to this style:

Create a presenter-led English lesson with a tactile clay diorama above a fixed, rounded talking-head window. Use the bundled finished video as the reference for composition, material, pacing, typography, and the relative level of each audio layer.

**Inputs and master clock.** Put the new lesson’s recording at `assets/video/presenter.mp4`. Keep its original dialogue synchronized with the footage for the full decoded runtime. Use supplied transcript or SRT cues as a starting point and verify each label and phrase against its audible onset. When the brief explicitly enables a separate voiceover MP3, use that recording as the dialogue and master clock, keep the presenter’s source audio muted, and align the footage to it. Request the missing presenter or enabled voice track before locking timing. Use supplied audio only, with a local file picker if an attachment cannot be resolved. The sample presenter, script, and timings are references.

**Frame and crop.** Prefer portrait 1080 × 1920 at 30 fps. Reserve at least 14% top, 14% bottom, and 6% on each side. Remove baked borders from the source first, then crop 20% from the top of the visible presenter image. Preserve proportions and adjust the horizontal crop to keep the eyes, face, and useful gestures in the shot. Keep the lower window fixed throughout. For the approved 360 × 640 preview, its width is about 316 px, its bottom is at y=550, and its corner radius is 18 px. Place the clay composition above, with the phrase card in the gap just above the presenter. If the brief calls for landscape, retain the same top-to-bottom hierarchy and adapt scale and framing to that canvas.

**Clay and type.** Put rounded matte clay figures and specific story props on a small rounded plinth. Use soft studio lighting, gentle contact shadows, a warm cream backdrop with a peach-tinted vignette, and rounded forms with readable silhouettes. Use cream #F3EEE8, off-white cards #FFFDF8, and ink #2E2A3A. Assign the level accents consistently: A1 butter #F6D57A, A2 mint #9FD8C3, B1 sky #9CC3EA, B2 butter #F6D57A, C1 peach #F4B8A0, C2 lavender #B9A7E3. Match the sample’s heavy system sans-serif, level badges, and sentence-case phrases. At 360 × 640, use roughly 18–20 px phrase text, with 13 px level badges. Keep prose headlines and slide numbers out of the picture. The cards teach the phrases even when subtitles are off.

**Lesson beats.** Open on the presenter’s hook with an immediate action in clay. When the hook names the baseline phrase, show its phrase card on the first spoken word. Reveal the A1 and C2 range markers only at the appropriate spoken beats when the hook introduces that range. For each level, bring in the clay bubble when the level is said, then display the full phrase at the start of the spoken phrase. Design distinct situations that show when each expression fits. For example, a quick hello, a casual encounter, a catch-up, and a supportive check-in can be differentiated through staging and props. Use the new brief’s wording and situations. Treat CEFR labels as the lesson’s organization and keep situational differences clear. Close on the presenter’s question or call to action with a readable recap of the lesson’s phrases. Stage recap bubbles in pairs when there are six.

**Motion.** Use restrained squash, a brief overshoot, and soft settling for bubbles, plus one meaningful prop or character action at each change of context. Tie arrival and movement to specific spoken cues. Keep the clay stage grounded with a slow orbit or lateral reframe and carry the plinth or bubble motion through transitions. Hold readable phrases. Inside the fixed presenter window, start an eye-anchored 8% punch-in over about 0.25 seconds on the hook, hold through the first question, then ease back. Keep the presenter mostly steady through the levels. If the lesson softens into an empathetic line, use a 4% slow push. Ease back on the closing question. Adapt these moves to the actual recording.

**Audio cues.** When music is enabled, use the bundled background track or a different track named in the brief. Keep it 20 dB below the presenter dialogue on average, with a short fade in and a gentle fade out inside the timeline. When effects are enabled, use `assets/audio/sound-effects/wrong.wav` on the opening baseline phrase card when the hook explicitly calls out an overused phrase. Use `Tick @AliDesign2022.wav` for other standalone phrase cards and `bubble_1.mp3` for clay bubble arrivals, including one sound per simultaneous recap pair. When a bubble and card enter together, use one bubble cue. Trim leading silence from samples, especially the roughly 0.49 s before the bubble attack. Keep cue levels below distracting peaks. Subtitles, music, and effects follow the project switches independently.

**Build and verify.** Proceed straight to the playable animation and export unless the brief requests storyboard approval. Reuse the reference renderer’s material, lighting, safe-area geometry, and camera helpers if the source is accessible. Build a deterministic scene and cue timeline against the selected recording, draw the entire composition into one canvas, and ship play/pause, restart, seek, enabled audio toggles, and an MP4 download. Verify the hook, each label and phrase onset, the recap, and the last frame against the audio. Check the native export is 30 fps H.264 MP4 with the intended AAC mix. Ship the player under `animation/` and the verified native video at `exports/video.mp4`.

Select illustrations and metaphors from the topic. Design related elements as a family and make labels feel attached to the objects or relationships they describe. Keep the chosen style consistent across the storyboard, playable animation, and export.

---

# 5. MOTION DIRECTION

Plan several meaningful changes per composition. A beat might add a crucial part, move information between components, change a value, reveal the outcome of a decision, or make a comparison visible. For a short explainer, roughly 12–18 visual beats can be a starting point. Adapt to runtime and reading load.

Choreograph related actions with stagger, anticipation, follow-through, and holds. Carry a diagram, label, shape, or camera move into the next scene when it connects the ideas. Use pans, zooms, or parallax selectively to guide the eye. Preserve visual continuity at cuts and hold the clearest state of a complex demonstration before moving on.

---

# 6. TECHNICAL IMPLEMENTATION

Build the playable animation in `animation/index.html` or an equivalent documented entry point. Use JavaScript, WebGL, Canvas 2D, and Web Audio with browser-compatible JavaScript. Keep dependencies focused, document startup instructions in `animation/README.md`, and keep imported media in `assets/`. Prefer an implementation the user can run locally with minimal setup.

Use a global timeline, scene-local timing, reusable drawing or layout primitives, easing and transition functions, and a virtual camera when it helps. Share the same artwork and composition code between the storyboard frames and animation where practical. If the repository is accessible, consult `skills/english-a1-to-c2/SKILL.md` for additional guidance. The embedded direction is sufficient when working from this folder alone.

---

# 7. RENDERING ARCHITECTURE AND PERFORMANCE

Render the full composition at arbitrary times with a deterministic function such as `renderAt(seconds)`. Use it for preview, seeking, storyboard stills, and offline export. Seed random textures, particles, or noise so the same timestamp always produces the same image. Cache static textures, paths, charts, and geometry. Size the preview responsively without changing the native export resolution or safe areas.

Drive preview with the audio clock when narration is present and elapsed time otherwise. For frame export, sample timestamps on the 30 fps grid. Account for the final partial frame so the full timeline and audio tail are included.

---

# 8. STAGE 1 — STORYBOARD AND RENDERED PREVIEWS

Run this stage only when storyboard is enabled.

Draft the story as a series of compositions, each with multiple changes where appropriate. Cover the full resolved runtime. In `storyboard/storyboard.md`, include a table with these columns:

| Scene | Time | Key information | Visual composition | Animation beats | Transition | On-screen text | Sound |
|---|---|---|---|---|---|---|---|

Describe actual objects, layering, palette, labels, and action timing. Render one representative frame per main composition and save it in `storyboard/frames/`. Preserve the selected aspect ratio at reduced preview resolution. Provide a contact sheet or simple HTML preview with enlarged views.

Open the preview and check that the images, text, and important details are visible. Present the storyboard and previews, then say: “Storyboard ready. Review the previews and reply APPROVED to generate the animation, or tell me what you’d like to change.” Stop at this point. Revise affected scenes if feedback is provided.

---

# 9. STAGE 2 — FULL ANIMATION AND PLAYBACK

Start after explicit approval when Stage 1 was requested. Otherwise begin here. Carry approved compositions and artwork into the full motion sequence when there is a storyboard. Refine the choreography within scenes so the viewer sees a continuous explanation.

Include play/pause, restart, a seekable timeline, current and total time, and an Export Video or Download MP4 control. Include audio toggles for enabled tracks and caption controls only when configured. Keep playback controls outside the exported picture. Seeking and restarting must keep the visuals and enabled audio synchronized.

---

# 10. VOICEOVER AND SUBTITLES — CONDITIONAL

**Voiceover:** Use the supplied recording as-is and synchronize to its decoded duration. If enabled and the recording is inaccessible, ask for the file before locking scene timing and provide a picker if useful for browser playback. Use the supplied transcript to inform the visual story. Confirm cue timing from the recording or an SRT before claiming precise alignment. With separate voiceover disabled, use the original dialogue in `assets/video/presenter.mp4` as the master clock. Keep the presenter visible throughout.

**Subtitles:** When enabled, accept supplied SRT timing, generate cues from the spoken recording, or time the actual on-screen explanation if there is no voiceover. Save UTF-8 cues to `assets/audio/voiceover.srt` and provide a caption toggle and SRT download. When disabled, omit the caption track and controls. Keep educational labels in the artwork.

---

# 11. BACKGROUND MUSIC — CONDITIONAL

Use the bundled `assets/audio/atlasaudio-background-happy-562628.mp3` or a track explicitly supplied for the lesson. Measure the music and dialogue over the resolved runtime and mix music 20 dB below dialogue on average, with short fades. Omit it when music is disabled.

---

# 12. SOUND EFFECTS — CONDITIONAL

When enabled, choose restrained sounds that correspond to meaningful on-screen actions. Use the supplied WAV and MP3 clips in `assets/audio/sound-effects/` for those cues. Tie cue timing to the timeline and avoid duplicate playback when seeking or restarting. Include the effects in export. Omit this layer when disabled.

---

# 13. FINAL VIDEO EXPORT — MP4

Deliver a real MP4 at `exports/video.mp4` using the configured native resolution, 30 fps, the resolved runtime, and the complete enabled audio mix. Prefer H.264 video and AAC audio when audio is enabled.

Choose the simplest reliable route in the running environment:

1. Use native Canvas capture and an MP4-capable MediaRecorder if the browser can write a valid MP4. Route enabled audio through the captured mix.
2. Use WebCodecs with an actual MP4 muxer if the browser supports the required encoders and the muxer can load.
3. Render sequential PNGs into `exports/frames/` starting at `000001.png` on the 30 fps grid, then encode with FFmpeg and the final mix. Document the exact export command in `animation/README.md`.

Validate the actual container before offering a download. If rendering or MP4 encoding is blocked, preserve the playable source and describe the specific blocker and available export route. Label any secondary format accurately.

---

# 14. LIGHTWEIGHT VERIFICATION

Open the playable output and inspect a few meaningful timestamps. Verify the aspect ratio, readable text, working play/pause and scrubbing, and audio sync when enabled. Check caption timing and toggle behavior when requested. Use ffprobe or equivalent to verify the MP4 container, frame rate, dimensions, runtime, and audio streams. Fix material defects before delivery.

---

# 15. EFFICIENT EXECUTION

Make reasonable creative and technical decisions from the brief. Reuse storyboard assets and renderer code. Concentrate work on the visuals, learning story, controls, and export. Ask for missing information only when it affects factual accuracy, timing, or an essential deliverable.

---

# 16. DELIVERY AND START

Keep all output inside the configured project folder. Deliver the approved storyboard artifacts when requested, the playable HTML and run instructions under `animation/`, any configured media or captions under `assets/`, and the verified MP4 under `exports/`. Report any concrete delivery limitation briefly.

**START NOW.** Begin with Stage 2 and deliver the playable animation and export.
