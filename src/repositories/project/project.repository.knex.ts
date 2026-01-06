import { Knex } from "knex";
import { ProjectRepository } from "./project.repository.js";
import { Project } from "../../entities/project.entity.js";
import { CreateProjectDto } from "../../dto/create-project.dto.js";

export class ProjectRepositoryKnex implements ProjectRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(data: CreateProjectDto): Promise<Project> {
    try {
      const result = await this.connection("projetos").insert({
        nome: data.name,
        descricao: data.description,
        local: data.place,
        ativo: data.active,
      });

      return new Project({ id: result[0], ...data });
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async list(projectPermissions: number[]): Promise<Project[]> {
    try {
      const result = await this.connection("projetos")
        .select({
          id: "id",
          name: "nome",
          description: "descricao",
          place: "local",
          active: "ativo",
          createdAt: "criado_em",
        })
        .whereNull("deletado_em")
        .whereIn("id", projectPermissions)
        .orderBy("nome");

      return result.map((item) => new Project(item));
    } catch (error) {
      console.log(error);

      return [];
    }
  }

  async findById(id: number): Promise<Project> {
    try {
      const result = await this.connection("projetos")
        .select({
          id: "id",
          name: "nome",
          description: "descricao",
          place: "local",
          active: "ativo",
          createdAt: "criado_em",
        })
        .where({ id: id })
        .whereNull("deletado_em")
        .first();

      return new Project(result);
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async select(projectPermissions: number[]): Promise<Project[]> {
    try {
      const result = await this.connection("projetos")
        .select({
          id: "id",
          name: "nome",
        })
        .where({ ativo: 1 })
        .whereIn("id", projectPermissions)
        .orderBy("nome");

      return result.map((item) => new Project(item));
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async update(id: number, data: CreateProjectDto): Promise<Project> {
    try {
      await this.connection("projetos")
        .where({
          id: id,
        })
        .update({
          nome: data.name,
          descricao: data.description ?? null,
          local: data.place ?? null,
          ativo: data.active,
        });

      return new Project({ id, ...data });
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async delete(id: number, userId: number): Promise<boolean> {
    try {
      const time = new Date();
      await this.connection("projetos")
        .where({
          id: id,
        })
        .update({
          deletado_em: time,
          deletado_por: userId,
        });

      return true;
    } catch (error) {
      console.log(error);

      return null;
    }
  }
}
