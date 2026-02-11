# Recursive Backtracking Algorithm

## Overview

Recursive Backtracking (also known as the Depth-First Search maze generation algorithm) creates mazes by carving passages through a grid, starting from an initial cell and recursively visiting neighbors until no unvisited neighbors remain, then backtracking.

## How It Works

1. **Start** at a random cell (or specified start position)
2. **Mark** the current cell as visited
3. **While** there are unvisited neighbors:
   - Choose a random unvisited neighbor
   - Remove the wall between current cell and chosen neighbor
   - Recursively visit the chosen neighbor
4. **Backtrack** when no unvisited neighbors remain

## Characteristics

### Visual Appearance

- **Long, winding corridors** - The algorithm tends to create passages that snake through the maze
- **Fewer branches** - Corridors tend to extend for longer before branching
- **River-like patterns** - The maze often has a flowing, organic appearance

### Properties

- **Low branching factor** - Each corridor tends to extend until it hits a dead end
- **Long dead ends** - Dead ends can be quite deep
- **Biased toward long passages** - Good for mazes where you want fewer decision points

## Pseudocode

```
function recursiveBacktracking(grid, cell):
    mark cell as visited
    for each neighbor in randomOrder(unvisitedNeighbors(cell)):
        removeWall(cell, neighbor)
        recursiveBacktracking(grid, neighbor)
```

## When to Use

- When you want mazes with long winding passages
- When fewer decision points are desired
- For a more "natural" or "cave-like" appearance
