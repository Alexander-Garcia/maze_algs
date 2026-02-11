# TICKET-004: DFS Algorithm

## Summary

Implement Depth-First Search for maze traversal.

## Requirements

- Stack-based deep exploration
- Records each visited cell in order for playback
- Respects maze walls (cannot pass through walls)
- Returns both the exploration order and the final path

## Files

- `src/lib/algorithms/types.ts` - Shared type definitions for algorithms
- `src/lib/algorithms/dfs.ts` - DFS implementation

## Acceptance Criteria

- [ ] Explores maze depth-first (follows paths to dead ends before backtracking)
- [ ] Finds a valid path to end (not necessarily shortest)
- [ ] Returns complete visitation history for animation
