import { readFileSync } from "fs";

class Rotation {
  public readonly direction: "L" | "R";
  public readonly amount: number;

  public constructor(line: string) {
    const direction = line.substring(0, 1);
    if (direction !== "L" && direction !== "R") {
      throw new Error("invalid direction letter");
    }

    this.direction = direction;
    this.amount = parseInt(line.substring(1), 10);
  }
}

class Dial {
  private position = 50;
  private zPositions = 0;
  private zTransitions = 0;

  public get zeroPositions() {
    return this.zPositions;
  }

  public get zeroTransitions() {
    return this.zTransitions;
  }

  public turn(rotation: Rotation) {
    const ogPosition = this.position;
    const fullRevolutions = Math.floor(rotation.amount / 100);
    const lastAmount = rotation.amount % 100;

    this.zTransitions += fullRevolutions;

    if (rotation.direction === "R") {
      if (lastAmount > 100 - this.position) {
        this.zTransitions++;
      }

      this.position = (this.position + lastAmount) % 100;
    } else {
      this.position = (this.position - lastAmount) % 100;

      if (this.position < 0) {
        if (ogPosition !== 0) {
          this.zTransitions++;
        }
        this.position = 100 + this.position;
      }
    }

    if (this.position === 0) {
      this.zPositions++;
      this.zTransitions++;
    }
  }
}

const parseInput = (): Rotation[] =>
  readFileSync(`${__dirname}/input.txt`, "utf-8")
    .split("\n")
    .filter((line) => !!line)
    .map((line) => new Rotation(line));

const dial = new Dial();
const rotations = parseInput();

rotations.forEach((rotation) => dial.turn(rotation));

console.log("Part1:", dial.zeroPositions);
console.log("Part2:", dial.zeroTransitions);
