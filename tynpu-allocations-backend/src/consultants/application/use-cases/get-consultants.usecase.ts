import { Injectable, Inject } from '@nestjs/common';
import type { ConsultantRepository } from 'src/consultants/domain/repositories/consultant.repository';
import { PaginationDto } from '../dtos/pagination.dto';

@Injectable()
export class GetConsultantsUseCase {
  constructor(
    @Inject('ConsultantRepository')
    private readonly consultantRepository: ConsultantRepository,
  ) {}

  async execute(pagination: PaginationDto) {
    return this.consultantRepository.findAll({
      page: pagination.page,
      limit: pagination.limit,
    });
  }
}
