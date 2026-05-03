
'use client';

import { useState } from 'react';
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Plus, Minus, Box, ShoppingCart, Package, RefreshCcw, ChevronRight, MinusCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { PageContainer, Card, SectionHeader, TabButton } from "@/components/ui-elements";
import { InventoryItemCard } from "@/components/inventory/inventory-item-card";
import { cn } from "@/lib/utils";

export default function Inventory() {
  const { inventory, restockMaterial, updateStock, recordWaste } = useStore();
  const [activeTab, setActiveTab] = useState<'materials' | 'products'>('materials');
  const [mode, setMode] = useState<'restock' | 'opname' | 'waste'>('restock');
  const [stockInputs, setStockInputs] = useState<Record<number, number>>({});
  const [loadingStates, setLoadingStates] = useState<Record<number, boolean>>({});

  const materials = inventory.filter(i => i.type === 'material');
  const products = inventory.filter(i => i.type === 'product');

  const handleQuickChange = (id: number, amount: number, currentInput: number) => {
    const newVal = currentInput + amount;
    setStockInputs(prev => ({ ...prev, [id]: Math.max(0, newVal) }));
  };

  const submitAction = async (item: any) => {
    const val = stockInputs[item.id];
    
    setLoadingStates(prev => ({ ...prev, [item.id]: true }));
    try {
      if (mode === 'restock') {
        if (!val || val <= 0) {
          toast.warning('Jumlah tidak valid');
          return;
        }
        const totalCost = val * item.costPrice;
        restockMaterial(item.id, val, totalCost);
        toast.success('Stok ditambah', { description: `${item.name} +${val} ${item.unit}.` });
      } else if (mode === 'opname') {
        const diff = val - item.stock;
        updateStock(item.id, diff);
        toast.success('Stok disinkronkan', { description: `${item.name} disesuaikan ke ${val} ${item.unit}.` });
      } else if (mode === 'waste') {
        if (!val || val <= 0) {
          toast.warning('Jumlah tidak valid');
          return;
        }
        recordWaste(item.id, val, 'Barang Rusak/Basi');
        toast.error('Kerugian Dicatat', { description: `${item.name} berkurang ${val} ${item.unit} karena rusak.` });
      }
      setStockInputs(prev => ({ ...prev, [item.id]: 0 }));
    } finally {
      setLoadingStates(prev => ({ ...prev, [item.id]: false }));
    }
  };

  const getStockColor = (stock: number, max: number) => {
    const percent = (stock / max) * 100;
    if (percent < 20) return 'bg-rose-500';
    if (percent < 50) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <PageContainer>
      <header className="space-y-6">
        <SectionHeader title="Stok Inventori" subtitle="Gudang & Kontrol Stok" icon={Package} />
        
        <div className="space-y-4">
          <div className="bg-zinc-100 p-1 rounded-2xl flex gap-1 shadow-inner">
            <TabButton active={activeTab === 'materials'} onClick={() => setActiveTab('materials')} label="Bahan Baku" icon={Box} />
            <TabButton active={activeTab === 'products'} onClick={() => setActiveTab('products')} label="Produk Jadi" icon={Package} />
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => { setMode('restock'); setStockInputs({}); }}
              className={cn(
                "flex-1 py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border truncate",
                mode === 'restock' 
                  ? 'bg-zinc-900 text-white border-zinc-900 shadow-lg' 
                  : 'bg-white text-zinc-400 border-zinc-200 hover:border-zinc-300'
              )}
            >
              Restok
            </button>
            <button 
              onClick={() => { setMode('opname'); setStockInputs({}); }}
              className={cn(
                "flex-1 py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border truncate",
                mode === 'opname' 
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg' 
                  : 'bg-white text-zinc-400 border-zinc-200 hover:border-zinc-300'
              )}
            >
              Opname
            </button>
            <button 
              onClick={() => { setMode('waste'); setStockInputs({}); }}
              className={cn(
                "flex-1 py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border truncate",
                mode === 'waste' 
                  ? 'bg-rose-600 text-white border-rose-600 shadow-lg' 
                  : 'bg-white text-zinc-400 border-zinc-200 hover:border-zinc-300'
              )}
            >
              Rusak
            </button>
          </div>
        </div>
      </header>

      <div className="bg-zinc-50 border border-zinc-200/60 p-4 rounded-2xl">
        <div className="flex items-start gap-3">
          <div className={cn(
            "h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0",
            mode === 'waste' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
          )}>
            <span className="text-[10px] font-bold">!</span>
          </div>
          <p className="text-[10px] font-medium text-zinc-500 leading-tight uppercase tracking-wider">
            {mode === 'restock' 
              ? "Mencatat pembelian baru dari supplier. Ini akan menambah stok dan mencatat pengeluaran."
              : mode === 'opname'
              ? "Sinkronisasi jumlah fisik dengan sistem. Selisih akan disesuaikan otomatis."
              : "Mencatat barang yang basi, rusak, atau hilang. Ini akan mengurangi stok sebagai kerugian."}
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab + mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="grid grid-cols-1 gap-4"
        >
          {(activeTab === 'materials' ? materials : products).map((item) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <InventoryItemCard
                item={item}
                mode={mode}
                stockInput={stockInputs[item.id] || 0}
                isLoading={loadingStates[item.id] || false}
                onInputChange={(val) => setStockInputs(prev => ({ ...prev, [item.id]: val }))}
                onQuickChange={(amount) => handleQuickChange(item.id, amount, stockInputs[item.id] || 0)}
                onSubmit={() => submitAction(item)}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </PageContainer>
  );
}
