export class TimeRange {
  private constructor(
    public readonly start: Date,
    public readonly end: Date
  ) {
    if (start >= end) {
      throw new Error('Invalid time range')
    }
  }

  static create(start: Date, end: Date): TimeRange {
    return new TimeRange(start, end)
  }

  overlaps(other: TimeRange): boolean {
    return this.start < other.end && other.start < this.end
  }
}
