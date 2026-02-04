import { Injectable, Inject } from '@nestjs/common'
import type { AllocationRepository } from './allocation.repository'
import { TimeRange } from './time-range.vo'
import { ScheduleConflictError } from './errors/schedule-conflict.error'

@Injectable()
export class ScheduleValidationService {
  constructor(
    @Inject('AllocationRepository')
    private readonly allocationRepo: AllocationRepository
  ) {}

  async validateNoOverlap(
    consultantId: string,
    range: TimeRange
  ): Promise<void> {
    const allocations =
      await this.allocationRepo.findByConsultant(consultantId)

    const conflicts = allocations.filter(a =>
      a.timeRange.overlaps(range)
    )

    if (conflicts.length > 0) {
      throw new ScheduleConflictError(conflicts)
    }
  }
}
