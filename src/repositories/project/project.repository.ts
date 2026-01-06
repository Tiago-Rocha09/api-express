import { CreateProjectDto } from "../../dto/create-project.dto.js";
import { Project } from "../../entities/project.entity.js";

export abstract class ProjectRepository {
  abstract create(data: CreateProjectDto): Promise<Project>;
  abstract update(id: number, data: CreateProjectDto): Promise<Project>;
  abstract list(projectPermissions: number[]): Promise<Project[]>;
  abstract findById(id: number): Promise<Project>;
  abstract select(projectPermissions: number[]): Promise<Project[]>;
  abstract delete(id: number, userId: number): Promise<boolean>;
}
