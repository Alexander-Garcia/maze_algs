<script lang="ts">
  import {
    configStore,
    type AnimationSpeed,
    type SearchAlgorithm,
  } from '$lib/stores/config.svelte';
  import type { MazeAlgorithm } from '$lib/maze/types';

  interface Props {
    onGenerate: () => void;
    onStart: () => void;
    onReset: () => void;
    isRunning: boolean;
  }

  let { onGenerate, onStart, onReset, isRunning }: Props = $props();

  let width = $derived(configStore.config.width);
  let height = $derived(configStore.config.height);
  let mazeAlgorithm = $derived(configStore.config.mazeAlgorithm);
  let searchAlgorithm = $derived(configStore.config.searchAlgorithm);
  let animationSpeed = $derived(configStore.config.animationSpeed);

  function handleWidthChange(e: Event) {
    const target = e.target as HTMLInputElement;
    configStore.setWidth(parseInt(target.value, 10));
  }

  function handleHeightChange(e: Event) {
    const target = e.target as HTMLInputElement;
    configStore.setHeight(parseInt(target.value, 10));
  }

  function handleMazeAlgorithmChange(e: Event) {
    const target = e.target as HTMLSelectElement;
    configStore.setMazeAlgorithm(target.value as MazeAlgorithm);
  }

  function handleSearchAlgorithmChange(e: Event) {
    const target = e.target as HTMLSelectElement;
    configStore.setSearchAlgorithm(target.value as SearchAlgorithm);
  }

  function handleSpeedChange(e: Event) {
    const target = e.target as HTMLSelectElement;
    configStore.setAnimationSpeed(target.value as AnimationSpeed);
  }
</script>

<div class="config-panel">
  <h2>Configuration</h2>

  <div class="config-group">
    <label>
      Width: {width}
      <input
        type="range"
        min="5"
        max="50"
        value={width}
        onchange={handleWidthChange}
        disabled={isRunning}
      />
    </label>
  </div>

  <div class="config-group">
    <label>
      Height: {height}
      <input
        type="range"
        min="5"
        max="50"
        value={height}
        onchange={handleHeightChange}
        disabled={isRunning}
      />
    </label>
  </div>

  <div class="config-group">
    <label>
      Maze Algorithm:
      <select value={mazeAlgorithm} onchange={handleMazeAlgorithmChange} disabled={isRunning}>
        <option value="recursive-backtracking">Recursive Backtracking</option>
        <option value="prims">Prim's Algorithm</option>
      </select>
    </label>
  </div>

  <div class="config-group">
    <label>
      Search Algorithm:
      <select value={searchAlgorithm} onchange={handleSearchAlgorithmChange} disabled={isRunning}>
        <option value="bfs">Breadth-First Search (BFS)</option>
        <option value="dfs">Depth-First Search (DFS)</option>
      </select>
    </label>
  </div>

  <div class="config-group">
    <label>
      Animation Speed:
      <select value={animationSpeed} onchange={handleSpeedChange}>
        <option value="slow">Slow</option>
        <option value="medium">Medium</option>
        <option value="fast">Fast</option>
      </select>
    </label>
  </div>

  <div class="button-group">
    <button onclick={onGenerate} disabled={isRunning}>Generate Maze</button>
    <button onclick={onStart} disabled={isRunning}>Start Search</button>
    <button onclick={onReset}>Reset</button>
  </div>
</div>

<style>
  .config-panel {
    background: #f5f5f5;
    padding: 1.5rem;
    border-radius: 8px;
    min-width: 280px;
  }

  h2 {
    margin: 0 0 1rem 0;
    font-size: 1.25rem;
    color: #333;
  }

  .config-group {
    margin-bottom: 1rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-size: 0.9rem;
    color: #555;
  }

  input[type='range'] {
    width: 100%;
    cursor: pointer;
  }

  input[type='range']:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  select {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 0.9rem;
    background: white;
  }

  select:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .button-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-top: 1.5rem;
  }

  button {
    padding: 0.75rem 1rem;
    border: none;
    border-radius: 4px;
    font-size: 0.9rem;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  button:first-child {
    background: #4a90d9;
    color: white;
  }

  button:first-child:hover:not(:disabled) {
    background: #357abd;
  }

  button:nth-child(2) {
    background: #5cb85c;
    color: white;
  }

  button:nth-child(2):hover:not(:disabled) {
    background: #449d44;
  }

  button:last-child {
    background: #d9534f;
    color: white;
  }

  button:last-child:hover:not(:disabled) {
    background: #c9302c;
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
</style>
