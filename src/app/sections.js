// The three learning sections. Navigation, landing page, footer and routes all read this list.
export const SECTIONS = [
  {
    path: '/sorting',
    name: 'Sorting',
    phase: 2,
    summary: 'See why two algorithms can reach the same order with very different amounts of work.',
    algorithms: ['Bubble sort', 'Selection sort', 'Insertion sort', 'Merge sort', 'Quick sort', 'Heap sort'],
    planned: [
      'Arrays of 10 to 100 values, random or typed by you',
      'Play, pause and step in both directions',
      'Highlighted pseudocode with comparison and swap counts',
      'Two algorithms side by side on the same input',
    ],
  },
  {
    path: '/pathfinding',
    name: 'Pathfinding',
    phase: 3,
    summary: 'Draw walls, move the goal, and watch each search spread across the grid in its own way.',
    algorithms: ['Breadth-first', 'Depth-first', 'Dijkstra', 'A*', 'Greedy best-first'],
    planned: [
      'A 20 × 40 grid you can draw on with mouse or touch',
      'Movable start and destination',
      'g, h and f costs for A*',
      'Maze generation by recursive backtracking',
    ],
  },
  {
    path: '/backtracking',
    name: 'Backtracking',
    phase: 4,
    summary: 'Follow every guess down its branch, see why it fails, and watch the search climb back.',
    algorithms: ['N-Queens', 'Sudoku', 'Rat in a Maze'],
    planned: [
      'Selectable board sizes and puzzles',
      'A decision tree you can zoom, pan and collapse',
      'The recursion stack beside the board',
      'The reason for every rejected choice',
    ],
  },
];
