import { ObstacleType } from "../enum/obstacle-type.enum";

export abstract class Obstacle {
  protected src: number;
  protected dest: number;

  constructor(src: number, dest: number) {
    this.src = src;
    this.dest = dest;
  }

  public getSrc(): number {
    return this.src;
  }

  public getDest(): number {
    return this.dest;
  }

  public movePlayer(): number {
    return this.dest;
  }

  abstract getObstacleType(): ObstacleType;
}
