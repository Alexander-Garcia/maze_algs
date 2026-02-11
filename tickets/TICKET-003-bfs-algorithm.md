# TICKET-003: BFS Algorithm

## Summary

Implement Breadth-First Search for maze traversal.

## Requirements

- Queue-based level-by-level exploration
- Records each visited cell in order for playback
- Respects maze walls (cannot pass through walls)
- Returns both the exploration order and the final path

## Files

- `src/lib/algorithms/bfs.ts` - BFS implementation

## Acceptance Criteria

- [ ] Explores maze level-by-level (radial expansion from start)
- [ ] Finds shortest path to end
- [ ] Returns complete visitation history for animation
