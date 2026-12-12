import { readFile } from 'node:fs/promises';

export const referenceFrame = 'https://e2f7bcd3-e8bf-4feb-8b6e-d4fdaab37948.frame.claudeusercontent.com/_f/1794335724-cc8e/?__frame_v=manifest.944d61ca0976947d.json';
export const referenceCache = new URL('../.reference-prompts.json', import.meta.url);

export function extractReferencePrompts(html) {
  function readArray(name) {
    const start = html.indexOf('const ' + name + ' = [');
    if (start === -1) throw new Error('Missing ' + name + ' in the artifact.');
    const scriptEnd = html.indexOf('</script>', start);
    const declaration = html.slice(start, scriptEnd);
    const json = declaration.slice(declaration.indexOf('['), declaration.indexOf('];') + 1);
    return JSON.parse(json.replace(/,\s*\]$/, ']'));
  }

  const prompts = readArray('PROMPTS');
  const styles = readArray('STYLES');
  if (prompts.length !== 20 || styles.length !== prompts.length ||
      prompts.some(prompt => typeof prompt !== 'string' || !prompt.includes('{{TOPIC}}'))) {
    throw new Error('The artifact did not contain all 20 compatible prompts.');
  }
  const entries = styles.map((style, index) => {
    const id = style.name.toLowerCase().replace(/ & /g, ' and ').replace(/[^a-z0-9]+/g, '-');
    return [id, prompts[index]];
  });
  if (new Set(entries.map(([id]) => id)).size !== prompts.length) throw new Error('Duplicate artifact style.');
  return Object.fromEntries(entries);
}

export async function loadReferencePrompts() {
  try {
    return JSON.parse(await readFile(referenceCache, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    const response = await fetch(referenceFrame, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('Could not load the artifact (' + response.status + ').');
    return extractReferencePrompts(await response.text());
  }
}

function durationText(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (!minutes) return `${rest} seconds`;
  const parts = `${minutes} minute${minutes > 1 ? 's' : ''}` +
    (rest ? ` ${rest} second${rest > 1 ? 's' : ''}` : '');
  return `${parts} (${seconds} seconds)`;
}

export function renderReferencePrompt(template, brief, transcript) {
  const voiceover = brief.voiceover;
  const script = transcript.trim().replace(/\s+/g, ' ').replace(/"/g, "'");
  const vertical = brief.format === 'vertical';
  const values = {
    TOPIC: brief.topic.trim(),
    STORYBOARD: brief.storyboard_first ? 'Enabled' : 'Disabled',
    VOICEOVER: voiceover ? 'Enabled — attached MP3' : 'Disabled',
    TRANSCRIPT: voiceover && script ? `"${script}"` : '""',
    SUBTITLES: voiceover && brief.captions ? 'Generate SRT, with optional on-screen display' : 'Disabled',
    DURATION: voiceover ? "Not used — the runtime follows the attached voiceover's actual decoded length" : durationText(brief.duration_seconds),
    FORMAT: vertical ? 'Vertical, 9:16' : 'Horizontal, 16:9',
    RESOLUTION: vertical ? '1080 × 1920' : '1920 × 1080',
    SFX: brief.sfx ? 'Enabled' : 'Disabled',
    MUSIC: brief.music ? 'Enabled' : 'Disabled',
  };
  return template.replace(/\{\{(\w+)\}\}/g, (placeholder, field) => Object.hasOwn(values, field) ? values[field] : placeholder);
}
