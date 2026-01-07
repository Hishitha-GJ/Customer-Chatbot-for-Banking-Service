import { LoanStatus } from './enums';

export interface Loan {
  Id: number;
  LoanType: string;
  Amount: number;
  InterestRate: number;
  AppliedDate: string;
  Status: LoanStatus;
}