---
name: english-clay-cutouts
description: Create short presenter-led lessons with animated paper lettering, expressive clay characters and speech-timed callouts.
---
# English Clay Cutouts

## Renderer

JavaScript, WebGL, Canvas 2D and Web Audio with local video matting and FFmpeg

## Art direction

Use the finished lesson in `assets/visuals/style-reference.mp4` and the matching WebP as visual and motion references. Adapt the title, examples, cast, actions and timing to the new recording. Keep the reference presenter and audio out of the new production.

**Start with the recording.** Place the new talking head at `assets/video/presenter.mp4`. Use its original synced dialogue and decoded duration unless a separate voiceover is explicitly enabled. In that case mute the camera audio and follow the supplied MP3. Confirm the spoken start of each example, including initial consonants. Mark the level or introduction as scene start and the first word of the expression as bubble start. Follow the actual number and order of examples. Keep spoken level names in audio only. Preserve any real hook or closing line. Request missing essential footage before locking timing.

**Composition.** Default to 1080 × 1920 at 30 fps. Design on a 360 × 640 grid and scale uniformly. Use a warm cream #F3EEE8 background with a peach vignette. Keep important content within 6% side and 14% top and bottom insets. The lower torso deliberately extends through the bottom inset to the frame edge. Keep the face above it. Stack the title near y=100–167, the active callout around y=175–248, the clay figures and base around y=250–403, and the presenter from approximately y=375 to the bottom. Let the hair slightly overlap the front edge of the plinth. Check all moving poses. For other aspect ratios recompose the same hierarchy without stretching.

**Paper title.** Write a short topic-specific hook or use the supplied headline. Place heavy cream capitals on individual charcoal #302B39 squares in the first line. On line two use condensed red #CD3D2B type with a dark offset shadow, then the key expression on uneven green, berry, blue and yellow paper scraps. Mix bold sans, italic serif and display letters with slight rotations, paper grain and contact shadows. Preserve punctuation. Fit longer phrases by adjusting the line break and type size. Assemble the letters once in reading order over roughly 0.8 seconds with a small overshoot. Hold the top line still. Give only the lower line a continuous slow wave with staggered phases, a 3.6-second cycle, about 1.6 grid units of lift and 2 degrees of rotation. Keep the title visible across cuts.

**Clay action and speech.** Build rounded matte figures on a small colored plinth with warm studio light, contact shadows and a slight camera drift. Give every phrase its own physical action and setting. Show which person speaks and how the other responds. A call can end with two phones lowering, a farewell can send a skater rolling away. Animate the characters themselves. Carry the stage smoothly between beats.

At the first spoken word, pop in one rounded callout with a short pointer tracking the speaker. Use sentence case, dark ink #2E2A3A, bold system sans around 19 grid units, and butter #F6D57A, mint #9FD8C3, sky #9CC3EA, peach #F4B8A0 or lavender #B9A7E3. Keep the tip just above the head. Follow moving hats, arms or props to avoid collisions. Hold until the next scene. Omit visible CEFR badges, duplicate phrase cards and extra captions unless subtitles are enabled.

**Presenter.** Detect and remove baked borders. Isolate the speaker on every frame with a temporally stable person mask. Preserve hair, hands and gestures. Add a warm white contour around 4 grid units wide with a soft shadow. Center the cutout at full lower-frame scale without a room background, rounded window or footer. At successive scene starts use a rising bounce, left glide, pullback from close-up, curved right entrance, gentle pivot and small-to-full pop. Adapt the sequence to the script. Settle in 0.45–0.65 seconds, before the phrase. Keep facial proportions and lip sync intact. Check fast hands and moving edges for halos.

**Sound.** When enabled, measure the bundled music against the full dialogue and mix it 30 dB below dialogue on average with short fades. When effects are enabled, use `juniorsoundays-ui-sound-73-527841.mp3` at −6 dB gain for every entrance including the first, and `bubble_1.mp3` at −9 dB gain for each callout. Files live under `assets/audio/sound-effects/`. Trim about 0.03 and 0.49 seconds of leading silence respectively. Align audible attacks and avoid stacking simultaneous cues. Preserve the original dialogue level.

**Delivery.** Follow the project’s storyboard switch. When enabled, show the title motion and rendered frames of all examples before production. Keep guides out of the final picture. Use a shared deterministic timeline and verify seeking, restart, first and last frames, and clearances during movement. Export H.264/AAC and make the player download match the selected dialogue, music and effects switches. Test a music-free download with effects on.
