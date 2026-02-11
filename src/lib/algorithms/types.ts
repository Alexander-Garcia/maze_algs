import type { Maze } from '$lib/maze/types';

export interface Position {
  row: number;
  col: number;
}

export interface TraversalStep {
  position: Position;
  type: 'visit' | 'backtrack';
}

export interface TraversalResult {
  steps: TraversalStep[];
  path: Position[];
  found: boolean;
}

export function getKey(pos: Position): string {
  return `${pos.row},${pos.col}`;
}

export function canMove(maze: Maze, from: Position, to: Position): boolean {
  const cell = maze.cells[from.row][from.col];
  const dr = to.row - from.row;
  const dc = to.col - from.col;

  if (dr === -1 && !cell.walls.top) return true;
  if (dr === 1 && !cell.walls.bottom) return true;
  if (dc === -1 && !cell.walls.left) return true;
  if (dc === 1 && !cell.walls.right) return true;

  return false;
}

export function getNeighbors(maze: Maze, pos: Position): Position[] {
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
