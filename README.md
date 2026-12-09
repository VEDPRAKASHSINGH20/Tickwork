# Tickwork

An interactive place to watch algorithms work, one decision at a time.
React + Vite, plain JavaScript and CSS. No backend, no accounts, works offline (fonts are bundled).

## Run it

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev      # open the URL it prints
npm test         # algorithm tests (Node's built-in test runner)
npm run build    # production build in dist/
npm run preview  # serve that build locally
```

## Design: The Bench

Algorithms are instruments you operate: enamel casing, cream keys, a dark screen with amber
signals, and a paper printout of every step. Orange marks the main key. On screen, amber is the
current route, red is refused and mint is solved.

## What is on the bench now

- Sorting: bubble, selection, insertion, merge, quick and heap sort
- Pathfinding: breadth-first, depth-first, Dijkstra, A* and greedy best-first
- Backtracking: N-Queens (4x4, 5x5, 6x6)
- Every instrument has a speed dial, and your chosen algorithm and speeds are remembered

To add an algorithm, write a function that returns events and add one line to the list in
`algorithms/sorting/index.js` or `algorithms/pathfinding/search.js`. The pickers build themselves.

## Progress

- [x] Phase 1: foundation, design system, landing page, themes
- [ ] Phase 2: sorting visualizer
- [ ] Phase 3: pathfinding visualizer
- [ ] Phase 4: backtracking visualizer
- [ ] Phase 5: polish
- [ ] Phase 6: final delivery

## How it fits together

```
algorithms/*   plain functions: input -> list of events (no React)
      |
engine/usePlayback.js   which step are we on? play, pause, seek
      |
features/*     draw "input + first N events"
```

Because the screen is always rebuilt from the first N events, stepping backward is the same
operation as stepping forward, and the board and tree cannot get out of sync.

## Important files

| File | Why it exists | Connects to |
|---|---|---|
| `src/main.jsx` | Starts React with hash routing and loads fonts and styles | `app/App.jsx` |
| `src/app/sections.js` | One list describing the three sections | header, footer, routes, landing page |
| `src/app/App.jsx` | Page layout and routes | header, footer, pages |
| `src/styles/tokens.css` | Every colour and font, for the green and cream finishes | all CSS |
| `src/hooks/useTheme.js` | Toggles and remembers the theme | header; `index.html` applies it before first paint |
| `src/engine/usePlayback.js` | Shared play/pause/step logic | every instrument |
| `src/components/TransportKeys.jsx` | Step back, run and step on keys | takes the `usePlayback` result |
| `src/components/Dial.jsx` | The speed knob (a real range input underneath) | `QueensDemo` |
| `src/algorithms/backtracking/nQueens.js` | Produces N-Queens events and rebuilds the board at any step | hero demo, tests |
| `src/features/backtracking/treeLayout.js` | Works out where each decision-tree node goes | `QueensTree` |
| `src/features/backtracking/QueensDemo.jsx` | The instrument: board, tree, message, timeline, printout | `QueensBoard`, `QueensTree`, `Printout` |
| `src/features/instruments/` | Fader desk, lamp wall and stack drawers | landing and section pages |

`insertionSort.js` and `bfs.js` are small versions that power those instruments; phases 2 and 3 extend them.

## Deploying

`npm run build`, then publish `dist/`. On Vercel the Vite preset works as is. The build uses
relative paths and hash routing, so it also works in a GitHub Pages sub-folder.
