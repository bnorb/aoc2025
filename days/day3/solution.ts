import { readFileSync } from "fs";

class Bank {
  private batteries: number[];

  public constructor(line: string) {
    this.batteries = line.split("").map((battery) => parseInt(battery, 10));
  }

  public calcMaxJoltage(): number {
    const [maxFirstDigit, maxFirstDigitIndex] = this.batteries
      .slice(0, this.batteries.length - 1)
      .reduce(
        ([max, maxIndex], current, index) =>
          current > max ? [current, index] : [max, maxIndex],
        [0, -1]
      );

    return this.batteries
      .slice(maxFirstDigitIndex + 1)
      .map((secondDigit) => maxFirstDigit * 10 + secondDigit)
      .reduce((max, num) => (num > max ? num : max), 0);
  }
}

const parseInput = (): Bank[] =>
  readFileSync(`${__dirname}/input.txt`, "utf-8")
    .split("\n")
    .filter((line) => !!line)
    .map((line) => new Bank(line.trim()));

const banks = parseInput();

console.log(
  "Part1:",
  banks
    .map((bank) => bank.calcMaxJoltage())
    .reduce((sum, partialSum) => sum + partialSum, 0)
);
