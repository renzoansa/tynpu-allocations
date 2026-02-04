import { Injectable, Inject } from '@nestjs/common';
import { Consultant } from 'src/consultants/domain/entities/consultant.entity';
import type { ConsultantRepository } from 'src/consultants/domain/repositories/consultant.repository';

@Injectable()
export class GetConsultantByIdUseCase {
  constructor(
    @Inject('ConsultantRepository')
    private readonly consultantRepository: ConsultantRepository,
  ) {}

  async execute(id: string): Promise<Consultant> {
    const consultant = await this.consultantRepository.findById(id);

    if (!consultant) {
      throw new Error('Consultant not found');
    }

    return consultant;
  }
}
