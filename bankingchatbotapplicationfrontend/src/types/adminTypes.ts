import { AccountType, TransactionType, LoanStatus, CardType } from './enums';

export interface AdminAccountDto {
  Id: number;
  AccountNumber: string;
  AccountType: AccountType;
  Balance: number;
  IsActive: boolean;
  CreatedAt: string;
  UserName: string;
  UserEmail: string;
}

export interface AdminTransactionDto {
  Id: number;
  Amount: number;
  TxnType: TransactionType;
  Description?: string;
  TransactionDate: string;
  ReferenceId: string;
  AccountNumber: string;
  UserName: string;
}

export interface AdminLoanDto {
  Id: number;
  LoanType: string;
  Amount: number;
  InterestRate: number;
  Status: LoanStatus;
  AppliedDate: string;
  UserName: string;
  UserEmail: string;
}

export interface AdminCardDto {
  Id: number;
  CardNumber: string;
  CardType: CardType;
  IsActive: boolean;
  IsBlocked: boolean;
  ExpiryDate: string;
  AccountNumber: string;
  UserName: string;
}

export interface AdminChatLogDto {
  Id: number;
  UserId: number;
  UserName: string;
  Message: string;
  Reply: string;
  Intent: string;
  IsResolved: boolean;
  Timestamp: string;
}