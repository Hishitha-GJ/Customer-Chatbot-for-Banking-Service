export const AccountType = {
  Savings: 1,
  Current: 2
} as const;

export const TransactionType = {
  Credit: 1,
  Debit: 2
} as const;

export const CardType = {
  Debit: 1,
  Credit: 2
} as const;

export const LoanStatus = {
  Applied: 1,
  UnderReview: 2,
  Approved: 3,
  Rejected: 4,
  Active: 5,
  Closed: 6
} as const;

export type AccountType = (typeof AccountType)[keyof typeof AccountType];
export type TransactionType = (typeof TransactionType)[keyof typeof TransactionType];
export type CardType = (typeof CardType)[keyof typeof CardType];
export type LoanStatus = (typeof LoanStatus)[keyof typeof LoanStatus];