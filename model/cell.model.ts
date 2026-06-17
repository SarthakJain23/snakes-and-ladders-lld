import { Obstacle } from "../model/obstacle.model";

export class Cell {
  private readonly position: number;
  private obstacle: Obstacle | null;

  constructor(position: number, obstacle: Obstacle | null) {
    this.position = position;
    this.obstacle = obstacle;
  }

  getPosition(): number {
    return this.position;
  }

  getObstacle(): Obstacle | null {
    return this.obstacle;
  }

  setObstacle(obstacle: Obstacle): void {
    this.obstacle = obstacle;
  }

  hasObstacle(): boolean {
    return Boolean(this.obstacle);
  }

  getFinalPosition(): number {
    if (!this.hasObstacle()) return this.position;
    return this.obstacle!.movePlayer();
  }
}
