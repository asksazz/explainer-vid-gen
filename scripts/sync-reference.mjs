import { readFile, rename, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { extractReferencePrompts, referenceCache, referenceFrame } from '../web/reference-prompt.mjs';

try {
  const file = process.argv[2];
  let html;
  if (file) {
    html = await readFile(file, 'utf8');
  } else {
    const response = await fetch(referenceFrame, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('Artifact returned HTTP ' + response.status);
    html = await response.text();
  }
  const prompts = extractReferencePrompts(html);
  const temporary = new URL('../.reference-prompts-' + randomUUID() + '.tmp', import.meta.url);
  await writeFile(temporary, JSON.stringify(prompts) + '\n', { flag: 'wx' });
  await rename(temporary, referenceCache);
  console.log('Synced ' + Object.keys(prompts).length + ' artifact prompt templates.');
} catch (error) {
  console.error('Reference sync failed. ' + error.message);
  process.exitCode = 1;
}
