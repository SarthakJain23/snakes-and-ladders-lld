import { ObstacleType } from "../enum/obstacle-type.enum";
import { Ladder } from "../model/ladder.model";
import { Snake } from "../model/snake.model";

export class ObstacleFactory {
  static createObstacle(type: ObstacleType, start: number, end: number) {
    switch (type) {
      case ObstacleType.SNAKE:
        return new Snake(start, end);
      case ObstacleType.LADDER:
        return new Ladder(start, end);
      default:
        throw new Error("Invalid Obstacle Type");
    }
  }
}
