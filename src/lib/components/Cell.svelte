<script lang="ts">
  import type { Cell } from '$lib/maze/types';

  interface Props {
    cell: Cell;
    isStart: boolean;
    isEnd: boolean;
    isVisited: boolean;
    isCurrent: boolean;
    isPath: boolean;
    cellSize: number;
  }

  let { cell, isStart, isEnd, isVisited, isCurrent, isPath, cellSize }: Props = $props();

  let cellClass = $derived.by(() => {
    if (isStart) return 'start';
    if (isEnd) return 'end';
    if (isCurrent) return 'current';
    if (isPath) return 'path';
    if (isVisited) return 'visited';
    return '';
  });
</script>

<div
  class="cell {cellClass}"
  class:wall-top={cell.walls.top}
  class:wall-right={cell.walls.right}
  class:wall-bottom={cell.walls.bottom}
  class:wall-left={cell.walls.left}
  style="width: {cellSize}px; height: {cellSize}px;"
></div>

<style>
  .cell {
    box-sizing: border-box;
    background: white;
    transition: background-color 0.15s ease;
  }

  .wall-top {
    border-top: 2px solid #333;
  }

  .wall-right {
    border-right: 2px solid #333;
  }

  .wall-bottom {
    border-bottom: 2px solid #333;
  }

  .wall-left {
    border-left: 2px solid #333;
  }

  .start {
    background: #4caf50;
  }

  .end {
    background: #f44336;
  }

  .visited {
    background: #90caf9;
  }

  .current {
    background: #ffeb3b;
  }

  .path {
    background: #ff9800;
  }
</style>
