export interface Position {
  row: number;
  col: number;
}

export interface TraversalStep {
  position: Position;
  type: 'visit' | 'backtrack';
}

export interface TraversalResult {
  steps: TraversalStep[];
  path: Position[];
  found: boolean;
}
