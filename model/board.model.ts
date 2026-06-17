import { Cell } from "../model/cell.model";
import { Player } from "../model/player.model";
import { Obstacle } from "./obstacle.model";

export class Board {
  private size: number;
  private sideLength: number;
  private grid: Cell[][];

  constructor(size: number) {
    this.size = size;
    this.sideLength = Math.ceil(Math.sqrt(size));

    this.grid = [];
    for (let i = 0; i < this.sideLength; i++) {
      this.grid.push([]);
    }

    let position = 1;
    let leftToRight = true;
    for (let i = 0; i < this.sideLength; i++) {
      if (leftToRight) {
        for (let j = 0; j < this.sideLength; j++) {
          this.grid[i][j] = new Cell(position, null);
          position++;
        }
      } else {
        for (let j = this.sideLength - 1; j >= 0; j--) {
          this.grid[i][j] = new Cell(position, null);
          position++;
        }
      }
      leftToRight = !leftToRight;
    }
  }

  public getSize(): number {
    return this.size;
  }

  private getRow(position: number): number {
    const row = (position - 1) / this.sideLength;
    return this.sideLength - 1 - row;
  }

  private getCol(position: number): number {
    const row = this.getRow(position);
    const col = (position - 1) % this.sideLength;
    return row % 2 === 0 ? this.sideLength - 1 - col : col;
  }

  private getCell(position: number): Cell {
    const row = this.getRow(position);
    const col = this.getCol(position);
    return this.grid[row][col];
  }

  public addObstacle(obstacle: Obstacle): boolean {
    const srcCell = this.getCell(obstacle.getSrc());
    const destCell = this.getCell(obstacle.getDest());

    if (srcCell.hasObstacle() || destCell.hasObstacle()) {
      return false;
    }

    srcCell.setObstacle(obstacle);
    return true;
  }

  public getNewPosition(player: Player, offset: number): number {
    const currentPosition = player.getPosition();
    let newPosition = currentPosition + offset;

    if (newPosition > this.size) {
      console.log(
        "Invalid move, position should be less than or equal to " + this.size,
      );
      return currentPosition;
    }

    const cell = this.getCell(newPosition);
    const finalPosition = cell.getFinalPosition();

    if (finalPosition < newPosition) {
      console.log(
        `Oops! Snake has bitten you ${player.getName()}, you move to ${finalPosition}`,
      );
    } else if (finalPosition > newPosition) {
      console.log(
        `Yay! You got a ladder ${player.getName()}, you move to ${finalPosition}`,
      );
    } else {
      console.log(
        `Player ${player.getName()} moved from ${currentPosition} to ${finalPosition}`,
      );
    }

    return finalPosition;
  }
}
