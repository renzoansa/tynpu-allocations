import { Allocation } from '../../domain/allocation.entity'
import { TimeRange } from '../../domain/time-range.vo'
import { AllocationOrmEntity } from './allocation.orm-entity'

export class AllocationMapper {
  static toDomain(entity: AllocationOrmEntity): Allocation {
    return Allocation.reconstitute({
      id: entity.id,
      consultantId: entity.consultantId,
      projectId: entity.projectId,
      timeRange: TimeRange.create(entity.startTime, entity.endTime),
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    })
  }

  static toOrm(domain: Allocation): AllocationOrmEntity {
    const orm = new AllocationOrmEntity()
    orm.id = domain.id
    orm.consultantId = domain.consultantId
    orm.projectId = domain.projectId
    orm.startTime = domain.timeRange.start
    orm.endTime = domain.timeRange.end
    orm.createdAt = domain.createdAt
    orm.updatedAt = domain.updatedAt
    return orm
  }
}
