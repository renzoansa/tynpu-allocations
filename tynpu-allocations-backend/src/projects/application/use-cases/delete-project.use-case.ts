import { Injectable, Inject } from '@nestjs/common';
import type { ProjectRepository } from '../../domain/project.repository';

@Injectable()
export class DeleteProjectUseCase {
  constructor(
    @Inject('ProjectRepository')
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(id: string): Promise<void> {
    await this.projectRepository.delete(id);
  }
}
