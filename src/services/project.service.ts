import { GeneralError } from "../errors/general.error.js";
import { CreateProjectDto } from "../dto/create-project.dto.js";
import { ProjectRepository } from "../repositories/project/project.repository.js";
import { UserRequest } from "../types/userRequest.type.js";

export class ProjectService {
  private projectRepository: ProjectRepository;
  constructor(projectRepository: ProjectRepository) {
    this.projectRepository = projectRepository;
  }
  async create(body: CreateProjectDto) {
    const project = await this.projectRepository.create(body);
    if (!project) {
      throw new GeneralError("Não foi possível salvar o projeto");
    }

    return {
      message: "Cadastro realizado com sucesso",
      user: project.toJson(),
    };
  }

  async list(projectPermissions: number[]) {
    const projects = await this.projectRepository.list(projectPermissions);

    return projects.map((item) => item.toJson());
  }

  async findById(id: number) {
    const project = await this.projectRepository.findById(id);
    if (!project) {
      throw new GeneralError("O projeto não existe ou foi deletado");
    }
    return project.toJson();
  }

  async select(projectPermissions: number[]) {
    const projects = await this.projectRepository.select(projectPermissions);

    return projects.map((item) => item.toSelectJson());
  }

  async update(id: number, body: CreateProjectDto) {
    const project = await this.projectRepository.findById(id);

    if (!project) {
      throw new GeneralError("O projeto não existe ou foi deletado");
    }

    const projectUpdated = await this.projectRepository.update(id, body);
    return { message: "Projeto atualizado!", project: projectUpdated.toJson() };
  }

  async delete(id: number, user: UserRequest) {
    const project = await this.projectRepository.findById(id);

    if (!project) {
      throw new GeneralError("O projeto não existe ou foi deletado");
    }

    await this.projectRepository.delete(id, user.id);
    return { message: "Projeto deletado" };
  }
}
