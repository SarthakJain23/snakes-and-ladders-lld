export class Dice {
  private numberOfDice: number;

  constructor(numberOfDice: number) {
    this.numberOfDice = numberOfDice;
  }

  roll(): number {
    let sum = 0;
    for (let i = 0; i < this.numberOfDice; i++) {
      sum += Math.floor(Math.random() * 6) + 1;
    }
    return sum;
  }
}
