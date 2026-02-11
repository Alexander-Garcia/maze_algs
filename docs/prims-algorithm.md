# Prim's Algorithm for Maze Generation

## Overview

Prim's Algorithm (adapted for maze generation) grows a maze from a starting cell by randomly selecting walls from a frontier and carving passages. Unlike Recursive Backtracking, it doesn't favor any particular direction, resulting in more uniform branching.

## How It Works

1. **Start** with a grid where all cells are walls
2. **Pick** a starting cell, mark it as part of the maze
3. **Add** all walls of the starting cell to a wall list
4. **While** the wall list is not empty:
   - Pick a random wall from the list
   - If the cell on the opposite side isn't in the maze yet:
     - Remove the wall (create a passage)
     - Mark the new cell as part of the maze
     - Add the new cell's walls to the wall list
   - Remove the wall from the list

## Characteristics

### Visual Appearance

- **More branches** - The maze has many short corridors with frequent branches
- **Shorter dead ends** - Dead ends tend to be shallow
- **Uniform distribution** - Passages spread more evenly across the grid

### Properties

- **High branching factor** - More decision points for the solver
- **Shorter passages** - Corridors don't extend as far before splitting
- **Less predictable** - No directional bias in maze structure

## Pseudocode

```
function primsAlgorithm(grid, startCell):
    maze = {startCell}
    walls = getWalls(startCell)

    while walls is not empty:
        wall = randomChoice(walls)
        cells = getCellsAdjacentToWall(wall)

        if one cell in maze and other not in maze:
            removeWall(wall)
            newCell = cell not in maze
            maze.add(newCell)
            walls.addAll(getWalls(newCell))

        walls.remove(wall)
```

## When to Use

- When you want mazes with many decision points
- When shorter, more uniform passages are desired
- For a more "structured" or "crystalline" appearance
- When the solver should face frequent choices
