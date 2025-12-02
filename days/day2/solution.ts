import { readFileSync } from "fs";

/**
 * I'm assuming that the ranges are "small", i.e. no more than 1 digit difference between min and max
 */
class Range {
  public min: number;
  public max: number;
  private minDigits: number;
  private maxDigits: number;
  private allValid = false;

  public constructor(str: string) {
    const [min, max] = str.split("-");
    this.minDigits = min!.length;
    this.maxDigits = max!.length;
    this.min = parseInt(min!, 10);
    this.max = parseInt(max!, 10);

    this.clamp();
  }

  public getInvalidSum(): number {
    if (this.allValid) {
      return 0;
    }

    let invalidSum = 0;

    // minDigits == maxDigits because of clamping
    const halfDigitDivider = Math.pow(10, this.minDigits / 2);

    const minFirstHalf = Math.floor(this.min / halfDigitDivider);
    const minSecondHalf = this.min % halfDigitDivider;
    const maxFirstHalf = Math.floor(this.max / halfDigitDivider);
    const maxSecondHalf = this.max % halfDigitDivider;

    if (minFirstHalf === maxFirstHalf) {
      // there can be only 1 or 0
      if (minSecondHalf <= minFirstHalf && maxSecondHalf >= maxFirstHalf) {
        return minFirstHalf * halfDigitDivider + minFirstHalf;
      }

      return 0;
    }

    if (minSecondHalf <= minFirstHalf) {
      invalidSum += minFirstHalf * halfDigitDivider + minFirstHalf;
    }

    if (maxSecondHalf >= maxFirstHalf) {
      invalidSum += maxFirstHalf * halfDigitDivider + maxFirstHalf;
    }

    const firstHalfDiff = maxFirstHalf - minFirstHalf;
    for (let fHalf = minFirstHalf + 1; fHalf < maxFirstHalf; fHalf++) {
      invalidSum += fHalf * halfDigitDivider + fHalf;
    }

    return invalidSum;
  }

  private clamp() {
    const minOdd = this.minDigits % 2 === 1;
    const digitDiff = this.maxDigits - this.minDigits;

    if (digitDiff > 1) {
      throw new Error("wrong digit diff assumption");
    }

    if (digitDiff === 0) {
      if (minOdd) {
        // both odd, there won't be half repetition
        this.allValid = true;
      }

      // both even, no need to clamp
      return;
    }

    if (minOdd) {
      this.min = Math.pow(10, this.minDigits);
      this.minDigits++;
      return;
    }

    this.max = Math.pow(10, this.minDigits) - 1;
    this.maxDigits--;
  }
}

const parseInput = (): Range[] =>
  readFileSync(`${__dirname}/input.txt`, "utf-8")
    .split(",")
    .map((rangeStr) => new Range(rangeStr.trim()));

const ranges = parseInput();

console.log(
  "Part1:",
  ranges
    .map((range) => range.getInvalidSum())
    .reduce((sum, partialSum) => sum + partialSum, 0)
);
