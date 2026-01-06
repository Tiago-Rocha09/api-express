export type UserParams = {
  id?: number;
  name: string;
  email: string;
  password?: string;
  roleId: number;
  roleName?: string;
  createdAt?: string;
  projectIds?: number[];
};
