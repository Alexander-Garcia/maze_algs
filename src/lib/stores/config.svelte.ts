import type { MazeAlgorithm } from '$lib/maze/types';

export type SearchAlgorithm = 'bfs' | 'dfs';
export type AnimationSpeed = 'slow' | 'medium' | 'fast';

export interface Config {
  width: number;
  height: number;
  mazeAlgorithm: MazeAlgorithm;
  searchAlgorithm: SearchAlgorithm;
  animationSpeed: AnimationSpeed;
}

export const SPEED_MS: Record<AnimationSpeed, number> = {
  slow: 100,
  medium: 50,
  fast: 10,
};

export const DEFAULT_CONFIG: Config = {
  width: 20,
  height: 20,
  mazeAlgorithm: 'recursive-backtracking',
  searchAlgorithm: 'bfs',
  animationSpeed: 'medium',
};

function createConfigStore() {
  let config = $state<Config>({ ...DEFAULT_CONFIG });

  return {
    get config() {
      return config;
    },
    setWidth(width: number) {
      config.width = Math.max(5, Math.min(50, width));
    },
    setHeight(height: number) {
      config.height = Math.max(5, Math.min(50, height));
    },
    setMazeAlgorithm(algorithm: MazeAlgorithm) {
      config.mazeAlgorithm = algorithm;
    },
    setSearchAlgorithm(algorithm: SearchAlgorithm) {
      config.searchAlgorithm = algorithm;
    },
    setAnimationSpeed(speed: AnimationSpeed) {
      config.animationSpeed = speed;
    },
    reset() {
      config = { ...DEFAULT_CONFIG };
    },
  };
}

export const configStore = createConfigStore();
