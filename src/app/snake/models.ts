export type Action = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface State {
  foodDirection: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
  dangerAhead: boolean;
  dangerLeft: boolean;
  dangerRight: boolean;
}