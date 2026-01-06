import { Request, Response } from "express";
import { LoginDto } from "../dto/login.dto.js";
import { SignupDto } from "../dto/signup.dto.js";
import { GeneralError } from "../errors/general.error.js";
import { UserService } from "../services/user.service.js";
import { PaginatedListDto } from "../dto/paginated-list.dto.js";
import { UpdateUserDto } from "../dto/update-user.dto.js";

export class UserController {
  private userService: UserService;
  constructor(userService: UserService) {
    this.userService = userService;
  }

  async signup(req: Request<{}, {}, SignupDto>, res: Response) {
    try {
      const response = await this.userService.signup(req.body, req.user);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar usuário"] });
    }
  }

  async login(req: Request<{}, {}, LoginDto>, res: Response) {
    try {
      const response = await this.userService.login(req.body);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao fazer login"] });
    }
  }

  async list(req: Request<{}, {}, {}, PaginatedListDto>, res: Response) {
    try {
      const query = req.query;
      const response = await this.userService.list(query);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar usuários"] });
    }
  }

  async findById(req: Request, res: Response) {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new GeneralError("O usuário não existe ou foi deletado");
      }
      const response = await this.userService.findById(Number(userId));
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao buscar o usuário"] });
    }
  }

  async update(
    req: Request<{ userId: number }, {}, UpdateUserDto>,
    res: Response
  ) {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new GeneralError("O usuário não existe ou foi deletado");
      }
      const response = await this.userService.update(Number(userId), req.body, req.user);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao atualizar o usuário"] });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new GeneralError("O usuário não existe ou foi deletado");
      }
      const response = await this.userService.delete(Number(userId), req.user);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao excluir o usuário"] });
    }
  }

  async updatePassword(
    req: Request<{ userId: number }, {}, { password: string }>,
    res: Response
  ) {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new GeneralError("O usuário não existe ou foi deletado");
      }

      const { password } = req.body;
      const response = await this.userService.updatePassword(
        Number(userId),
        password
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res
        .status(500)
        .json({ message: ["Erro ao atualizar a senha do usuário"] });
    }
  }

  async selectRole(req: Request, res: Response) {
    try {
      const response = await this.userService.selectRole();
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar funções"] });
    }
  }
}
