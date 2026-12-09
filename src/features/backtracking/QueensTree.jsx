import { useEffect, useRef } from 'react';

const LEFT = 52;
const RIGHT = 18;
const TOP = 20;
const LEVEL = 65;
const MIN_WIDTH = 640;
const LEAF_SLOT = 28; // room for one leaf, so big trees scroll sideways instead of overlapping

const STATUS_LABEL = {
  open: 'being explored',
  rejected: 'rejected',
  failed: 'led to a dead end',
  solved: 'part of the solution',
};

// The whole tree is drawn faintly from the start; branches light up as they are explored.
export default function QueensTree({ size, nodes, state, step, onSelect }) {
  const parentIds = new Set(nodes.map((node) => node.parentId));
  const leafCount = nodes.filter((node) => !parentIds.has(node.id)).length;
  const width = Math.max(MIN_WIDTH, leafCount * LEAF_SLOT + LEFT + RIGHT);
  const height = TOP + size * LEVEL + 32;

  const xOf = (node) => LEFT + node.x * (width - LEFT - RIGHT);
  const yOf = (node) => TOP + node.depth * LEVEL;

  const byId = new Map(nodes.map((node) => [node.id, node]));
  const activeId = state.current?.nodeId ?? 0;
  const statusOf = (node) => (node.id === 0 ? 'root' : state.status.get(node.id) ?? 'unexplored');

  // When the tree scrolls sideways, keep the current node in view.
  const scroller = useRef(null);
  const activeX = xOf(byId.get(activeId)) / width;
  useEffect(() => {
    const box = scroller.current;
    box.scrollTo({ left: activeX * box.scrollWidth - box.clientWidth / 2, behavior: 'smooth' });
  }, [activeX]);

  return (
    <div className="tree-scroll" ref={scroller}>
      <svg
        className="tree"
        viewBox={`0 0 ${width} ${height}`}
        style={width > MIN_WIDTH ? { minWidth: width } : undefined}
        role="group"
        aria-label="Decision tree"
      >
        {Array.from({ length: size }, (_, i) => i + 1).map((depth) => (
          <text key={depth} className="tree-row" x="0" y={TOP + depth * LEVEL + 4}>
            Row {depth}
          </text>
        ))}

        {nodes.slice(1).map((node) => {
          const parent = byId.get(node.parentId);
          const midY = (yOf(parent) + yOf(node)) / 2;
          return (
            <path
              key={node.id}
              className={`edge is-${statusOf(node)}`}
              d={`M${xOf(parent)} ${yOf(parent)} C${xOf(parent)} ${midY} ${xOf(node)} ${midY} ${xOf(node)} ${yOf(node)}`}
            />
          );
        })}

        {nodes.map((node) => {
          const status = statusOf(node);
          const explored = node.createdAt <= step && node.id !== 0;
          const label = `Row ${node.depth}, column ${node.col + 1}: ${STATUS_LABEL[status]}`;
          return (
            <g
              key={node.id}
              className={`node is-${status}${node.id === activeId ? ' is-active' : ''}`}
              transform={`translate(${xOf(node)} ${yOf(node)})`}
              {...(explored && {
                role: 'button',
                tabIndex: 0,
                'aria-label': label,
                onClick: () => onSelect(node.createdAt),
                onKeyDown: (event) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return;
                  event.preventDefault();
                  onSelect(node.createdAt);
                },
              })}
            >
              {explored && <title>{label}</title>}
              <circle r="12" />
              {node.id !== 0 && <text dy="4">{node.col + 1}</text>}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
