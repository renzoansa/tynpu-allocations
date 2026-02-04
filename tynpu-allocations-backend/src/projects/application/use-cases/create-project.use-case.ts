import { Injectable, Inject } from '@nestjs/common';
import type { ProjectRepository } from '../../domain/project.repository';
import { Project } from '../../domain/project.entity';
import { ProjectPeriod } from '../../domain/project-period.vo';
import { CreateProjectDto } from '../dto/create-project.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class CreateProjectUseCase {
  constructor(
    @Inject('ProjectRepository')
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(dto: CreateProjectDto): Promise<Project> {
    const period = ProjectPeriod.create(
      new Date(dto.startDate),
      new Date(dto.endDate),
    );

    const project = Project.create({
      id: randomUUID(),
      name: dto.name,
      period,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return this.projectRepository.save(project);
  }
}
