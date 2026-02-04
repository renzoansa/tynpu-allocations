import { TimeRange } from './time-range.vo'
import { randomUUID } from 'crypto'

export class Allocation {
  private constructor(
    public readonly id: string,
    public readonly consultantId: string,
    public readonly projectId: string,
    public readonly timeRange: TimeRange,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  static create(props: {
    consultantId: string
    projectId: string
    timeRange: TimeRange
  }): Allocation {
    const now = new Date()
    return new Allocation(
      randomUUID(),
      props.consultantId,
      props.projectId,
      props.timeRange,
      now,
      now
    )
  }

  // ✅ Para reconstruir desde DB
  static reconstitute(props: {
    id: string
    consultantId: string
    projectId: string
    timeRange: TimeRange
    createdAt: Date
    updatedAt: Date
  }): Allocation {
    return new Allocation(
      props.id,
      props.consultantId,
      props.projectId,
      props.timeRange,
      props.createdAt,
      props.updatedAt
    )
  }
}
