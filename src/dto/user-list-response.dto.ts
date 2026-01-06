export class UserListReponseDto {
  id: number;
  name: string;
  email: string;
  roleId: number;
  roleName: string;
  createdAt: string;
  projectIds?: number[];
}
