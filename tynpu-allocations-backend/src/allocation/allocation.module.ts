import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AllocationController } from './infrastructure/http/allocation.controller'
import { AllocationOrmEntity } from './infrastructure/persistence/allocation.orm-entity'
import { TypeOrmAllocationRepository } from './infrastructure/persistence/typeorm-allocation.repository'
import { CreateAllocationUseCase } from './application/use-cases/create-allocation.use-case'
import { GetAllocationsUseCase } from './application/use-cases/get-allocations.use-case'
import { ScheduleValidationService } from './domain/schedule-validation.service'

@Module({
  imports: [TypeOrmModule.forFeature([AllocationOrmEntity])],
  controllers: [AllocationController],
  providers: [
    TypeOrmAllocationRepository,
    { provide: 'AllocationRepository', useExisting: TypeOrmAllocationRepository },

    ScheduleValidationService,
    CreateAllocationUseCase,
    GetAllocationsUseCase
  ]
})
export class AllocationModule {}
