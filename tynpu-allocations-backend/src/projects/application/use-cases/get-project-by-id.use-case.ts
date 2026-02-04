import { Injectable, Inject } from '@nestjs/common';
import type { ProjectRepository } from '../../domain/project.repository';
import { Project } from '../../domain/project.entity';

@Injectable()
export class GetProjectByIdUseCase {
  constructor(
    @Inject('ProjectRepository')
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(id: string): Promise<Project> {
    const project = await this.projectRepository.findById(id);

    if (!project) {
      throw new Error('Project not found');
    }

    return project;
  }
}
