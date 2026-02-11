<script lang="ts">
  import type { Maze } from '$lib/maze/types';
  import type { Position } from '$lib/algorithms/types';
  import Cell from './Cell.svelte';

  interface Props {
    maze: Maze | null;
    visitedCells: Set<string>;
    currentCell: Position | null;
    pathCells: Set<string>;
  }

  let { maze, visitedCells, currentCell, pathCells }: Props = $props();

  function getKey(row: number, col: number): string {
    return `${row},${col}`;
  }

  let cellSize = $derived.by(() => {
    if (!maze) return 20;
    const maxGridSize = 600;
    const maxDimension = Math.max(maze.width, maze.height);
    return Math.max(10, Math.floor(maxGridSize / maxDimension));
  });
</script>

{#if maze}
  <div class="maze-container">
    <div
      class="maze-grid"
      style="grid-template-columns: repeat({maze.width}, {cellSize}px); grid-template-rows: repeat({maze.height}, {cellSize}px);"
    >
      {#each maze.cells as row, rowIndex (rowIndex)}
        {#each row as cell, colIndex (colIndex)}
          {@const key = getKey(rowIndex, colIndex)}
          <Cell
            {cell}
            isStart={rowIndex === maze.start.row && colIndex === maze.start.col}
            isEnd={rowIndex === maze.end.row && colIndex === maze.end.col}
            isVisited={visitedCells.has(key)}
            isCurrent={currentCell?.row === rowIndex && currentCell?.col === colIndex}
            isPath={pathCells.has(key)}
            {cellSize}
          />
        {/each}
      {/each}
    </div>
  </div>
{:else}
  <div class="no-maze">
    <p>Generate a maze to get started</p>
  </div>
{/if}

<style>
  .maze-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
  }

  .maze-grid {
    display: grid;
    background: #333;
    border: 2px solid #333;
  }

  .no-maze {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 400px;
    background: #f9f9f9;
    border-radius: 8px;
    color: #666;
    font-size: 1.1rem;
  }
</style>
