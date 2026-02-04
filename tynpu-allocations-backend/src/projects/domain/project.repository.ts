import { Project } from './project.entity';

export interface ProjectRepository {
  findById(id: string): Promise<Project | null>;
  findAll(params: { page: number; limit: number }): Promise<{
    data: Project[];
    total: number;
  }>;
  save(project: Project): Promise<Project>;
  update(id: string, project: Partial<Project>): Promise<Project>;
  delete(id: string): Promise<void>;
}
