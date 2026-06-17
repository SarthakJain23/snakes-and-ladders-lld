import { ObstacleType } from "../enum/obstacle-type.enum";
import { ObstacleFactory } from "../factory/obstacle.factory";
import { Board } from "../model/board.model";
import { Dice } from "../model/dice.model";
import { Player } from "../model/player.model";

export class Game {
  private numOfSnakes: number;
  private numOfLadders: number;
  private players: Player[];
  private board: Board;
  private dice: Dice;

  constructor(
    size: number,
    numOfSnakes: number,
    numOfLadders: number,
    numOfDices: number,
  ) {
    this.numOfSnakes = numOfSnakes;
    this.numOfLadders = numOfLadders;

    this.board = new Board(size);
    this.dice = new Dice(numOfDices);
    this.players = [];

    this.initBoardObstacles();
  }

  private initBoardObstacles() {
    this.generateObstacles(this.numOfSnakes, ObstacleType.SNAKE);
    this.generateObstacles(this.numOfLadders, ObstacleType.LADDER);
  }

  private generateObstacles(count: number, type: ObstacleType) {
    const size = this.board.getSize();
    while (count > 0) {
      let up = Math.floor(Math.random() * (size - 1)) + 2;
      let down = Math.floor(Math.random() * (up - 1)) + 1;

      const obstacle = ObstacleFactory.createObstacle(type, up, down);
      if (this.board.addObstacle(obstacle)) count--;
    }
  }

  public addPlayer(player: Player) {
    this.players.push(player);
  }

  public startGame() {
    while (this.players.length > 1) {
      const currPlayer = this.players.shift();
      if (!currPlayer) continue;

      const diceRoll = this.dice.roll();
      const newPosition = this.board.getNewPosition(currPlayer, diceRoll);
      console.log(`${currPlayer.getName()} rolled ${diceRoll}`);

      if (newPosition === currPlayer.getPosition()) {
        this.players.push(currPlayer);
        continue;
      }

      currPlayer.setPosition(newPosition);

      if (newPosition === this.board.getSize()) {
        console.log(`Winner is ${currPlayer.getName()}`);
      } else {
        this.players.push(currPlayer);
      }
    }
  }
}
