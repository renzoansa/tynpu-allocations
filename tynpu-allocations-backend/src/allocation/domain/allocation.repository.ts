import { Allocation } from './allocation.entity'
import { TimeRange } from './time-range.vo'

export interface AllocationRepository {
  findByConsultant(consultantId: string): Promise<Allocation[]>
  findAll(params: { page: number; limit: number }): Promise<{
    data: Allocation[]
    total: number
  }>
  save(allocation: Allocation): Promise<Allocation>
}
