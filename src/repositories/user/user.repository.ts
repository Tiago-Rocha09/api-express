import { PaginatedListDto } from "../../dto/paginated-list.dto.js";
import { SignupDto } from "../../dto/signup.dto.js";
import { User } from "../../entities/user.entity.js";
import { PaginatedResponseDto } from "../../dto/paginated-response.dto.js";
import { UserListReponseDto } from "../../dto/user-list-response.dto.js";
import { UpdateUserDto } from "../../dto/update-user.dto.js";
import { SelectOptionDto } from "../../dto/select-option.dto.js";

export abstract class UserRepository {
  abstract list(
    query?: PaginatedListDto
  ): Promise<PaginatedResponseDto<UserListReponseDto>>;
  abstract create(data: SignupDto, createdBy: number): Promise<User>;
  abstract update(
    userId: number,
    data: UpdateUserDto,
    updatedByUserId: number
  ): Promise<UserListReponseDto>;
  abstract getUserInfo(userId: number): Promise<User | null>;
  abstract getByEmail(email: string): Promise<User | null>;
  abstract findById(userId: number): Promise<UserListReponseDto>;
  abstract delete(userIdToDelete: number, userId: number): Promise<void>;
  abstract updatePassword(
    userId: number,
    newPassword: string
  ): Promise<UserListReponseDto>;
  abstract selectRole(): Promise<SelectOptionDto[]>;
  abstract findUserProjects(userId: number): Promise<number[]>;
}
