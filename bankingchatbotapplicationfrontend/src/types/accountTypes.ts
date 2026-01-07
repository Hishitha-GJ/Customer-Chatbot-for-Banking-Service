import { AccountType } from './enums';

export interface Account {
  Id: number;
  AccountNumber: string;
  AccountType: AccountType;
  Balance: number;
  IsActive: boolean;
  CreatedAt: string;
}