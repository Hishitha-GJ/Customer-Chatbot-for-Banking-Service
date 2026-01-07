import { CardType } from './enums';

export interface Card {
  Id: number;
  AccountId: number;
  CardNumber: string;
  CardType: CardType;
  CreditLimit?: number;
  AvailableLimit?: number;
  ExpiryDate: string;
  IsActive: boolean;
  IsBlocked: boolean;
  IssuedDate: string;
}