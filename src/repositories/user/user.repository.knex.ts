import { Knex } from "knex";
import { UserRepository } from "./user.repository.js";
import { User } from "../../entities/user.entity.js";
import { SignupDto } from "../../dto/signup.dto.js";
import { PaginatedListDto } from "../../dto/paginated-list.dto.js";
import { PaginatedResponseDto } from "../../dto/paginated-response.dto.js";
import { UserListReponseDto } from "../../dto/user-list-response.dto.js";
import { UpdateUserDto } from "../../dto/update-user.dto.js";
import { GeneralError } from "../../errors/general.error.js";
import { SelectOptionDto } from "../../dto/select-option.dto.js";
import { Role } from "../../entities/role.entity.js";
import { ProjectUser } from "../../entities/projectUser.entity.js";

export class UserRepositoryKnex implements UserRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async list(
    query?: PaginatedListDto
  ): Promise<PaginatedResponseDto<UserListReponseDto>> {
    try {
      const { page = 1, perPage = 10, searchTerm } = query || {};
      const offset = (page - 1) * perPage;

      let baseQuery = this.connection("usuarios")
        .join("funcoes", "funcoes.id", "=", "usuarios.id_funcao")
        .whereNull("usuarios.deletado_em");

      if (searchTerm) {
        baseQuery = baseQuery
          .whereRaw("usuarios.nome LIKE ?", [`%${searchTerm}%`])
          .orWhereRaw("usuarios.email LIKE ?", [`%${searchTerm}%`])
          .orWhereRaw("funcoes.nome LIKE ?", [`%${searchTerm}%`]);
      }

      // Query to get total count
      const totalItemsResult = await baseQuery
        .clone()
        .count({ count: "*" })
        .first();
      const totalItems = totalItemsResult?.count || 0;

      // Calculate last page
      const lastPage = Math.ceil(totalItems / perPage);
      // Query to get paginated results
      const result = await baseQuery
        .select(User.toSelectQuery())
        .orderBy("usuarios.nome")
        .limit(perPage)
        .offset(offset);

      const items = result.map((item) => new User(item).toJson());

      return {
        items,
        totalItems,
        lastPage,
      };
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async findById(userId: number): Promise<UserListReponseDto> {
    try {
      const result = await this.connection("usuarios")
        .join("funcoes", "funcoes.id", "=", "usuarios.id_funcao")
        .select(User.toSelectQuery())
        .where({ "usuarios.id": userId })
        .whereNull("deletado_em")
        .first();

      const user = new User(result).toJson();
      user.projectIds = (await this.findUserProjects(userId)) || [];

      return user;
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async findUserProjects(userId: number): Promise<number[]> {
    try {
      const result = await this.connection("projetos_usuario")
        .select(ProjectUser.toSelectQuery())
        .where({ "projetos_usuario.id_usuario": userId })
        .whereNull("deletado_em");

      return result.map((item) => item.projectId);
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async create(data: SignupDto, createdBy: number): Promise<User> {
    const trx = await this.connection.transaction();

    try {
      const user = new User(data);
      const result = await trx("usuarios").insert(user.toInsertQuery());

      if (data.projectIds?.length) {
        await this.createProjectPermissions(
          result[0],
          data.projectIds,
          trx,
          createdBy
        );
      }

      user.id = result[0];
      await trx.commit();
      return user;
    } catch (error) {
      await trx.rollback();
      console.log(error);

      throw error;
    }
  }

  async update(
    userId: number,
    data: UpdateUserDto,
    updatedByUserId: number
  ): Promise<UserListReponseDto> {
    const trx = await this.connection.transaction();
    try {
      const userToUpdate = await this.findById(userId);

      if (!userToUpdate) {
        throw new GeneralError("O usuário não existe ou foi deletado");
      }

      const user = new User({ ...userToUpdate, ...data });

      await trx("usuarios")
        .update(user.toUpdateQuery(updatedByUserId))
        .where({ id: userId });

      const currentPermissions = (await this.findUserProjects(userId)) || [];
      const receivedProjectPermissions = data.projectIds ?? [];

      const deletedPermissions = currentPermissions.filter(
        (item) => receivedProjectPermissions.indexOf(item) === -1
      );

      const newPermissions = receivedProjectPermissions.filter(
        (item) => currentPermissions.indexOf(item) === -1
      );

      if (deletedPermissions.length) {
        await this.bulkDeleteProjectPermissions(
          userId,
          deletedPermissions,
          trx,
          updatedByUserId
        );
      }

      if (newPermissions.length) {
        await this.createProjectPermissions(
          userId,
          newPermissions,
          trx,
          updatedByUserId
        );
      }

      user.projectIds = receivedProjectPermissions;
      await trx.commit();
      return user.toJson();
    } catch (error) {
      await trx.rollback();
      console.log(error);

      throw error;
    }
  }

  async getUserInfo(userId: number): Promise<User | null> {
    try {
      return await this.connection("usuarios").where({ id: userId }).first();
    } catch (error) {
      return null;
    }
  }

  async getByEmail(email: string): Promise<User | null> {
    try {
      const result = await this.connection("usuarios")
        .join("funcoes", "funcoes.id", "=", "usuarios.id_funcao")
        .select(User.toSelectQuery())
        .where({ "usuarios.email": email })
        .first();
      return new User(result);
    } catch (error) {
      return null;
    }
  }

  async delete(userIdToDelete: number, userId: number): Promise<void> {
    try {
      const time = new Date();
      await this.connection("usuarios")
        .where({
          id: userIdToDelete,
        })
        .update({
          deletado_em: time,
          deletado_por: userId,
        });
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async createProjectPermissions(
    userId: number,
    projectIds: number[],
    trx: Knex.Transaction,
    createdBy: number
  ): Promise<void> {
    console.log({ createdBy });

    try {
      for (let i = 0; i < projectIds.length; i++) {
        const element = projectIds[i];
        const projectUser = new ProjectUser({ projectId: element, userId });
        await trx("projetos_usuario").insert(
          projectUser.toInsertQuery(createdBy)
        );
      }
    } catch (error) {
      throw error;
    }
  }

  async bulkDeleteProjectPermissions(
    userId: number,
    projectIds: number[],
    trx: Knex.Transaction,
    deletedByUserId: number
  ): Promise<void> {
    try {
      await trx("projetos_usuario")
        .whereIn("id_projeto", projectIds)
        .where("id_usuario", userId)
        .update({
          deletado_em: new Date(),
          deletado_por: deletedByUserId,
        });
    } catch (error) {
      throw error;
    }
  }

  async updatePassword(
    userId: number,
    newPassword: string
  ): Promise<UserListReponseDto> {
    try {
      const userToUpdate = await this.findById(userId);

      if (!userToUpdate) {
        throw new GeneralError("O usuário não existe ou foi deletado");
      }

      const user = new User({ ...userToUpdate, password: newPassword });

      await this.connection("usuarios")
        .update({
          senha: newPassword,
        })
        .where({ id: userId });

      return user.toJson();
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async selectRole(): Promise<SelectOptionDto[]> {
    try {
      const results = await this.connection("funcoes")
        .select({
          id: "id",
          name: "nome",
        })
        .orderBy("nome");

      return results.map((item) => new Role(item).toSelectJson());
    } catch (error) {
      console.log(error);

      return null;
    }
  }
}
