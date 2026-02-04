import {
  Controller,
  Post,
  Get,
  Body,
  Query
} from '@nestjs/common'
import { CreateAllocationUseCase } from '../../application/use-cases/create-allocation.use-case'
import { GetAllocationsUseCase } from '../../application/use-cases/get-allocations.use-case'
import { CreateAllocationDto } from '../../application/dto/create-allocation.dto'

@Controller('allocations')
export class AllocationController {
  constructor(
    private readonly createAllocation: CreateAllocationUseCase,
    private readonly getAllocations: GetAllocationsUseCase
  ) {}

  @Post()
  create(@Body() dto: CreateAllocationDto) {
    return this.createAllocation.execute(dto)
  }

  @Get()
  findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10
  ) {
    return this.getAllocations.execute({
      page: Number(page),
      limit: Number(limit)
    })
  }
}
