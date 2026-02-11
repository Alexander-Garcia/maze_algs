# TICKET-001: Configuration Options

## Summary

Create a configuration panel with controls for maze generation and traversal visualization.

## Requirements

- Maze width/height sliders (5-50 cells, default 20)
- Maze generation algorithm selector (Recursive Backtracking / Prim's)
- Search algorithm selector (BFS / DFS)
- Animation speed control (slow/medium/fast)
- Generate, Start, and Reset buttons

## Files

- `src/lib/stores/config.ts` - Svelte 5 runes-based state management
- `src/lib/components/ConfigPanel.svelte` - UI component

## Acceptance Criteria

- [ ] All controls function correctly
- [ ] State persists during session
- [ ] Buttons trigger appropriate actions
