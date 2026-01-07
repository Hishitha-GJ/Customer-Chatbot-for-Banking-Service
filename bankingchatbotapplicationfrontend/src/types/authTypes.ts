export interface LoginRequest {
  Email: string;
  Password: string;
}

export interface LoginResponse {
  UserId: number;
  Name: string;
  Email: string;
  CustomerNo: string;
  Role: string;
  Token: string;
}

export interface User {
  UserId: number;
  Name: string;
  Email: string;
  CustomerNo: string;
  Role: string;
  IsActive?: boolean;
}

export interface UserDto {
  Id: number;
  Name: string;
  Email: string;
  CustomerNo: string;
  Role: string;
  IsActive: boolean;
  CreatedAt: string;
}