import { Repository } from 'typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { AllocationRepository } from '../../domain/allocation.repository'
import { AllocationOrmEntity } from './allocation.orm-entity'
import { AllocationMapper } from './allocation.mapper'

export class TypeOrmAllocationRepository
  implements AllocationRepository {

  constructor(
    @InjectRepository(AllocationOrmEntity)
    private readonly repo: Repository<AllocationOrmEntity>
  ) {}

  async findByConsultant(consultantId: string) {
    const rows = await this.repo.find({ where: { consultantId } })
    return rows.map(AllocationMapper.toDomain)
  }

  async findAll({ page, limit }) {
    const [rows, total] = await this.repo.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' }
    })

    return {
      data: rows.map(AllocationMapper.toDomain),
      total
    }
  }

  async save(allocation) {
    const saved = await this.repo.save(
      AllocationMapper.toOrm(allocation)
    )
    return AllocationMapper.toDomain(saved)
  }
}
