import { Injectable, Inject } from '@nestjs/common';
import type { ConsultantRepository } from '../../domain/repositories/consultant.repository';

@Injectable()
export class DeleteConsultantUseCase {
  constructor(
    @Inject('ConsultantRepository')
    private readonly consultantRepository: ConsultantRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const consultant = await this.consultantRepository.findById(id);

    if (!consultant) {
      throw new Error('Consultant not found');
    }

    await this.consultantRepository.delete(id);
  }
}
