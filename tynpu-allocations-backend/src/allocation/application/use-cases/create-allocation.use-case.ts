import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common'
import type { AllocationRepository } from '../../domain/allocation.repository'
import { ScheduleValidationService } from '../../domain/schedule-validation.service'
import { TimeRange } from '../../domain/time-range.vo'
import { Allocation } from '../../domain/allocation.entity'
import { CreateAllocationDto } from '../dto/create-allocation.dto'
import { ScheduleConflictError } from '../../domain/errors/schedule-conflict.error'

@Injectable()
export class CreateAllocationUseCase {
  constructor(
    @Inject('AllocationRepository')
    private readonly allocationRepo: AllocationRepository,
    private readonly scheduleValidation: ScheduleValidationService
  ) {}

  async execute(dto: CreateAllocationDto) {
    try {
      const range = TimeRange.create(
        new Date(dto.startTime),
        new Date(dto.endTime)
      )

      await this.scheduleValidation.validateNoOverlap(
        dto.consultantId,
        range
      )

      const allocation = Allocation.create({
        consultantId: dto.consultantId,
        projectId: dto.projectId,
        timeRange: range
      })

      return this.allocationRepo.save(allocation)

    } catch (err) {
      console.error('Error en CreateAllocationUseCase:', err)
      
      if (err instanceof ScheduleConflictError) {
        throw new HttpException(
          { 
            message: 'El consultor ya tiene otra asignación en este horario',
            conflicts: err.conflicts.map(conflict => ({
              id: conflict.id,
              projectId: conflict.projectId,
              timeRange: {
                start: conflict.timeRange.start,
                end: conflict.timeRange.end
              }
            }))
          },
          HttpStatus.CONFLICT
        )
      }

      if (err instanceof HttpException) {
        throw err
      }

      throw new HttpException(
        { message: 'Error interno al crear la asignación' },
        HttpStatus.INTERNAL_SERVER_ERROR
      )
    }
  }
}
