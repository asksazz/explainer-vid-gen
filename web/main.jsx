import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { topicLimit, transcriptLimit } from './prompt.mjs';
import { previewStyles } from './preview-style.mjs';
import './studio.css';

const previewOrder = [
  'english-clay-cutouts', 'english-a1-to-c2',
  'paper-cut-out', 'stickman-explainer', 'generative-particles', 'documentary-collage',
  'kinetic-typography', 'map-journey', 'soft-3d-clay', 'liquid-glass',
  'whiteboard-doodle', 'data-story', 'isometric-line-art', 'comic-panels',
  'terminal-and-code', 'flat-vector', 'retro-broadcast', 'math-and-equations',
  'risograph-print', 'swiss-grid', 'silhouette-story', '8-bit-pixel-art',
];

function previewPath(style, extension) {
  return '/previews/' + style.id + '.' + extension;
}

const initial = {
  topic: '', project: '', style: 'paper-cut-out', format: 'horizontal', duration_seconds: 30,
  storyboard_first: false, voiceover: false, captions: false, music: true, sfx: true, transcript: '',
};

function slugify(topic) {
  return topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 63).replace(/^-|-$/g, '');
}

async function api(path, options) {
  const response = await fetch(path, options);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error);
  return body;
}

function StyleCard({ style, onClick }) {
  return (
    <button className="style-card" type="button" aria-haspopup="dialog" onClick={onClick}>
      {Object.hasOwn(previewStyles, style.id) ? (
        <img className={previewStyles[style.id].portrait ? 'style-preview portrait-preview' : 'style-preview'}
          src={previewPath(style, 'webp')} alt="" loading="lazy" width="640" height="360" />
      ) : (
        <span className="style-preview no-preview">No sample frame</span>
      )}
      <span className="style-caption">
        <span className="style-title">{style.title}</span>
        <span className="renderer">{style.renderer}</span>
        <span className="card-action">Set up this style</span>
      </span>
    </button>
  );
}

function Studio() {
  const [brief, setBrief] = useState(initial);
  const [folderEdited, setFolderEdited] = useState(false);
  const [projects, setProjects] = useState([]);
  const [projectsError, setProjectsError] = useState('');
  const [projectMode, setProjectMode] = useState('new');
  const [existingProject, setExistingProject] = useState('');
  const [chapterName, setChapterName] = useState('');
  const [chapterSequence, setChapterSequence] = useState('');
  const [styles, setStyles] = useState([]);
  const [styleStatus, setStyleStatus] = useState('Loading styles…');
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState(null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const resultHeading = useRef(null);
  const setupDialog = useRef(null);

  useEffect(() => {
    api('/api/styles').then(items => {
      setStyles(items);
      setStyleStatus(items.length ? '' : 'No visual skills found.');
      if (items.length) {
        setBrief(current => items.some(style => style.id === current.style)
          ? current : { ...current, style: items[0].id });
      }
    }).catch(() => setStyleStatus('Could not load styles. Refresh to try again.'));
  }, []);

  useEffect(() => {
    if (result) resultHeading.current?.focus();
  }, [result]);

  const setField = (field, value) => setBrief(current => ({ ...current, [field]: value }));
  const chapterMode = projectMode === 'chapter';
  const parent = chapterMode ? projects.find(project => project.project === existingProject) : undefined;
  const sequence = chapterSequence === '' ? parent?.nextSequence ?? '' : chapterSequence;
  const activeStyle = styles.find(style => style.id === (parent?.style ?? brief.style));
  const formatChoice = parent?.format ?? brief.format;
  const ordered = [...previewOrder.map(id => styles.find(style => style.id === id)).filter(Boolean),
    ...styles.filter(style => !previewOrder.includes(style.id))];
  const styleIndex = ordered.indexOf(activeStyle);

  async function refreshProjects() {
    setProjectsError('');
    try { setProjects(await api('/api/projects')); }
    catch { setProjectsError('Could not load existing projects. Close and reopen setup to try again.'); }
  }

  function openSetup(style) {
    selectStyle(style);
    setError('');
    setResult(null);
    setNotice('');
    setupDialog.current.showModal();
    void refreshProjects();
  }

  function selectStyle(style) {
    const format = previewStyles[style.id]?.defaultFormat;
    setBrief(current => ({ ...current, style: style.id, format: format ?? current.format }));
  }

  function stepStyle(offset) {
    const next = ordered[styleIndex + offset];
    if (next) selectStyle(next);
  }

  async function create(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    setSaving(true);
    try {
      const saved = await api('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(chapterMode
          ? { ...brief, project: existingProject, chapterName, chapterSequence: sequence }
          : brief),
      });
      setResult(saved);
      if (chapterMode) {
        setChapterSequence('');
        setChapterName('');
      }
      void refreshProjects();
    } catch (failure) {
      setError(failure.message);
    } finally {
      setSaving(false);
    }
  }

  async function copyPrompt(prompt, label) {
    try {
      await navigator.clipboard.writeText(prompt);
      setNotice(label + ' copied.');
    } catch {
      setNotice('Select the prompt text and copy it manually.');
    }
  }

  function changeTopic(topic) {
    setBrief(current => ({ ...current, topic, project: folderEdited ? current.project : slugify(topic) }));
  }

  const toggle = (field, label) => (
    <label className="toggle">
      <input type="checkbox" checked={brief[field]} onChange={e => setField(field, e.target.checked)} />
      {label}
    </label>
  );

  return (
    <>
      <header className="header">
        <div className="brand"><span className="brand-icon" aria-hidden="true">▶</span> Explainer Studio</div>
        <span className="local-label">Local workspace</span>
      </header>
      <main>
        <div className="intro">
          <div>
            <h1>Make an <em>explainer.</em></h1>
            <p>Pick a visual style, set up your video, and hand the prompt and project folder to your coding agent.</p>
          </div>
          <ol className="workflow" aria-label="How it works">
            <li>Choose a style</li>
            <li>Set up the video</li>
            <li>Copy the agent prompt</li>
          </ol>
        </div>
        <section aria-labelledby="style-heading">
          <div className="section-heading gallery-heading">
            <h2 id="style-heading">Visual styles</h2>
            {ordered.length > 0 && <span>{ordered.length} styles</span>}
          </div>
          {styleStatus && <p role="status">{styleStatus}</p>}
          <div className="style-grid">
            {ordered.map(style => <StyleCard key={style.id} style={style} onClick={() => openSetup(style)} />)}
          </div>
        </section>
      </main>
      <dialog ref={setupDialog} aria-labelledby="setup-title" onClose={() => {
        setupDialog.current.querySelectorAll('video, audio').forEach(media => media.pause());
      }}>
        <div className="dialog-header">
          <div>
            <span className="renderer">{activeStyle?.renderer}</span>
            <h2 id="setup-title">{activeStyle?.title ?? 'Project setup'}</h2>
          </div>
          <button className="close-button" type="button" onClick={() => setupDialog.current.close()}>Close</button>
        </div>
        <div className="workspace">
          <section className="preview-panel" aria-label="Style preview">
            {activeStyle && Object.hasOwn(previewStyles, activeStyle.id) && (
              <video key={activeStyle.id} aria-label={activeStyle.title + ' animated sample'}
                className={previewStyles[activeStyle.id].portrait ? 'portrait-preview' : undefined}
                src={previewPath(activeStyle, 'mp4')} poster={previewPath(activeStyle, 'webp')}
                preload="none" width="640" height="360" controls muted={!previewStyles[activeStyle.id].presenterSource} loop playsInline />
            )}
            <p className="direction">{activeStyle?.direction.split(/\r?\n\s*\r?\n/, 1)[0]}</p>
            {activeStyle && previewStyles[activeStyle.id]?.musicBed && (
              <label className="field">
                Background music sample
                <audio controls preload="none" src={'/preview-music/' + previewStyles[activeStyle.id].musicBed} />
              </label>
            )}
            <div className="style-navigation">
              <button type="button" disabled={!!parent?.style || styleIndex < 1} onClick={() => stepStyle(-1)}>Previous style</button>
              <button type="button" disabled={!!parent?.style || styleIndex >= ordered.length - 1} onClick={() => stepStyle(1)}>Next style</button>
            </div>
          </section>
          <form onSubmit={create}>
            <section className="brief panel" aria-labelledby="brief-heading">
              <h2 id="brief-heading">Project brief</h2>
              <label className="field">Save as
                <select value={projectMode} onChange={e => { setProjectMode(e.target.value); setError(''); }}>
                  <option value="new">New project</option>
                  <option value="chapter">Chapter in an existing project</option>
                </select>
              </label>
              {chapterMode && <>
                <label className="field">Existing project
                  <select required value={existingProject} onChange={e => {
                    setExistingProject(e.target.value);
                    setChapterSequence('');
                    setError('');
                  }}>
                    <option value="">Choose a project</option>
                    {projects.map(project => <option key={project.project} value={project.project}>{project.project}</option>)}
                  </select>
                </label>
                {projectsError && <p className="error" role="alert">{projectsError}</p>}
                {!projectsError && projects.length === 0 && <p className="hint">Create a project first to add chapters.</p>}
                <label className="field">Chapter name
                  <input required maxLength={100} value={chapterName} onChange={e => setChapterName(e.target.value)} placeholder="Introduction" />
                </label>
                <label className="field duration">Chapter sequence
                  <input type="number" min={1} step={1} required value={sequence} onChange={e => setChapterSequence(e.target.value === '' ? '' : e.target.valueAsNumber)} />
                </label>
                {parent && <p className="hint chapter-note">
                  {parent.previous ? `Continues from chapters/${parent.previous}` : 'This is the first chapter.'}
                </p>}
              </>}
              <label className="field">What are you explaining?
                <textarea required maxLength={topicLimit} rows={5} value={brief.topic} onChange={e => changeTopic(e.target.value)} placeholder="Enter a topic or paste a full creative brief or timed script" />
              </label>
              {!chapterMode && <label className="field">Project folder
                <span className="path-field"><span>videos/</span>
                  <input required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={63} placeholder="solar-panels" value={brief.project} onChange={e => {
                    setFolderEdited(true);
                    setField('project', e.target.value);
                  }} />
                </span>
              </label>}
              <fieldset disabled={!!parent?.format}>
                <legend>Format</legend>
                <div className="format-options">
                  {Object.entries({ horizontal: '16:9 Landscape', vertical: '9:16 Portrait' }).map(([format, title]) => (
                    <label className="format-option" key={format}>
                      <input type="radio" name="format" value={format} checked={formatChoice === format} onChange={() => setField('format', format)} />
                      <span className={`format-icon ${format}`} aria-hidden="true" />{title}
                    </label>
                  ))}
                </div>
              </fieldset>
              {previewStyles[activeStyle?.id]?.presenterSource && (
                <p className="hint">After saving, add your talking-head recording as <code>{previewStyles[activeStyle.id].presenterSource}</code>. {!brief.voiceover && 'Its length sets the runtime.'}</p>
              )}
              {!brief.voiceover && !previewStyles[activeStyle?.id]?.presenterSource && <label className="field duration">Duration (seconds)
                <input type="number" min={1} required value={brief.duration_seconds} onChange={e => setField('duration_seconds', e.target.valueAsNumber || '')} />
              </label>}
              <details>
                <summary>Storyboard and audio options</summary>
                <div className="toggles">
                  {toggle('storyboard_first', 'Approve storyboard first')}
                  {toggle('voiceover', previewStyles[activeStyle?.id]?.presenterSource ? 'Use a separate voiceover MP3' : 'Use a voiceover MP3')}
                  {brief.voiceover && <>
                    <p className="hint">Add your MP3 to the project after saving. Its length sets the runtime.</p>
                    <label className="field">Voiceover transcript (optional)
                      <textarea rows={3} maxLength={transcriptLimit} value={brief.transcript} onChange={e => setField('transcript', e.target.value)} />
                    </label>
                  </>}
                  {toggle('captions', 'Include SRT captions')}
                  {toggle('music', 'Background music')}
                  {toggle('sfx', 'Sound effects')}
                </div>
              </details>
              <button type="submit" className="primary" disabled={saving || !activeStyle || (chapterMode && !parent)}>
                {saving ? 'Creating folder…' : chapterMode ? 'Create chapter and prompt' : 'Create folder and prompt'}
              </button>
              {error && <p className="error" role="alert">{error}</p>}
            </section>
          </form>
        </div>
        {result && (
          <section className="result panel" aria-labelledby="result-heading">
            <div className="section-heading">
              <h2 id="result-heading" tabIndex={-1} ref={resultHeading}>Your prompt is ready</h2>
              <button type="button" className="primary copy" onClick={() => copyPrompt(result.prompt, 'Prompt')}>Copy prompt</button>
            </div>
            <p>{result.agentPrompt ? 'Use the reference prompt in Claude. Use the local agent prompt to generate files in your workspace.' : result.chapter
              ? 'Open the parent project in your coding agent so it can read the other chapters, then paste the prompt.'
              : 'Open this folder in Codex or your coding agent, then paste the prompt.'}</p>
            <code className="saved-path">{result.folder}</code>
            <label className="field">{result.agentPrompt ? 'Claude artifact prompt' : 'Agent prompt'}
              <textarea readOnly rows={9} value={result.prompt} />
            </label>
            {result.agentPrompt && <details>
              <summary>Local agent prompt</summary>
              <p className="hint">{result.chapter
                ? 'Open the parent project in your agent to give it access to the previous chapter.'
                : 'Open the project folder in your coding agent.'}</p>
              <label className="field">Local agent prompt
                <textarea readOnly rows={9} value={result.agentPrompt} />
              </label>
              <button type="button" className="primary copy" onClick={() => copyPrompt(result.agentPrompt, 'Local agent prompt')}>Copy local agent prompt</button>
            </details>}
            <p className="hint">{result.agentPrompt ? 'Saved as prompt.md and agent-prompt.md.' : 'Saved as prompt.md alongside brief.json.'}</p>
            <span role="status">{notice}</span>
          </section>
        )}
      </dialog>
    </>
  );
}

createRoot(document.getElementById('root')).render(<Studio />);
