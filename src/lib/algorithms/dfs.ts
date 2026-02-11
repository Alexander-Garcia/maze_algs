import type { Maze } from '$lib/maze/types';
import type { Position, TraversalResult, TraversalStep } from './types';
import { getKey, getNeighbors } from './types';

export function dfs(maze: Maze): TraversalResult {
  const steps: TraversalStep[] = [];
  const visited = new Set<string>();
  const parent = new Map<string, Position | null>();

  const stack: Position[] = [maze.start];
  parent.set(getKey(maze.start), null);

  let found = false;
  let endPos: Position | null = null;

  while (stack.length > 0) {
    const current = stack.pop()!;
    const key = getKey(current);

    if (visited.has(key)) continue;

    visited.add(key);
    steps.push({ position: current, type: 'visit' });

    if (current.row === maze.end.row && current.col === maze.end.col) {
      found = true;
      endPos = current;
      break;
    }

    const neighbors = getNeighbors(maze, current);
    for (const neighbor of neighbors) {
      const neighborKey = getKey(neighbor);
      if (!visited.has(neighborKey)) {
        if (!parent.has(neighborKey)) {
          parent.set(neighborKey, current);
        }
        stack.push(neighbor);
      }
    }
  }

  const path: Position[] = [];
  if (found && endPos) {
    let current: Position | null = endPos;
    while (current) {
      path.unshift(current);
      current = parent.get(getKey(current)) || null;
    }
  }

  return { steps, path, found };
}
