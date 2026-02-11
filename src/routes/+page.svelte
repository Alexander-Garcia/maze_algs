<script lang="ts">
  import { configStore, SPEED_MS } from '$lib/stores/config.svelte';
  import { generateMaze } from '$lib/maze/generator';
  import { bfs } from '$lib/algorithms/bfs';
  import { dfs } from '$lib/algorithms/dfs';
  import type { Maze } from '$lib/maze/types';
  import type { Position, TraversalResult } from '$lib/algorithms/types';
  import ConfigPanel from '$lib/components/ConfigPanel.svelte';
  import MazeGrid from '$lib/components/MazeGrid.svelte';

  let maze = $state<Maze | null>(null);
  let visitedCells = $state<Set<string>>(new Set());
  let currentCell = $state<Position | null>(null);
  let pathCells = $state<Set<string>>(new Set());
  let isRunning = $state(false);
  let animationId = $state<number | null>(null);

  let cellsVisited = $state(0);
  let pathLength = $state(0);
  let searchComplete = $state(false);

  function getKey(pos: Position): string {
    return `${pos.row},${pos.col}`;
  }

  function handleGenerate() {
    const config = configStore.config;
    maze = generateMaze(config.width, config.height, config.mazeAlgorithm);
    resetVisualization();
  }

  function resetVisualization() {
    if (animationId !== null) {
      clearTimeout(animationId);
      animationId = null;
    }
    visitedCells = new Set();
    currentCell = null;
    pathCells = new Set();
    isRunning = false;
    cellsVisited = 0;
    pathLength = 0;
    searchComplete = false;
  }

  function handleStart() {
    if (!maze || isRunning) return;

    resetVisualization();
    isRunning = true;

    const config = configStore.config;
    const result: TraversalResult = config.searchAlgorithm === 'bfs' ? bfs(maze) : dfs(maze);

    animateTraversal(result);
  }

  function animateTraversal(result: TraversalResult) {
    const { steps, path } = result;
    let stepIndex = 0;

    function animate() {
      if (stepIndex < steps.length) {
        const step = steps[stepIndex];
        currentCell = step.position;
        visitedCells = new Set([...visitedCells, getKey(step.position)]);
        cellsVisited = visitedCells.size;
        stepIndex++;

        const speed = SPEED_MS[configStore.config.animationSpeed];
        animationId = window.setTimeout(animate, speed);
      } else {
        currentCell = null;
        animatePath(path);
      }
    }

    animate();
  }

  function animatePath(path: Position[]) {
    let pathIndex = 0;

    function animate() {
      if (pathIndex < path.length) {
        pathCells = new Set([...pathCells, getKey(path[pathIndex])]);
        pathLength = pathCells.size;
        pathIndex++;

        const speed = SPEED_MS[configStore.config.animationSpeed];
        animationId = window.setTimeout(animate, speed);
      } else {
        isRunning = false;
        searchComplete = true;
        animationId = null;
      }
    }

    animate();
  }

  function handleReset() {
    resetVisualization();
  }
</script>

<svelte:head>
  <title>Maze Algorithm Visualizer</title>
</svelte:head>

<main>
  <h1>Maze Algorithm Visualizer</h1>
  <p class="subtitle">Compare BFS and DFS traversal algorithms</p>

  <div class="app-container">
    <aside class="sidebar">
      <ConfigPanel
        onGenerate={handleGenerate}
        onStart={handleStart}
        onReset={handleReset}
        {isRunning}
      />

      <div class="stats-panel">
        <h3>Statistics</h3>
        <div class="stat">
          <span class="stat-label">Cells Visited:</span>
          <span class="stat-value">{cellsVisited}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Path Length:</span>
          <span class="stat-value">{pathLength}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Status:</span>
          <span class="stat-value">
            {#if isRunning}
              Running...
            {:else if searchComplete}
              Complete
            {:else}
              Ready
            {/if}
          </span>
        </div>
      </div>

      <div class="legend">
        <h3>Legend</h3>
        <div class="legend-item">
          <span class="legend-color start"></span>
          <span>Start</span>
        </div>
        <div class="legend-item">
          <span class="legend-color end"></span>
          <span>End</span>
        </div>
        <div class="legend-item">
          <span class="legend-color visited"></span>
          <span>Visited</span>
        </div>
        <div class="legend-item">
          <span class="legend-color current"></span>
          <span>Current</span>
        </div>
        <div class="legend-item">
          <span class="legend-color path"></span>
          <span>Path</span>
        </div>
      </div>
    </aside>

    <section class="maze-section">
      <MazeGrid {maze} {visitedCells} {currentCell} {pathCells} />
    </section>
  </div>
</main>

<style>
  :global(body) {
    margin: 0;
    font-family:
      -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    background: #e8e8e8;
  }

  main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
  }

  h1 {
    text-align: center;
    color: #333;
    margin: 0 0 0.5rem 0;
  }

  .subtitle {
    text-align: center;
    color: #666;
    margin: 0 0 2rem 0;
  }

  .app-container {
    display: flex;
    gap: 2rem;
    align-items: flex-start;
  }

  .sidebar {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .maze-section {
    flex: 1;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    min-height: 500px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .stats-panel,
  .legend {
    background: #f5f5f5;
    padding: 1rem;
    border-radius: 8px;
  }

  .stats-panel h3,
  .legend h3 {
    margin: 0 0 0.75rem 0;
    font-size: 1rem;
    color: #333;
  }

  .stat {
    display: flex;
    justify-content: space-between;
    padding: 0.25rem 0;
    font-size: 0.9rem;
  }

  .stat-label {
    color: #666;
  }

  .stat-value {
    font-weight: 600;
    color: #333;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem 0;
    font-size: 0.85rem;
  }

  .legend-color {
    width: 20px;
    height: 20px;
    border-radius: 3px;
    border: 1px solid #ccc;
  }

  .legend-color.start {
    background: #4caf50;
  }

  .legend-color.end {
    background: #f44336;
  }

  .legend-color.visited {
    background: #90caf9;
  }

  .legend-color.current {
    background: #ffeb3b;
  }

  .legend-color.path {
    background: #ff9800;
  }

  @media (max-width: 768px) {
    .app-container {
      flex-direction: column;
    }

    .sidebar {
      width: 100%;
    }
  }
</style>
