import { Module } from '@nestjs/common';
import { ConsultantOrmEntity } from './infrastructure/persistence/consultant.orm-entity';
import { ConsultantController } from './infrastructure/http/consultant.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmConsultantRepository } from './infrastructure/persistence/typeorm-consultant.repository';
import { CreateConsultantUseCase } from './application/use-cases/create-consultant.usecase';
import { GetConsultantsUseCase } from './application/use-cases/get-consultants.usecase';
import { GetConsultantByIdUseCase } from './application/use-cases/get-consultant-by-id.usecase';
import { UpdateConsultantUseCase } from './application/use-cases/update-consultant.usecase';
import { DeleteConsultantUseCase } from './application/use-cases/delete-consultant.usecase';

@Module({
  imports: [TypeOrmModule.forFeature([ConsultantOrmEntity])],
  controllers: [ConsultantController],
  providers: [
    {
      provide: 'ConsultantRepository',
      useClass: TypeOrmConsultantRepository,
    },
    CreateConsultantUseCase,
    GetConsultantsUseCase,
    GetConsultantByIdUseCase,
    UpdateConsultantUseCase,
    DeleteConsultantUseCase,
  ],
})
export class ConsultantModule {}
