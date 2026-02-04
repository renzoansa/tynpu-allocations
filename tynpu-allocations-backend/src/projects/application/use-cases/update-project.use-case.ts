import { Injectable, Inject } from '@nestjs/common';
import type { ProjectRepository } from '../../domain/project.repository';
import { ProjectPeriod } from '../../domain/project-period.vo';
import { UpdateProjectDto } from '../dto/update-project.dto';

@Injectable()
export class UpdateProjectUseCase {
  constructor(
    @Inject('ProjectRepository')
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(id: string, dto: UpdateProjectDto) {
    const existing = await this.projectRepository.findById(id);

    if (!existing) {
      throw new Error('Project not found');
    }

    let period = existing.period;

    if (dto.startDate || dto.endDate) {
      const start = dto.startDate
        ? new Date(dto.startDate)
        : existing.period.startDate;

      const end = dto.endDate ? new Date(dto.endDate) : existing.period.endDate;

      period = ProjectPeriod.create(start, end);
    }

    return this.projectRepository.update(id, {
      name: dto.name ?? existing.name,
      period,
      updatedAt: new Date(),
    });
  }
}
