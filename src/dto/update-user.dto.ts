export class UpdateUserDto {
  name: string;
  email: string;
  roleId: number;
  projectIds?: number[]
}
