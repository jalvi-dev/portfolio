import { Injectable } from '@angular/core';
import { Action, State } from './models';

@Injectable({ providedIn: 'root' })
export class SnakeEngineService {

  gridSize = 20;
  tileSize = 20;

  snake: { x: number; y: number }[] = [];
  direction: Action = 'RIGHT';
  food: { x: number; y: number } = { x: 0, y: 0 };

  constructor() {
    this.reset();
  }

  update() {
    const head = { ...this.snake[0] };

    switch(this.direction) {
      case 'UP': head.y--; break;
      case 'DOWN': head.y++; break;
      case 'LEFT': head.x--; break;
      case 'RIGHT': head.x++; break;
    }

    this.snake.unshift(head);

    // Comer comida
    if (head.x === this.food.x && head.y === this.food.y) {
      this.food = this.randomFood();
    } else {
      this.snake.pop();
    }

    // Evitar que la Snake desaparezca
    if (this.isDead()) {
      this.reset();
    }
  }

  setDirection(action: Action) {
    this.direction = action;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.clearRect(0, 0, this.gridSize * this.tileSize, this.gridSize * this.tileSize);

    ctx.fillStyle = 'green';
    this.snake.forEach(seg =>
      ctx.fillRect(seg.x * this.tileSize, seg.y * this.tileSize, this.tileSize, this.tileSize)
    );

    ctx.fillStyle = 'red';
    ctx.fillRect(this.food.x * this.tileSize, this.food.y * this.tileSize, this.tileSize, this.tileSize);
  }

  getState(): State {
    const forward = this.direction;
    const left = this.turnLeft(forward);
    const right = this.turnRight(forward);

    return {
      foodDirection: this.getFoodDirection(),
      dangerAhead: this.isDanger(this.nextPosition(forward)),
      dangerLeft: this.isDanger(this.nextPosition(left)),
      dangerRight: this.isDanger(this.nextPosition(right))
    };
  }

  // ---------------- Helper Methods ----------------

  public isDead(): boolean {
    const head = this.snake[0];
    if (head.x < 0 || head.y < 0 || head.x >= this.gridSize || head.y >= this.gridSize) return true;
    for (let i = 1; i < this.snake.length; i++) {
      if (head.x === this.snake[i].x && head.y === this.snake[i].y) return true;
    }
    return false;
  }

  public isDanger(pos: { x: number; y: number }): boolean {
    if (pos.x < 0 || pos.y < 0 || pos.x >= this.gridSize || pos.y >= this.gridSize) return true;
    return this.snake.some(s => s.x === pos.x && s.y === pos.y);
  }

  public nextSafeAction(): Action {
    const possible: Action[] = ['UP','DOWN','LEFT','RIGHT'];
    const safe = possible.filter(a => !this.isDanger(this.nextPosition(a)));
    return safe.length ? safe[Math.floor(Math.random()*safe.length)] : 'UP';
  }

  public nextPosition(dir: Action, pos = this.snake[0]) {
    const next = { ...pos };
    switch(dir) {
      case 'UP': next.y--; break;
      case 'DOWN': next.y++; break;
      case 'LEFT': next.x--; break;
      case 'RIGHT': next.x++; break;
    }
    return next;
  }

  private turnLeft(dir: Action): Action {
    switch(dir) {
      case 'UP': return 'LEFT';
      case 'LEFT': return 'DOWN';
      case 'DOWN': return 'RIGHT';
      case 'RIGHT': return 'UP';
    }
  }

  private turnRight(dir: Action): Action {
    switch(dir) {
      case 'UP': return 'RIGHT';
      case 'RIGHT': return 'DOWN';
      case 'DOWN': return 'LEFT';
      case 'LEFT': return 'UP';
    }
  }

  private getFoodDirection(): State['foodDirection'] {
    const head = this.snake[0];
    const dx = this.food.x - head.x;
    const dy = this.food.y - head.y;
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'RIGHT' : 'LEFT';
    return dy > 0 ? 'DOWN' : 'UP';
  }

  private randomFood(): { x: number; y: number } {
  let pos: { x: number; y: number };
  do {
    pos = {
      x: Math.floor(Math.random() * this.gridSize),
      y: Math.floor(Math.random() * this.gridSize)
    };
  } while (this.snake.some(s => s.x === pos.x && s.y === pos.y));
  return pos;
}

  public reset() {
    this.snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 }
    ];
    this.direction = 'RIGHT';
    this.food = this.randomFood();
  }
  public getDirectionTowardsFood(): Action {
  const head = this.snake[0];
  const dx = this.food.x - head.x;
  const dy = this.food.y - head.y;

  const possible: Action[] = ['UP','DOWN','LEFT','RIGHT'];
  const safe = possible.filter(a => !this.isDanger(this.nextPosition(a)));

  // Priorizar movimiento horizontal si dx mayor
  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 0 && safe.includes('RIGHT')) return 'RIGHT';
    if (dx < 0 && safe.includes('LEFT')) return 'LEFT';
  }

  // Priorizar movimiento vertical
  if (dy > 0 && safe.includes('DOWN')) return 'DOWN';
  if (dy < 0 && safe.includes('UP')) return 'UP';

  // fallback seguro
  return safe.length ? safe[Math.floor(Math.random() * safe.length)] : 'UP';
}
public getRandomSafeAction(): Action {
  const possible: Action[] = ['UP','DOWN','LEFT','RIGHT'];
  const safe = possible.filter(a => !this.isDanger(this.nextPosition(a)));
  return safe.length ? safe[Math.floor(Math.random() * safe.length)] : 'UP';
}

}
