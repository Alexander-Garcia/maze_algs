export interface Cell {
  row: number;
  col: number;
  walls: {
    top: boolean;
    right: boolean;
    bottom: boolean;
    left: boolean;
  };
  visited: boolean;
}

export interface Maze {
  width: number;
  height: number;
  cells: Cell[][];
  start: { row: number; col: number };
  end: { row: number; col: number };
}

export type MazeAlgorithm = 'recursive-backtracking' | 'prims';

export type Direction = 'top' | 'right' | 'bottom' | 'left';

export const OPPOSITE_DIRECTION: Record<Direction, Direction> = {
  top: 'bottom',
  right: 'left',
  bottom: 'top',
  left: 'right',
};

export const DIRECTION_OFFSET: Record<Direction, { row: number; col: number }> = {
  top: { row: -1, col: 0 },
  right: { row: 0, col: 1 },
  bottom: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
};
