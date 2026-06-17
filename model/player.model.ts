export class Player {
  private name: string;
  private position: number;

  constructor(name: string, position: number) {
    this.name = name;
    this.position = position;
  }

  getName(): string {
    return this.name;
  }

  getPosition(): number {
    return this.position;
  }

  setPosition(position: number): void {
    this.position = position;
  }
}
