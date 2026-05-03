'use client';

import { Box, Plus, Minus, ShoppingCart, RefreshCcw, MinusCircle } from "lucide-react";
import { Card } from "@/components/ui-elements";
import { formatCurrency, cn } from "@/lib/utils";

interface InventoryItemCardProps {
  item: any;
  mode: 'restock' | 'opname' | 'waste';
  stockInput: number;
  isLoading: boolean;
  onInputChange: (val: number) => void;
  onQuickChange: (amount: number) => void;
  onSubmit: () => void;
}

export function InventoryItemCard({ 
  item, 
  mode, 
  stockInput, 
  isLoading, 
  onInputChange, 
  onQuickChange, 
  onSubmit 
}: InventoryItemCardProps) {
  
  const getStockColor = (stock: number, max: number) => {
    const percent = (stock / max) * 100;
    if (percent < 20) return 'bg-rose-500';
    if (percent < 50) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <Card className="p-0 overflow-hidden group border-zinc-200/60 hover:border-zinc-300 transition-all">
      <div className="p-4 md:p-6 pb-0">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "h-10 w-10 rounded-xl flex items-center justify-center border transition-all",
              item.type === 'material' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
            )}>
              <Box size={18} strokeWidth={1.5} />
            </div>
            <div className="min-w-0 pr-2">
              <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-tight">{item.name}</h3>
              <p className="text-[9px] font-semibold text-zinc-400 uppercase tracking-widest mt-1">{item.unit}</p>
            </div>
          </div>
          <div className="text-right space-y-1 flex-shrink-0">
            <div className="flex items-baseline justify-end gap-1">
              <span className="text-xl font-bold text-zinc-950 tracking-tight">{item.stock}</span>
              <span className="text-[10px] font-semibold text-zinc-300">/ {item.max}</span>
            </div>
            <div className="h-1 w-12 rounded-full ml-auto overflow-hidden bg-zinc-100">
              <div className={cn("h-full rounded-full transition-all duration-700", getStockColor(item.stock, item.max))} style={{ width: `${(item.stock / item.max) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-50 border-t border-zinc-100 p-4 md:p-6 space-y-6">
        <div className="flex justify-between items-center px-1">
          <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.2em]">
            {mode === 'restock' ? 'Harga Satuan' : mode === 'waste' ? 'Alasan' : 'Status'}
          </span>
          <span className="text-xs font-bold text-zinc-900 uppercase tracking-tight truncate ml-2">
            {mode === 'restock' ? formatCurrency(item.costPrice) : mode === 'waste' ? 'Basi/Rusak' : (item.stock > 0 ? 'Tersedia' : 'Habis')}
          </span>
        </div>

        <div className="space-y-4">
          {/* Quick Helpers */}
          <div className="flex gap-2 mb-2">
            {[5, 10, 20].map((num) => (
              <button 
                key={num}
                onClick={() => onQuickChange(num)}
                className="flex-1 py-2 bg-white border border-zinc-200 rounded-lg text-[10px] font-bold text-zinc-500 hover:border-zinc-950 hover:text-zinc-950 transition-all active:scale-95 shadow-sm"
              >
                +{num}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => onQuickChange(-1)} 
              className="h-12 w-12 rounded-xl bg-white text-zinc-400 flex items-center justify-center shadow-sm active:scale-95 border border-zinc-200"
            >
              <Minus size={16} />
            </button>
            <input 
              type="number"
              value={stockInput ?? ''}
              onChange={(e) => onInputChange(Math.max(0, parseInt(e.target.value) || 0))}
              placeholder={mode === 'restock' ? "0" : item.stock.toString()}
              className="flex-1 h-12 bg-white rounded-xl text-center text-sm font-bold text-zinc-950 outline-none border border-zinc-200"
            />
            <button 
              onClick={() => onQuickChange(1)} 
              className="h-12 w-12 rounded-xl bg-white text-zinc-400 flex items-center justify-center shadow-sm active:scale-95 border border-zinc-200"
            >
              <Plus size={16} />
            </button>
          </div>
          
          <button 
            onClick={onSubmit}
            disabled={isLoading || (mode !== 'opname' && !stockInput)}
            className={cn(
              "w-full h-14 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-30 px-4",
              mode === 'restock' ? 'bg-zinc-900' : mode === 'waste' ? 'bg-rose-600' : 'bg-emerald-600'
            )}
          >
            {isLoading ? 'Proses...' : mode === 'restock' ? (
              <span className="truncate flex items-center gap-2">
                <ShoppingCart size={14} />
                Update ({formatCurrency((stockInput || 0) * item.costPrice)})
              </span>
            ) : mode === 'waste' ? (
              <span className="truncate flex items-center gap-2">
                <MinusCircle size={14} />
                Catat Kerugian
              </span>
            ) : (
              <span className="truncate flex items-center gap-2">
                <RefreshCcw size={14} />
                Sinkron Stok
              </span>
            )}
          </button>
        </div>
      </div>
    </Card>
  );
}
