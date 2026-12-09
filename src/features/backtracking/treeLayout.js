/**
 * Positions a decision tree. Leaves get evenly spaced slots from left to right,
 * and every parent sits in the middle of its children.
 * x is a fraction from 0 to 1, depth is 0 for the root.
 */
export function layoutTree(events) {
  const nodes = new Map([[0, { id: 0, parentId: null, depth: 0, children: [], createdAt: 0 }]]);

  events.forEach((event, index) => {
    if (event.type !== 'place' && event.type !== 'reject') return;
    const node = {
      id: event.nodeId,
      parentId: event.parentId,
      depth: event.row + 1,
      col: event.col,
      children: [],
      createdAt: index + 1, // the playback step that first shows this node
    };
    nodes.set(node.id, node);
    nodes.get(node.parentId).children.push(node);
  });

  let leafCount = 0;
  (function assignSlots(node) {
    if (node.children.length === 0) {
      node.slot = leafCount++;
      return;
    }
    node.children.forEach(assignSlots);
    node.slot = (node.children[0].slot + node.children.at(-1).slot) / 2;
  })(nodes.get(0));

  const list = [...nodes.values()];
  list.forEach((node) => {
    node.x = leafCount > 1 ? node.slot / (leafCount - 1) : 0.5;
  });
  return list;
}
