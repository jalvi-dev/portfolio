import { Injectable } from '@angular/core';
import { Action, State } from './models';
@Injectable({ providedIn: 'root' })
export class QLearningService {

  public qTable = new Map<string, Map<Action, number>>();

  alpha = 0.1;
  gamma = 0.9;
  epsilon = 0.2;

  private actions: Action[] = ['UP', 'DOWN', 'LEFT', 'RIGHT'];

  private getStateKey(state: State): string {
    return `${state.foodDirection}|${state.dangerAhead}|${state.dangerLeft}|${state.dangerRight}`;
  }

  private ensureState(key: string) {
    if (!this.qTable.has(key)) {
      const map = new Map<Action, number>();
      this.actions.forEach(a => map.set(a, 0));
      this.qTable.set(key, map);
    }
  }

  getAction(state: State): Action {
    const key = this.getStateKey(state);
    this.ensureState(key);

    if (Math.random() < this.epsilon) {
      return this.randomAction();
    }

    return this.bestAction(key);
  }

  updateQValue(
    prevState: State,
    action: Action,
    reward: number,
    nextState: State
  ) {
    const prevKey = this.getStateKey(prevState);
    const nextKey = this.getStateKey(nextState);

    this.ensureState(prevKey);
    this.ensureState(nextKey);

    const currentQ = this.qTable.get(prevKey)!.get(action)!;
    const nextMaxQ = Math.max(
      ...this.qTable.get(nextKey)!.values()
    );

    const updated =
      currentQ +
      this.alpha * (reward + this.gamma * nextMaxQ - currentQ);

    this.qTable.get(prevKey)!.set(action, updated);
  }

  private bestAction(key: string): Action {
    const actions = this.qTable.get(key)!;
    return [...actions.entries()].reduce((a, b) =>
      a[1] > b[1] ? a : b
    )[0];
  }

  private randomAction(): Action {
    return this.actions[Math.floor(Math.random() * this.actions.length)];
  }

  save() {
    // Convertimos el Map en objeto simple para guardar en JSON
    const obj: any = {};
    this.qTable.forEach((actionsMap, state) => {
      obj[state] = Object.fromEntries(actionsMap);
    });
    localStorage.setItem('snake-qtable', JSON.stringify(obj));
    console.log('Q-table guardada en localStorage');
  }

  load() {
    const data = localStorage.getItem('snake-qtable');
    if (!data) return;

    const obj = JSON.parse(data);
    this.qTable = new Map<string, Map<Action, number>>();
    Object.keys(obj).forEach(state => {
      const actionsMap = new Map<Action, number>();
      Object.entries(obj[state]).forEach(([action, value]) => {
        actionsMap.set(action as Action, value as number);
      });
      this.qTable.set(state, actionsMap);
    });
    console.log('Q-table cargada desde localStorage');
  }
}

