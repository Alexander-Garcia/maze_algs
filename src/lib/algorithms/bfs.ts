import type { Maze } from '$lib/maze/types';
import type { Position, TraversalResult, TraversalStep } from './types';
import { getKey, getNeighbors } from './types';

export function bfs(maze: Maze): TraversalResult {
  const steps: TraversalStep[] = [];
  const visited = new Set<string>();
  const parent = new Map<string, Position | null>();

  const queue: Position[] = [maze.start];
  visited.add(getKey(maze.start));
  parent.set(getKey(maze.start), null);

  let found = false;
  let endPos: Position | null = null;

  while (queue.length > 0) {
    const current = queue.shift()!;
    steps.push({ position: current, type: 'visit' });

    if (current.row === maze.end.row && current.col === maze.end.col) {
      found = true;
      endPos = current;
      break;
    }

    for (const neighbor of getNeighbors(maze, current)) {
      const key = getKey(neighbor);
      if (!visited.has(key)) {
        visited.add(key);
        parent.set(key, current);
        queue.push(neighbor);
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
