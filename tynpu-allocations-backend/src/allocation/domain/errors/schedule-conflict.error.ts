import { Allocation } from '../allocation.entity'

export class ScheduleConflictError extends Error {
  constructor(public readonly conflicts: Allocation[]) {
    super('Schedule conflict detected')
  }
}
