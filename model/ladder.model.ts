import { ObstacleType } from "../enum/obstacle-type.enum";
import { Obstacle } from "./obstacle.model";

export class Ladder extends Obstacle {
  constructor(top: number, bottom: number) {
    super(bottom, top);
  }

  getObstacleType(): ObstacleType {
    return ObstacleType.LADDER;
  }
}
