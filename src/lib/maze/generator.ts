import type { Cell, Maze, MazeAlgorithm, Direction } from './types';
import { OPPOSITE_DIRECTION, DIRECTION_OFFSET } from './types';

function createGrid(width: number, height: number): Cell[][] {
  const cells: Cell[][] = [];
  for (let row = 0; row < height; row++) {
    cells[row] = [];
    for (let col = 0; col < width; col++) {
      cells[row][col] = {
        row,
        col,
        walls: { top: true, right: true, bottom: true, left: true },
        visited: false,
      };
    }
  }
  return cells;
}

function getUnvisitedNeighbors(
  cells: Cell[][],
  cell: Cell,
): { cell: Cell; direction: Direction }[] {
  const neighbors: { cell: Cell; direction: Direction }[] = [];
  const directions: Direction[] = ['top', 'right', 'bottom', 'left'];

  for (const dir of directions) {
    const offset = DIRECTION_OFFSET[dir];
    const newRow = cell.row + offset.row;
    const newCol = cell.col + offset.col;

    if (newRow >= 0 && newRow < cells.length && newCol >= 0 && newCol < cells[0].length) {
      const neighbor = cells[newRow][newCol];
      if (!neighbor.visited) {
        neighbors.push({ cell: neighbor, direction: dir });
      }
    }
  }

  return neighbors;
}

function removeWall(cell1: Cell, cell2: Cell, direction: Direction): void {
  cell1.walls[direction] = false;
  cell2.walls[OPPOSITE_DIRECTION[direction]] = false;
}

function recursiveBacktracking(cells: Cell[][], startRow: number, startCol: number): void {
  const stack: Cell[] = [cells[startRow][startCol]];
  cells[startRow][startCol].visited = true;

  while (stack.length > 0) {
    const current = stack[stack.length - 1];
    const neighbors = getUnvisitedNeighbors(cells, current);

    if (neighbors.length === 0) {
      stack.pop();
    } else {
      const { cell: next, direction } = neighbors[Math.floor(Math.random() * neighbors.length)];
      removeWall(current, next, direction);
      next.visited = true;
      stack.push(next);
    }
  }
}

interface Wall {
  cell1: { row: number; col: number };
  cell2: { row: number; col: number };
  direction: Direction;
}

function primsAlgorithm(cells: Cell[][], startRow: number, startCol: number): void {
  const inMaze: boolean[][] = cells.map((row) => row.map(() => false));
  const walls: Wall[] = [];

  function addWalls(row: number, col: number): void {
    const directions: Direction[] = ['top', 'right', 'bottom', 'left'];
    for (const dir of directions) {
      const offset = DIRECTION_OFFSET[dir];
      const newRow = row + offset.row;
      const newCol = col + offset.col;

      if (newRow >= 0 && newRow < cells.length && newCol >= 0 && newCol < cells[0].length) {
        if (!inMaze[newRow][newCol]) {
          walls.push({
            cell1: { row, col },
            cell2: { row: newRow, col: newCol },
            direction: dir,
          });
        }
      }
    }
  }

  inMaze[startRow][startCol] = true;
  cells[startRow][startCol].visited = true;
  addWalls(startRow, startCol);

  while (walls.length > 0) {
    const wallIndex = Math.floor(Math.random() * walls.length);
    const wall = walls[wallIndex];
    walls.splice(wallIndex, 1);

    const { cell1, cell2, direction } = wall;

    if (inMaze[cell1.row][cell1.col] !== inMaze[cell2.row][cell2.col]) {
      removeWall(cells[cell1.row][cell1.col], cells[cell2.row][cell2.col], direction);

      const newCell = inMaze[cell1.row][cell1.col] ? cell2 : cell1;
      inMaze[newCell.row][newCell.col] = true;
      cells[newCell.row][newCell.col].visited = true;
      addWalls(newCell.row, newCell.col);
    }
  }
}

export function generateMaze(width: number, height: number, algorithm: MazeAlgorithm): Maze {
  const cells = createGrid(width, height);

  if (algorithm === 'recursive-backtracking') {
    recursiveBacktracking(cells, 0, 0);
  } else {
    primsAlgorithm(cells, 0, 0);
  }

  // Reset visited flags for traversal algorithms
  for (const row of cells) {
    for (const cell of row) {
      cell.visited = false;
    }
  }

  return {
    width,
    height,
    cells,
    start: { row: 0, col: 0 },
    end: { row: height - 1, col: width - 1 },
  };
}
