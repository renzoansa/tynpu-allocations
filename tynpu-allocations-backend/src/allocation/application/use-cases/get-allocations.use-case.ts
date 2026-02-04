import { Injectable, Inject } from '@nestjs/common'
import type { AllocationRepository } from '../../domain/allocation.repository'

@Injectable()
export class GetAllocationsUseCase {
  constructor(
    @Inject('AllocationRepository')
    private readonly allocationRepo: AllocationRepository
  ) {}

  execute(params: { page: number; limit: number }) {
    return this.allocationRepo.findAll(params)
  }
}
