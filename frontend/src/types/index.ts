// Stock Types
export interface StockSearchResult {
  symbol: string;
  name: string;
  exchange: string;
  type: string;
}

export interface Stock {
  id: string;
  ticker: string;
  name: string;
  quantity: number;
  averagePurchasePrice: number;
  currentPrice: number;
  totalValue: number;
}

export interface CreateStockRequest {
  ticker: string;
  name: string;
  quantity: number;
  averagePurchasePrice: number;
}

// Financial Item Types
export enum TransactionType {
  Asset = 0,
  Liability = 1
}

export enum ItemType {
  CheckingAccount = 0,
  RealEstate = 1,
  RRSP = 2,
  TFSA = 3,
  NonRegisteredAccount = 4,
  Mortgage = 10,
  Debt = 11
}

export interface FinancialItem {
  id: string;
  name: string;
  value: number;
  transactionType: TransactionType;
  itemType: ItemType;
}

export interface CreateFinancialItemRequest {
  name: string;
  value: number;
  transactionType: TransactionType;
  itemType: ItemType;
}
