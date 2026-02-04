import { Injectable, Inject } from '@nestjs/common';
import type { ProjectRepository } from '../../domain/project.repository';

@Injectable()
export class GetProjectsUseCase {
  constructor(
    @Inject('ProjectRepository')
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(params: { page: number; limit: number }) {
    return this.projectRepository.findAll(params);
  }
}
