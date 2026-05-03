'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Transaction, InventoryItem, LogEntry, Stats } from './types';

interface StoreContextType {
  transactions: Transaction[];
  inventory: InventoryItem[];
  logs: LogEntry[];
  stats: Stats;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  updateStock: (id: number, amount: number) => void;
  restockMaterial: (id: number, amount: number, cost: number) => void;
  recordWaste: (id: number, amount: number, reason: string) => void;
  refreshAll: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Recipe mapping for Fried Chicken UMKM
const recipes: Record<string, { materialId: number, qty: number }[]> = {
  'Dada Ayam': [{ materialId: 1, qty: 1 }, { materialId: 2, qty: 0.1 }],
  'Paha Atas': [{ materialId: 1, qty: 1 }, { materialId: 2, qty: 0.1 }],
  'Paha Bawah': [{ materialId: 1, qty: 1 }, { materialId: 2, qty: 0.1 }],
  'Sayap': [{ materialId: 1, qty: 1 }, { materialId: 2, qty: 0.1 }],
  'Kulit Ayam': [{ materialId: 2, qty: 0.2 }],
  'Kentang': [{ materialId: 4, qty: 1 }]
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, type: 'income', amount: 50000, cost: 30000, desc: 'Penjualan 5 Paket', date: '2024-05-01', timestamp: new Date('2024-05-01T10:00:00').toISOString(), paymentMethod: 'cash' },
    { id: 2, type: 'expense', amount: 20000, desc: 'Beli Minyak', date: '2024-05-01', timestamp: new Date('2024-05-01T11:00:00').toISOString(), paymentMethod: 'cash' },
  ]);

  const [inventory, setInventory] = useState<InventoryItem[]>([
    { id: 1, name: 'Ayam Marinasi', stock: 50, max: 200, unit: 'pcs', costPrice: 7000, type: 'material' },
    { id: 2, name: 'Tepung Bumbu', stock: 10, max: 50, unit: 'kg', costPrice: 15000, type: 'material' },
    { id: 3, name: 'Minyak Goreng', stock: 5, max: 20, unit: 'L', costPrice: 14000, type: 'material' },
    { id: 4, name: 'Kentang Beku', stock: 5, max: 20, unit: 'kg', costPrice: 25000, type: 'material' },
    { id: 101, name: 'Ayam Goreng (Display)', stock: 0, max: 50, unit: 'pcs', costPrice: 0, type: 'product' },
    { id: 102, name: 'Kentang Goreng (Porsi)', stock: 0, max: 30, unit: 'porsi', costPrice: 0, type: 'product' },
    { id: 103, name: 'Es Teh Manis', stock: 0, max: 100, unit: 'cup', costPrice: 0, type: 'product' }
  ]);

  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, message: 'System initialized', timestamp: new Date().toISOString() },
  ]);

  const [stats, setStats] = useState<Stats>({ totalIncome: 0, totalExpense: 0, totalCogs: 0, netProfit: 0 });

  useEffect(() => {
    calculateStats();
  }, [transactions]);

  const calculateStats = () => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalCogs = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + (t.cost || 0), 0);

    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    // Net Profit = Revenue - COGS - OpEx
    setStats({
      totalIncome,
      totalExpense,
      totalCogs,
      netProfit: totalIncome - totalCogs - totalExpense
    });
  };

  const addLog = (message: string) => {
    setLogs(prev => [
      { id: Date.now(), message, timestamp: new Date().toISOString() },
      ...prev
    ]);
  };

  const addTransaction = (data: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      ...data,
      id: transactions.length + 1,
      timestamp: new Date().toISOString()
    };

    // Auto-deduct materials based on recipes if it's a sale
    if (data.type === 'income') {
      const items = data.desc.split(', ');
      items.forEach(itemStr => {
        const match = itemStr.match(/(.+) (\d+)x/);
        if (match) {
          const name = match[1];
          const qty = parseInt(match[2]);
          const ingredients = recipes[name];
          if (ingredients) {
            ingredients.forEach(ing => {
              updateStock(ing.materialId, -(ing.qty * qty));
            });
          }
        }
      });
    }

    setTransactions(prev => [newTransaction, ...prev]);
    addLog(`SIA Record: ${data.desc} - ${data.type.toUpperCase()}`);
  };

  const updateStock = (id: number, amount: number) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        const newStock = Math.max(0, Math.min(item.max, item.stock + amount));
        return { ...item, stock: Number(newStock.toFixed(2)) };
      }
      return item;
    }));
  };

  const restockMaterial = (id: number, amount: number, cost: number) => {
    updateStock(id, amount);
    addTransaction({
      type: 'expense',
      amount: cost,
      desc: `Restok: ${inventory.find(i => i.id === id)?.name} (+${amount})`,
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'cash'
    });
  };

  const recordWaste = (id: number, amount: number, reason: string) => {
    const item = inventory.find(i => i.id === id);
    if (!item) return;

    updateStock(id, -amount);
    addLog(`WASTE: ${item.name} berkurang ${amount} ${item.unit} (${reason})`);
    
    // Opsional: Jika ingin mencatat kerugian nilai ke transaksi
    // Tapi karena modal sudah dicatat saat restok, ini hanya log sistem.
  };

  const refreshAll = () => {
    calculateStats();
  };

  return (
    <StoreContext.Provider value={{ transactions, inventory, logs, stats, addTransaction, updateStock, restockMaterial, recordWaste, refreshAll }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
