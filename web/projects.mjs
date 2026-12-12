import { constants } from 'node:fs';
import { copyFile, lstat, mkdir, open, readFile, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPrompt, topicLimit, transcriptLimit } from './prompt.mjs';
import { previewStyles } from './preview-style.mjs';
import { loadReferencePrompts, renderReferencePrompt } from './reference-prompt.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const projectRoot = join(root, 'videos');
const skillsRoot = join(root, 'skills');
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const directories = ['script', 'storyboard/frames', 'assets/audio', 'assets/visuals', 'animation', 'exports/frames'];
const pendingChapters = new Set();

export async function copyStyleReference(folder, styleId) {
  const reference = Object.hasOwn(previewStyles, styleId) ? previewStyles[styleId] : undefined;
  if (!reference) return;
  const visuals = join(folder, 'assets', 'visuals');
  await copyFile(join(root, 'public', 'previews', styleId + '.webp'), join(visuals, 'style-reference.webp'));
  if (reference.motionReference) {
    await copyFile(join(root, 'public', 'previews', styleId + '.mp4'), join(visuals, 'style-reference.mp4'));
  }
  if (reference.fonts.length) {
    const fonts = join(visuals, 'fonts');
    await mkdir(fonts, { recursive: true });
    for (const file of reference.fonts) {
      await copyFile(join(root, 'public', 'preview-fonts', file), join(fonts, file));
    }
  }
}

async function listStyles() {
  const folders = await readdir(skillsRoot, { withFileTypes: true });
  const styles = [];
  for (const folder of folders.filter(entry => entry.isDirectory())) {
    const source = await readFile(join(skillsRoot, folder.name, 'SKILL.md'), 'utf8')
      .catch(error => { if (error.code === 'ENOENT') return ''; throw error; });
    const title = source.match(/^# (.+)$/m)?.[1];
    const sections = new Map(source.split(/^## /m).slice(1).map(section => {
      const headingEnd = section.indexOf('\n');
      return [section.slice(0, headingEnd).trim(), section.slice(headingEnd + 1).trim()];
    }));
    const renderer = sections.get('Renderer');
    const direction = sections.get('Art direction');
    if (title && renderer && direction) {
      styles.push({ id: folder.name, title, renderer, direction });
    }
  }
  return styles.sort((a, b) => a.title.localeCompare(b.title));
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

async function readJson(request) {
  let content = '';
  request.setEncoding('utf8');
  for await (const chunk of request) {
    content += chunk;
    if (content.length > 262144) throw httpError(413, 'The brief is too large.');
  }
  try { return JSON.parse(content); }
  catch { throw httpError(400, 'Send a valid JSON brief.'); }
}

async function isDirectory(path) {
  try { return (await lstat(path)).isDirectory(); }
  catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}

async function chapterState(project) {
  const parent = join(projectRoot, project);
  const chapters = join(parent, 'chapters');
  const chapterFolders = await isDirectory(chapters) ? await readdir(chapters, { withFileTypes: true }) : [];
  const bySequence = new Map();
  for (const entry of chapterFolders) {
    const match = /^(\d{2,})-[a-z0-9]+(?:-[a-z0-9]+)*$/.exec(entry.name);
    if (entry.isDirectory() && match) bySequence.set(Number(match[1]), entry.name);
  }
  let nextSequence = 1;
  while (bySequence.has(nextSequence)) nextSequence++;
  const settingsFolder = bySequence.has(1) ? join(chapters, bySequence.get(1)) : parent;
  const settings = await readFile(join(settingsFolder, 'brief.json'), 'utf8').then(JSON.parse)
    .catch(error => { if (error.code === 'ENOENT' || error instanceof SyntaxError) return {}; throw error; });
  return { project, parent, chapters, nextSequence, previous: bySequence.get(nextSequence - 1),
    style: settings?.style, format: settings?.format };
}

async function listProjects() {
  if (!(await isDirectory(projectRoot))) return [];
  const entries = await readdir(projectRoot, { withFileTypes: true });
  const projects = entries.filter(entry => entry.isDirectory() && entry.name.length < 64 && slugPattern.test(entry.name));
  return Promise.all(projects.sort((a, b) => a.name.localeCompare(b.name)).map(async ({ name }) => {
    const { project, nextSequence, previous, style, format } = await chapterState(name);
    return { project, nextSequence, previous, style, format };
  }));
}

async function createProject(data, chapterStateForProject) {
  const { project, topic, style, format, duration_seconds: duration,
    storyboard_first, voiceover, captions, music, sfx, transcript } = data ?? {};
  if (typeof project !== 'string' || project.length >= 64 || !slugPattern.test(project)) {
    throw httpError(400, 'Use a folder name with lowercase letters, numbers, and hyphens.');
  }
  if (typeof topic !== 'string' || !topic.trim() || topic.length > topicLimit) {
    throw httpError(400, `Enter a topic or creative brief of up to ${topicLimit.toLocaleString('en-US')} characters.`);
  }
  const selectedStyle = chapterStateForProject?.style ?? style;
  const selectedFormat = chapterStateForProject?.format ?? format;
  const visual = (await listStyles()).find(item => item.id === selectedStyle);
  if (!visual || !['horizontal', 'vertical'].includes(selectedFormat)) throw httpError(400, 'Choose a valid style and format.');
  const profile = Object.hasOwn(previewStyles, selectedStyle) ? previewStyles[selectedStyle] : undefined;
  if (![storyboard_first, voiceover, captions, music, sfx].every(value => typeof value === 'boolean') ||
      (!voiceover && !profile?.presenterSource && (!Number.isSafeInteger(duration) || duration < 1)) ||
      typeof transcript !== 'string' || transcript.length > transcriptLimit) {
    throw httpError(400, 'Check the duration and voiceover settings.');
  }

  const brief = { topic: topic.trim(), style: selectedStyle, format: selectedFormat,
    duration_seconds: voiceover || profile?.presenterSource ? null : duration,
    storyboard_first, voiceover, captions, music, sfx };
  let folder = join(projectRoot, project);
  if (chapterStateForProject) {
    const { parent, chapters, previous, nextSequence } = chapterStateForProject;
    const name = data.chapterName.trim();
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 63).replace(/^-|-$/g, '') || 'chapter';
    folder = join(chapters, String(nextSequence).padStart(2, '0') + '-' + slug);
    brief.chapter = { name, sequence: nextSequence, projectFolder: parent,
      previousFolder: previous ? join(chapters, previous) : null };
  }
  const agentPrompt = buildPrompt({ ...brief, transcript: transcript.trim() }, visual, folder);
  const isReferenceStyle = profile && profile.artifact !== false;
  let prompt = agentPrompt;
  if (isReferenceStyle) {
    try {
      const templates = await loadReferencePrompts();
      if (!Object.hasOwn(templates, selectedStyle)) throw new Error('Missing template for ' + selectedStyle);
      prompt = renderReferencePrompt(templates[selectedStyle], brief, transcript);
    } catch (error) {
      console.error(error);
      throw httpError(503, 'The reference templates could not be loaded. Run npm run sync:reference and try again.');
    }
  }

  await mkdir(projectRoot, { recursive: true });
  if (!(await lstat(projectRoot)).isDirectory()) throw httpError(409, 'The videos path must be a local directory.');
  if (chapterStateForProject) {
    await mkdir(chapterStateForProject.chapters, { recursive: true });
    if (!(await isDirectory(chapterStateForProject.chapters))) throw httpError(409, 'The chapters path must be a local directory.');
  }
  try { await mkdir(folder); }
  catch (error) {
    if (error.code === 'EEXIST') throw httpError(409, 'That project folder already exists. Choose another folder name.');
    throw error;
  }
  try {
    for (const path of directories) await mkdir(join(folder, path), { recursive: true });
    if (profile?.presenterSource) await mkdir(join(folder, 'assets', 'video'));
    await copyStyleReference(folder, selectedStyle);
    const musicBed = profile?.musicBed;
    if (music && musicBed) {
      await copyFile(join(root, 'public', 'preview-music', musicBed), join(folder, 'assets', 'audio', musicBed));
    }
    if (sfx && profile?.soundEffects) {
      const source = join(root, 'public', 'sound-effects');
      const destination = join(folder, 'assets', 'audio', 'sound-effects');
      const files = Array.isArray(profile.soundEffects) ? profile.soundEffects
        : (await readdir(source, { withFileTypes: true }))
          .filter(entry => entry.isFile() && /\.(wav|mp3)$/i.test(entry.name)).map(entry => entry.name);
      if (!files.length) throw httpError(500, 'The style’s sound-effects library is empty.');
      await mkdir(destination);
      for (const file of files) await copyFile(join(source, file), join(destination, file));
    }
    await writeNew(join(folder, 'brief.json'), JSON.stringify(brief, null, 2) + '\n');
    if (voiceover && transcript.trim()) await writeNew(join(folder, 'script/voiceover.txt'), transcript.trim() + '\n');
    await writeNew(join(folder, 'prompt.md'), prompt);
    if (isReferenceStyle) await writeNew(join(folder, 'agent-prompt.md'), agentPrompt);
  } catch (error) {
    await rm(folder, { recursive: true, force: true });
    throw error;
  }
  return { folder, prompt, chapter: brief.chapter, agentPrompt: isReferenceStyle ? agentPrompt : undefined };
}

async function createChapter(data) {
  const { project, chapterName, chapterSequence } = data;
  if (typeof project !== 'string' || project.length >= 64 || !slugPattern.test(project) ||
      typeof chapterName !== 'string' || !chapterName.trim() || chapterName.length > 100 || /[\r\n]/.test(chapterName) ||
      !Number.isSafeInteger(chapterSequence) || chapterSequence < 1) {
    throw httpError(400, 'Choose a project and enter a chapter name and sequence starting at 1.');
  }
  if (pendingChapters.has(project)) throw httpError(409, 'A chapter is already being created for this project. Try again.');
  pendingChapters.add(project);
  try {
    if (!(await isDirectory(projectRoot)) || !(await isDirectory(join(projectRoot, project)))) {
      throw httpError(404, 'The selected project folder is missing.');
    }
    const state = await chapterState(project);
    if (chapterSequence !== state.nextSequence) {
      throw httpError(409, `The next chapter sequence is ${state.nextSequence}. Use that number to continue.`);
    }
    return await createProject(data, state);
  } finally {
    pendingChapters.delete(project);
  }
}

async function writeNew(path, contents) {
  const file = await open(path, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL);
  try { await file.writeFile(contents, 'utf8'); }
  finally { await file.close(); }
}

export async function projectApi(request, response, next) {
  const pathname = request.url.split('?')[0];
  if (!pathname.startsWith('/api/')) return next();

  function send(status, payload) {
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(JSON.stringify(payload));
  }
  try {
    if (request.method === 'GET' && pathname === '/api/styles') return send(200, await listStyles());
    if (request.method === 'GET' && pathname === '/api/projects') return send(200, await listProjects());
    if (request.method === 'POST' && pathname === '/api/projects') {
      const origin = request.headers.origin;
      if (origin && origin !== `http://${request.headers.host}`) throw httpError(403, 'Open the app on localhost.');
      if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] ?? '')) {
        throw httpError(415, 'Send the project as JSON.');
      }
      const data = await readJson(request);
      return send(201, await (data?.chapterName !== undefined ? createChapter(data) : createProject(data)));
    }
    return send(404, { error: 'This endpoint does not exist.' });
  } catch (error) {
    if (!error.status) console.error(error);
    return send(error.status ?? 500, { error: error.status ? error.message : 'The app could not access the project files.' });
  }
}
