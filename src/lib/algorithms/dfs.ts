import type { Maze } from '$lib/maze/types';
import type { Position, TraversalResult, TraversalStep } from './types';

function getKey(pos: Position): string {
  return `${pos.row},${pos.col}`;
}

function canMove(maze: Maze, from: Position, to: Position): boolean {
  const cell = maze.cells[from.row][from.col];
  const dr = to.row - from.row;
  const dc = to.col - from.col;

  if (dr === -1 && !cell.walls.top) return true;
  if (dr === 1 && !cell.walls.bottom) return true;
  if (dc === -1 && !cell.walls.left) return true;
  if (dc === 1 && !cell.walls.right) return true;

  return false;
}

function getNeighbors(maze: Maze, pos: Position): Position[] {
  const neighbors: Position[] = [];
  const directions = [
    { row: -1, col: 0 },
    { row: 1, col: 0 },
    { row: 0, col: -1 },
    { row: 0, col: 1 },
  ];

  for (const dir of directions) {
    const newPos = { row: pos.row + dir.row, col: pos.col + dir.col };
    if (
      newPos.row >= 0 &&
      newPos.row < maze.height &&
      newPos.col >= 0 &&
      newPos.col < maze.width &&
      canMove(maze, pos, newPos)
    ) {
      neighbors.push(newPos);
    }
  }

  return neighbors;
}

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
