import englishClayCutouts from '../skills/english-clay-cutouts/profile.json' with { type: 'json' };
import englishA1ToC2 from '../skills/english-a1-to-c2/profile.json' with { type: 'json' };

const archivo = ['Archivo.ttf', 'archivo-OFL.txt'];
const courier = ['CourierPrime-Regular.ttf', 'CourierPrime-Bold.ttf', 'courierprime-OFL.txt'];
const kalam = ['Kalam-Regular.ttf', 'Kalam-Bold.ttf', 'kalam-OFL.txt'];

export const previewStyles = {
  'english-clay-cutouts': englishClayCutouts,
  'english-a1-to-c2': englishA1ToC2,
  'split-screen-editorial': {
    artifact: false,
    motionReference: true,
    portrait: true,
    presenterHook: true,
    musicBed: 'editorial-pulse.wav',
    soundEffects: true,
    palette: 'Near-black #090909 for diagram scenes, white #F7F7F4 for headlines, acid green #A8DC21 or warm yellow #E7CD51 for the primary headline accent, and yellow-green #DFFF40 for captions on charcoal. Keep footage and source material in natural colors.',
    typography: 'Archivo Black-style heavy uppercase headlines using Archivo 900, Kalam Bold for occasional handwritten emphasis, and Archivo 700 for short caption phrases.',
    fonts: [...archivo, ...kalam],
  },
  'blackboard-system-diagrams': {
    artifact: false,
    motionReference: true,
    portrait: true,
    palette: 'Near-black board #0C0C0C, mint-turquoise #59C7BA for the main flow, chalk white #F2EFE8 for supporting structure, mustard #E9BB55 for emphasis, and dusty red #D78087 for problems or removed elements.',
    typography: 'Kalam Bold for chalk-marker headlines and annotations, Archivo for compact node labels, and Courier Prime for code and identifiers.',
    fonts: [...archivo, ...courier, ...kalam],
  },
  'notebook-explainer': {
    artifact: false,
    motionReference: true,
    palette: 'Pale green-white notebook paper #F2F5ED, faint grid #E9EDE5, muted red margin and annotations, deep navy ink, off-white document cards, and yellow sticky notes #FCEFA5. Use orange, blue, and green tabs as consistent category markers.',
    typography: 'Georgia Bold for short editorial headlines, Courier Prime for filenames, code, and small labels, Kalam for handwritten annotations, and Archivo for document copy. Georgia is a system font.',
    fonts: [...archivo, ...courier, ...kalam],
  },
  'paper-cut-out': {
    palette: 'Warm paper base #F3EBDD, charcoal ink #243139, terracotta #C56B50, mustard #E8B65C, sage #8A9B7C, dusty blue #7C9DA5, pale cardstock #FFF8EB. Keep shadows warm and paper texture subtle.',
    typography: 'Archivo 800 for compact uppercase banners and Archivo 600 for short labels.',
    fonts: archivo,
  },
  'stickman-explainer': {
    palette: 'Warm paper #F4EFE4, ink #1E1E1E, red markings #C8452E, blue #2F5D8A, gold #F2C94C, and muted notes #6B6B6B.',
    typography: 'Kalam Bold 700 for titles and emphasis, Kalam Regular 400 for small handwritten labels.',
    fonts: kalam,
  },
  'generative-particles': {
    palette: 'Radial navy background #111C35 to #080D1B, blue glow #648CFF, pale text #F3F7FF, warm accent #FFBD73. Match the particle group colors in the reference.',
    typography: 'Archivo for display type and Courier Prime for technical labels and uppercase footer text.',
    fonts: [...archivo, ...courier],
  },
  'documentary-collage': {
    palette: 'Kraft #C8A97E, paper #F1ECE0, ink #1B1B1B, highlighter #F7E14B, teal #2F7F86, red #D33A2C, and slate #6F7F8F.',
    typography: 'Archivo for editorial headlines and Courier Prime Bold 700 for document text.',
    fonts: [...archivo, ...courier],
  },
  'kinetic-typography': {
    palette: 'Off-white #F5F2EB and ink #10131C with cobalt #485FFF, acid yellow #E8F54D, coral #FF715B, and gray #A7ADBE.',
    typography: 'Heavy Archivo for large display words, Courier Prime for labels, section markers, and supporting annotations.',
    fonts: [...archivo, ...courier],
  },
  'map-journey': {
    palette: 'Slate sea gradient #2C4352 to #1C2B36, tan land #D9CBB0, outlines #6E6250, route #E04B3A, light labels #F5F2EA, and pin accent #F2B441.',
    typography: 'Archivo for the headline and compact map labels.',
    fonts: archivo,
  },
  'soft-3d-clay': {
    palette: 'Warm studio gradient #F6F1EC through #F1E9E1 to #E7DBD0, clay coral #F4B8A0 and #E99C82, blue #9CC3EA, lavender #B9A7E3, mint #9FD8C3, and ink #2E2A3A.',
    typography: 'Archivo for clean, restrained display text and short labels.',
    fonts: archivo,
  },
  'liquid-glass': {
    palette: 'Dark blue gradient #0A1120 to #15243C beneath soft sky-blue, turquoise, lilac, and peach pools. Use #F2F7FF for UI ink and #65D9D3 for active signals.',
    typography: 'Archivo for headings and UI labels, Courier Prime for code and status strings.',
    fonts: [...archivo, ...courier],
  },
  'whiteboard-doodle': {
    palette: 'Off-white board #FBFBF8, charcoal #1C1C1C, marker blue #2D5DA8, red #D0412E, green #3E8E5A, and yellow #F7D55C.',
    typography: 'Kalam Bold 700 for the handwritten title and Kalam Regular 400 for annotations.',
    fonts: kalam,
  },
  'data-story': {
    palette: 'Slate-black #0F1720, chart grid #2A3540, ivory labels #EEF1F4, secondary type #7D8894, series gold #F5C451 and coral #FF6B4A.',
    typography: 'Archivo 800 for the headline and Archivo 500 for axis ticks and explanatory labels.',
    fonts: archivo,
  },
  'isometric-line-art': {
    palette: 'Use solid, fully opaque navy #0C1726 from edge to edge. Use #0F1E31 for front faces, #132741 for top faces, #0D1A2B for side faces, #A8B8C6 for construction lines, and #F6F5EF for primary outlines and type. Use #38D8D2 for active paths and markers, #FFAF65 for active objects, and #A8F2D2 for small secondary highlights. Draw the ground grid with rgba(168, 184, 198, 0.07).',
    typography: 'Use Archivo 700 for titles, sentence case, ivory #F6F5EF. Use Courier Prime Bold 700 for numbered callouts, technical labels and tracking, uppercase with about 0.10em tracking. At the reference width of 640 px the title is 22 px and labels are approximately 9–10 px. Scale for output and readability in the selected aspect ratio.',
    fonts: [...archivo, ...courier],
  },
  'comic-panels': {
    palette: 'Cream gutter #F7F1E3, ink #151515, white bubbles #FFFFFF, blue panels #9EC5FF and #2A6FDB, yellow #FFD23F, red #E23B2E, teal #1FA39A.',
    typography: 'Heavy, compact Archivo for panel captions and bubbles, with uppercase emphasis.',
    fonts: archivo,
  },
  'terminal-and-code': {
    palette: 'Terminal background #0D1117, surface #161B22, border #30363D, foreground #E6EDF3, muted #7D8590, additions #3FB950, deletions #FF5370, and syntax accents #C792EA, #4DD0E1, #82AAFF.',
    typography: 'Courier Prime Regular 400 for code, commands, and window chrome, with Archivo for editorial headings where shown in the reference.',
    fonts: [...archivo, ...courier],
  },
  'flat-vector': {
    palette: 'Warm ivory #F6F5EE, dark ink #172235, cobalt #4667FF, teal #16B99A, coral #FF765E, amber #FFC65C, periwinkle #A3A5F4, and slate #73819A.',
    typography: 'Archivo for bold display labels and legible supporting text.',
    fonts: archivo,
  },
  'retro-broadcast': {
    palette: 'Blue CRT gradient #13306E to #0B1F4D, chrome whites #FFFFFF and #E8EEF5, grid cyan #3FD0E8, amber #F2A93B, and red #D9372B.',
    typography: 'Archivo 900 with expanded display proportions for the title, Courier Prime Bold for the status line.',
    fonts: [...archivo, ...courier],
  },
  'math-and-equations': {
    palette: 'Near-black #0E1116, text #ECEFF4, cyan #58C4DD, yellow #F4D35E, green #5CD0B3, and muted dividers #2B313B.',
    typography: 'Georgia Regular 400 for formulas and variables, Archivo 500 for explanatory text. Georgia is a system font.',
    fonts: archivo,
  },
  'risograph-print': {
    palette: 'Paper #F4EBD8, blue ink #315BC9, pink #F45AA1, yellow #E8B83C, and black #22262C. Keep overprint and halftone visible.',
    typography: 'Heavy Archivo for poster lettering and Courier Prime Bold for record-label text and small captions.',
    fonts: [...archivo, ...courier],
  },
  'swiss-grid': {
    palette: 'Cream #F2EFE6, ink #111111, red #D72E25, blue #1F4FA3, and yellow #F2C230. Keep grid rules subdued.',
    typography: 'Archivo 900 with condensed proportions for large numerals, with Archivo for supporting labels.',
    fonts: archivo,
  },
  'silhouette-story': {
    palette: 'Dusk gradient #355C7D through #C06C84 to #F8B195, sun #FFE3B3, silhouettes #6E5875, #2A2F45, and #12141C, titles #FFF3E2.',
    typography: 'Archivo for sparse, light-colored titles and labels.',
    fonts: archivo,
  },
  '8-bit-pixel-art': {
    palette: 'Night #141528 and #0C0D1C, dark ink #282B4D, plum #433762, blue #4A86D4, aqua #73D9C9, mint #A7F4C2, coral #F47E74, orange #F5AE69, gold #F8D46D, and pale #F2F0DA.',
    typography: 'Use 3 × 5 bitmap glyphs drawn on the pixel grid. Scale with nearest-neighbor sampling.',
    fonts: [],
  },
};
