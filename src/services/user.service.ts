import CryptoJS from "crypto-js";
import { SignupDto } from "../dto/signup.dto.js";
import { User } from "../entities/user.entity.js";
import { UserRepository } from "../repositories/user/user.repository.js";
import { GeneralError } from "../errors/general.error.js";
import { LoginDto } from "../dto/login.dto.js";
import { createToken } from "../util/jwt.js";
import { PaginatedListDto } from "../dto/paginated-list.dto.js";
import { UpdateUserDto } from "../dto/update-user.dto.js";
import { UserRequest } from "../types/userRequest.type.js";

const ENCRYPT_KEY = process.env.AUTH_ENCRYPT_KEY;

export class UserService {
  private userRepository: UserRepository;
  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }
  async signup(body: SignupDto, user: UserRequest) {
    const exists = await this.userRepository.getByEmail(body.email);
    if (exists) {
      throw new GeneralError("O email já está cadastrado");
    }
    body.password = await this.hashPassword(body.password);
    const userCreated = await this.userRepository.create(body, user.id);
    if (!userCreated) {
      throw new GeneralError("Não foi possível salvar o usuário");
    }

    return {
      message: "Cadastro realizado com sucesso",
      access_token: createToken(userCreated.id),
      user: userCreated.toJson(),
    };
  }

  async login(body: LoginDto) {
    const user = await this.userRepository.getByEmail(body.email);

    if (!user) {
      throw new GeneralError("Email ou senha inválidos");
    }

    const password = await this.hashPassword(body.password);

    if (password !== user.password) {
      throw new GeneralError("Email ou senha inválidos");
    }

    return {
      message: "Bem vindo!",
      access_token: createToken(user.id),
      user: user.toJson(),
    };
  }

  async getUserInfo(userId: number): Promise<User | null> {
    return this.userRepository.getUserInfo(userId);
  }

  async list(query: PaginatedListDto) {
    const users = await this.userRepository.list(query);
    return users;
  }

  async findById(userId: number) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new GeneralError("O usuário não existe ou foi deletado");
    }
    return user;
  }

  async update(id: number, body: UpdateUserDto, user: UserRequest) {
    const userReceived = await this.userRepository.getByEmail(body.email);
    if (!!userReceived && userReceived.id !== id) {
      throw new GeneralError("O email já está cadastrado");
    }
    const userUpdated = await this.userRepository.update(id, body, user.id);
    return { message: "Usuário atualizado!", userUpdated: userUpdated };
  }

  async updatePassword(id: number, password: string) {
    const newPassword = await this.hashPassword(password);
    const userUpdated = await this.userRepository.updatePassword(
      id,
      newPassword
    );
    return { message: "Senha do usuário atualizada!", user: userUpdated };
  }

  async delete(userId: number, user: UserRequest) {
    const userToDelete = await this.userRepository.findById(userId);

    if (!userToDelete) {
      throw new GeneralError("O usuário não existe ou foi deletado");
    }

    await this.userRepository.delete(userId, user.id);
    return { message: "Usuário deletado" };
  }

  async selectRole() {
    const roles = await this.userRepository.selectRole();
    return roles;
  }

  async hashPassword(password) {
    const keyutf = CryptoJS.enc.Utf8.parse(ENCRYPT_KEY);
    const iv = CryptoJS.enc.Base64.parse(ENCRYPT_KEY);
    let hash = CryptoJS.AES.encrypt(password, keyutf, { iv }).toString();
    return hash;
  }
}
