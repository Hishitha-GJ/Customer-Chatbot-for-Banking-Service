import { TransactionType } from './enums';

export interface Transaction {
  Id: number;
  AccountId: number;
  TransactionDate: string;
  TxnType: TransactionType;
  Amount: number;
  Description?: string;
  ReferenceId: string;
}