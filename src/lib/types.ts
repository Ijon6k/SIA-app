
export interface Transaction {
  id: number;
  type: 'income' | 'expense';
  amount: number;
  cost?: number; // COGS for income transactions
  desc: string;
  date: string;
  timestamp?: string;
  paymentMethod?: 'cash' | 'qris' | 'transfer';
}

export interface InventoryItem {
  id: number;
  name: string;
  stock: number;
  max: number;
  unit: string;
  costPrice: number;
  type: 'material' | 'product';
}

export interface LogEntry {
  id: number;
  message: string;
  timestamp: string;
}

export interface Stats {
  totalIncome: number;
  totalExpense: number;
  totalCogs: number;
  netProfit: number;
}
