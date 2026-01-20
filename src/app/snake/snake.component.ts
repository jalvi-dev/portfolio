import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { SnakeEngineService } from './snake-engine.service';
import { QLearningService } from './q-learning.service';
import { Action, State } from './models';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-snake',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="snake-wrapper" [class.hidden]="!visible">
  <h2>Snake AI Playground</h2>
  <canvas #canvas width="400" height="400"></canvas>
  <div class="controls">
    <button (click)="toggleAI()">IA: {{ aiEnabled ? 'ON' : 'OFF' }}</button>
    <button (click)="showQTable()">Mostrar Q-table</button>
    <button (click)="toggleVisibility()">
      {{ visible ? 'Hide Snake' : 'Show Snake' }}
    </button>
  </div>
</div>
<div *ngIf="!visible" class="fixed-show-btn">
  <button (click)="toggleVisibility()">Show AI Snake</button>
</div>
  `
})
export class SnakeComponent implements AfterViewInit {

  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  aiEnabled = true;
  ctx!: CanvasRenderingContext2D;

  constructor(
    private engine: SnakeEngineService,
    private ai: QLearningService
  ) {}

  ngAfterViewInit() {
    this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.loop();
  }
  showQTable() {
  this.ai.qTable.forEach((actionsMap, state) => {
    console.log(state, Object.fromEntries(actionsMap));
  });
}
visible = true;

toggleVisibility() {
  this.visible = !this.visible;

  // Cuando volvemos a mostrar la ventana, forzamos render del canvas
  if (this.visible) {
    this.render();
  }
}
private gamesPlayed = 0;

private stepsWithoutFood = 0;
private maxStepsWithoutFood = 200; // por ejemplo, 200 frames sin comer

loop() {
  if (!this.ctx) return;

  const prevState = this.engine.getState();
  let action: Action;

  if (this.aiEnabled) {
    action = this.ai.getAction(prevState);

    if (this.engine.isDanger(this.engine.nextPosition(action))) {
      action = this.engine.getDirectionTowardsFood();
    }
  } else {
    action = this.engine.direction;
  }

  this.engine.setDirection(action);
  this.engine.update();

  const head = this.engine.snake[0];

  let reward = 0;
  if (head.x === this.engine.food.x && head.y === this.engine.food.y) {
    reward = 10;
    this.stepsWithoutFood = 0;
  } else {
    this.stepsWithoutFood++;
  }

  if (this.engine.isDead() || this.stepsWithoutFood > this.maxStepsWithoutFood) {
    reward = this.engine.isDead() ? -100 : -10;
    this.engine.reset();
    this.gamesPlayed++;

    if (this.gamesPlayed % 20 === 0) this.ai.save();
    this.stepsWithoutFood = 0;
  }

  if (this.aiEnabled) {
    const nextState = this.engine.getState();
    this.ai.updateQValue(prevState, action, reward, nextState);
  }

  this.render();
  requestAnimationFrame(() => this.loop());
}
  render() {
    if (!this.ctx) return;
    this.engine.draw(this.ctx);
  }

  toggleAI() {
    this.aiEnabled = !this.aiEnabled;
  }
}
