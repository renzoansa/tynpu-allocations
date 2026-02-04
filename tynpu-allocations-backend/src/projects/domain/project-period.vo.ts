export class ProjectPeriod {
  private constructor(
    readonly startDate: Date,
    readonly endDate: Date,
  ) {}

  static create(startDate: Date, endDate: Date): ProjectPeriod {
    if (startDate >= endDate) {
      throw new Error('Project startDate must be before endDate');
    }
    return new ProjectPeriod(startDate, endDate);
  }

  overlapsWith(other: ProjectPeriod): boolean {
    return this.startDate < other.endDate && this.endDate > other.startDate;
  }
}
