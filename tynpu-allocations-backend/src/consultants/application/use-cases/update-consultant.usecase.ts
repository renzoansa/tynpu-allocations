import { Injectable, Inject } from '@nestjs/common';
import type { ConsultantRepository } from 'src/consultants/domain/repositories/consultant.repository';
import { UpdateConsultantDto } from '../dtos/update-consultant.dto';
import { Email } from 'src/consultants/domain/value-objects/email.vo';

@Injectable()
export class UpdateConsultantUseCase {
  constructor(
    @Inject('ConsultantRepository')
    private readonly consultantRepository: ConsultantRepository,
  ) {}

  async execute(id: string, dto: UpdateConsultantDto) {
    const consultant = await this.consultantRepository.findById(id);

    if (!consultant) {
      throw new Error('Consultant not found');
    }

    const updatedData = {
      ...dto,
      email: dto.email ? Email.create(dto.email) : undefined,
      updatedAt: new Date(),
    };

    return this.consultantRepository.update(id, updatedData);
  }
}
