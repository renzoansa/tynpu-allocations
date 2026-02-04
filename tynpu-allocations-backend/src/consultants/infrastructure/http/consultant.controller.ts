import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { CreateConsultantDto } from 'src/consultants/application/dtos/create-consultant.dto';
import { PaginationDto } from 'src/consultants/application/dtos/pagination.dto';
import { UpdateConsultantDto } from 'src/consultants/application/dtos/update-consultant.dto';
import { CreateConsultantUseCase } from 'src/consultants/application/use-cases/create-consultant.usecase';
import { DeleteConsultantUseCase } from 'src/consultants/application/use-cases/delete-consultant.usecase';
import { GetConsultantByIdUseCase } from 'src/consultants/application/use-cases/get-consultant-by-id.usecase';
import { GetConsultantsUseCase } from 'src/consultants/application/use-cases/get-consultants.usecase';
import { UpdateConsultantUseCase } from 'src/consultants/application/use-cases/update-consultant.usecase';

@Controller('consultants')
export class ConsultantController {
  constructor(
    private readonly createConsultant: CreateConsultantUseCase,
    private readonly getConsultants: GetConsultantsUseCase,
    private readonly getConsultantById: GetConsultantByIdUseCase,
    private readonly updateConsultant: UpdateConsultantUseCase,
    private readonly deleteConsultant: DeleteConsultantUseCase,
  ) {}

  @Post()
  create(@Body() dto: CreateConsultantDto) {
    return this.createConsultant.execute(dto);
  }

  @Get()
  findAll(
    @Query(
      new ValidationPipe({
        transform: true,
        transformOptions: {
          enableImplicitConversion: true,
        },
      }),
    )
    pagination: PaginationDto,
  ) {
    return this.getConsultants.execute(pagination);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getConsultantById.execute(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateConsultantDto) {
    return this.updateConsultant.execute(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteConsultant.execute(id);
  }
}
