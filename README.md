# Restaurant Complaints · Boston English Center

An interactive implementation of all **17 slides** from the supplied [Canva presentation](https://canva.link/mcmq6whqrjz92yi), built inside the original [simple-reader](https://github.com/Y-Chanane/simple-reader) architecture.

The existing reader header, sidebar, footer, iframe loading, navigation, zoom and fullscreen controls are retained. The new lesson is A2 advanced, Unit 4: **Common Complaints**, Lesson 2: **Restaurant Complaints**.

## Run locally

Requires **Node.js 20 or later** and npm.

```sh
git clone https://github.com/abdessamadelouarrag/simple-reader.git
cd simple-reader
npm ci
npm start
```

Open **http://localhost:3000**. The root URL serves `reader.html`.

There are no application dependencies and no build step is needed to run: styles, fonts and reference images are committed. You can also run `node scripts/serve.mjs` without installing development dependencies. Serve the project over HTTP; opening `reader.html` through `file://` will prevent browsers from loading its ES modules.

To use another port:

```powershell
# PowerShell
$env:PORT = '3001'
npm start
```

```sh
# macOS / Linux
PORT=3001 npm start
```

## What is included

| Slides | Content and functionality                                                                       |
| ------ | ----------------------------------------------------------------------------------------------- |
| 1–2    | Lesson introduction and learning objectives                                                     |
| 3      | Neighbour complaint/response matching with feedback                                             |
| 4      | Five restaurant discussion prompts                                                              |
| 5      | Original restaurant complaints video and complete transcript                                    |
| 6      | Ten vocabulary items, definitions and pronunciation controls                                    |
| 7      | Seven questions: multiple choice, sentence completion and true/false                            |
| 8      | Vocabulary/definition matching with the original answer key                                     |
| 9      | Original food order video, complete dialogue and role-play prompt                               |
| 10     | Steak dialogue, device speech playback and five listening questions                             |
| 11     | Ten additional vocabulary items and pronunciation controls                                      |
| 12     | Original apologies infographic, full image dialog and selectable text of the useful expressions |
| 13     | Seven sentence-ordering activities, with tap, keyboard and drag-and-drop controls               |
| 14     | Sort nine expressions into four language groups                                                 |
| 15     | Match thirteen polite expressions to seven restaurant situations                                |
| 16     | Complaint email editor, live 40–60-word target, saved draft and text download                   |
| 17     | Closing reflection, saved note and return to the beginning                                      |

The reference’s green/white opening slides, warm brown lesson backgrounds, typography, vocabulary tables, illustrations, videos, content and sequence are carried through. Dense or overlapping Canva content reflows into readable columns and vertically scrollable mobile worksheets. Matching and grouping use native selects so they work with touch and keyboard as well as a mouse. Each original Wordwall activity remains available through a link; the local exercises work independently of Wordwall.

## Navigation and accessibility

- Use the sidebar or Previous/Next buttons. On small screens, the menu opens a drawer with keyboard focus handling.
- Arrow Left/Right navigate while focus is outside controls. Space advances while focus is outside controls; typing and interacting with buttons, selects and text fields keep their native behavior. Home/End work in the outer reader.
- URLs such as `reader.html#slide-16` open a specific slide and survive refresh.
- Light/dark mode synchronises with loaded slides. Teacher cues support hover, click and keyboard focus.
- Slides use semantic headings, labelled controls, visible focus, live feedback, reduced-motion support and text alternatives.
- Answers and drafts are stored only in this browser’s `localStorage`. Writing drafts can be downloaded; clearing a nonempty draft requires a second click. If storage is unavailable, activities continue working and the editor offers a download.
- Videos load only after Play is clicked. Video and device speech stop when navigating away.

## Project structure

```text
reader.html                  Original reader with focused integration fixes
chapter-0/                   Original example slides, preserved
chapter-4/slide-1…17.html      Independent slide entry points loaded by the reader
assets/lesson-data.js         Slide manifest, lesson content, media links and answer keys
assets/lesson.js              Slide composition, reader hooks and media controls
assets/activity.js            Reusable quiz, matching, sentence and writing activities
assets/lesson.css             Responsive lesson styles and theme variables
assets/reader.css             Committed, compiled reader utilities
assets/reader-input.css       Reader Tailwind input
assets/reader-fonts.css       Locally hosted reader fonts
assets/images/               Reference artwork and local video posters
assets/fonts/                Local font files and open-source font notices
scripts/serve.mjs             Small Node static server; no server dependencies
tests/lesson.spec.js          Browser integration tests
```

Each entry point loads shared ES modules and styles. A slide exposes the reader’s existing `setTheme`, `resetSlide` and `stopSlideAudio` hooks. Slide navigation uses the existing `BEC_NAV` message contract; the reader validates both the origin and the active iframe source. Revisiting slides preserves answers and drafts.

Reader changes are limited to registering the lesson and fixing integration issues: consistent theme propagation, responsive sidebar transforms, keyboard access, bounded navigation, iframe titles, media lifecycle and sidebar scrolling. Its existing Tailwind utilities are compiled locally instead of using the development CDN. **There is no frontend framework or runtime library.**

## Development and verification

If you change Tailwind utility classes in `reader.html`, regenerate its committed stylesheet:

```sh
npm run build
```

Lesson CSS is plain CSS and does not need compilation.

Install browser binaries and run the integration suite:

```sh
npx playwright install chromium webkit
npm test
```

The suite covers all 17 slides, asset loading, horizontal overflow, iframe navigation, theme synchronisation, deep links, mobile drawers, quiz scoring/reset/persistence, matching/grouping answer keys, sentence ordering, writing/downloads and media cleanup. Projects cover desktop, tablet and mobile Chromium plus desktop and mobile WebKit. YouTube player lifecycle is tested with a local stub; actual third-party video playback is not asserted by the suite.

## Media and assets

Lesson wording, illustrations, answer keys and original activity URLs come from the assessment’s Canva design. The original media are:

- [Restaurant complaints video](https://www.youtube.com/watch?v=xrjELw1ZKe8)
- [Food order complaints video](https://www.youtube.com/shorts/sHpARrjhGj4)
- [Neighbour complaints](https://wordwall.net/resource/86455162/scenario-6-addressing-a-noise-complaint-by-simgeneighbour-and)
- [Complaining at a restaurant](https://wordwall.net/resource/73410438/english/complaining-at-a-restaurant)
- [Problems in a restaurant](https://wordwall.net/resource/96449711/problems-in-a-restaurant)
- [Restaurant problems](https://wordwall.net/resource/106911869/restaurant-problems)

Reference artwork and ITC Avant Garde Gothic font subsets are taken from the supplied Canva presentation for this assessment; their ownership remains with the respective rights holders. Cairo and Plus Jakarta Sans include their SIL Open Font License notices in `assets/fonts/licenses/`. No new license or ownership is asserted over third-party assets or the upstream reader.

All first-party slides, images and fonts are local. YouTube and Wordwall require internet access and are subject to their providers’ availability and embedding restrictions. Videos also have direct links and complete local transcripts. Pronunciation and the steak listening exercise use the browser’s Speech Synthesis API; available voices and speech support depend on the browser/device. No microphone access is needed.

## GitHub submission

Submission repository: **https://github.com/abdessamadelouarrag/simple-reader**. The implementation is on its `main` branch. The original assessment repository remains the upstream source.

For GitHub Pages, deploy this folder as a static site and use `/reader.html` as the entry point. The project uses relative asset URLs, so it also works beneath a repository subpath.
