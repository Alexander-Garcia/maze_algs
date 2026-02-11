# TICKET-002: Maze Generation Algorithms

## Summary

Implement two maze generation algorithms with a common data structure.

## Requirements

- Recursive Backtracking algorithm (creates long winding corridors)
- Prim's algorithm (creates more branching, shorter dead ends)
- Common maze data structure with wall representation
- Start position at top-left, end position at bottom-right
- All generated mazes must be solvable

## Files

- `src/lib/maze/types.ts` - Type definitions for maze data structures
- `src/lib/maze/generator.ts` - Both generation algorithms

## Acceptance Criteria

- [ ] Both algorithms generate valid mazes
- [ ] Mazes are always solvable
- [ ] Visual difference between algorithm outputs is noticeable
