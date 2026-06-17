import { ObstacleType } from "../enum/obstacle-type.enum";
import { Obstacle } from "./obstacle.model";

export class Snake extends Obstacle {
  constructor(head: number, tail: number) {
    super(head, tail);
  }

  getObstacleType(): ObstacleType {
    return ObstacleType.SNAKE;
  }
}
