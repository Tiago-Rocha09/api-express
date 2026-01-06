import { Request, Response } from "express";
import { ProjectService } from "../services/project.service.js";
import { CreateProjectDto } from "../dto/create-project.dto.js";
import { GeneralError } from "../errors/general.error.js";

export class ProjectController {
  private projectService: ProjectService;
  constructor(projectService: ProjectService) {
    this.projectService = projectService;
  }

  async create(req: Request<{}, {}, CreateProjectDto>, res: Response) {
    try {
      const response = await this.projectService.create(req.body);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar projeto"] });
    }
  }

  async list(req: Request, res: Response) {
    try {
      const response = await this.projectService.list(req.projectPermissions || []);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar projetos"] });
    }
  }

  async findById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id) {
        throw new GeneralError("O projeto não existe ou foi deletado");
      }
      const response = await this.projectService.findById(Number(id));
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao buscar o projeto"] });
    }
  }

  async select(req: Request, res: Response) {
    try {
      const response = await this.projectService.select(req.projectPermissions || []);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar projetos"] });
    }
  }

  async update(
    req: Request<{ id: number }, {}, CreateProjectDto>,
    res: Response
  ) {
    try {
      const { id } = req.params;

      if (!id) {
        throw new GeneralError("O projeto não existe ou foi deletado");
      }
      const response = await this.projectService.update(Number(id), req.body);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao atualizar o projeto"] });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id) {
        throw new GeneralError("O projeto não existe ou foi deletado");
      }
      const response = await this.projectService.delete(Number(id), req.user);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao excluir o projeto"] });
    }
  }
}
