---
name: explainer-video
description: Plan and implement an animated explainer from a project brief through storyboard, playback and MP4 export.
---
# Explainer Video

Use the project's `prompt.md` and `brief.json` when available. Load the chosen visual skill from the repository's `skills/` folder when accessible. The prompt generator embeds its art direction. Follow the storyboard approval gate when selected.

Design each scene around one explanatory beat. Use the timestamps in `assets/audio/voiceover.srt` for cue timing when supplied, and use the MP3 duration for the timeline. Store scene plans and representative frames under `storyboard/`. Keep source and build instructions under `animation/`.

Use a shared time-based scene function for presentation and deterministic frame export. Test play, pause, scrubbing and seeking from an arbitrary time, including audio synchronization. Include a caption toggle when requested. Export 30 fps H.264 MP4 and verify the format, duration, end frame and audio with ffprobe and playback. Use FFmpeg to encode exported PNG frames and a mixed audio track when browser MP4 encoding is unavailable.
