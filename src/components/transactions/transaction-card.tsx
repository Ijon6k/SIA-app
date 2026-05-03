'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Card } from "@/components/ui-elements";
import { formatCurrency, formatTime, cn } from "@/lib/utils";

interface TransactionCardProps {
  tx: any;
}

export function TransactionCard({ tx }: TransactionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const items = tx.desc.split(', ');
  const isLong = items.length > 1 || tx.desc.length > 30;

  return (
    <Card 
      onClick={() => isLong && setIsExpanded(!isExpanded)}
      className={cn(
        "p-0 flex flex-col hover:border-zinc-300 transition-all group border-zinc-100 shadow-none bg-white overflow-hidden",
        isLong && "cursor-pointer"
      )}
    >
      <div className="p-4 flex items-center gap-4">
        <div className={cn(
          "h-11 w-11 rounded-xl flex items-center justify-center border shrink-0 transition-all",
          tx.type === 'income' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
        )}>
          {tx.type === 'income' ? <ArrowDown size={18} strokeWidth={2.5} /> : <ArrowUp size={18} strokeWidth={2.5} />}
        </div>
        
        <div className="flex-1 min-w-0 space-y-1">
          <p className="text-[12px] font-bold text-zinc-900 uppercase tracking-tight">
            {tx.desc}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
              {formatTime(tx.timestamp || tx.date)}
            </span>
            {isLong && (
              <span className="text-[8px] font-black text-emerald-600 uppercase tracking-tighter bg-emerald-50 px-1.5 py-0.5 rounded">
                {isExpanded ? 'Tutup' : 'Detail'}
              </span>
            )}
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className={cn(
            "text-[13px] font-black tracking-tight",
            tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
          )}>
            {tx.type === 'income' ? '+' : '-'} {formatCurrency(tx.amount)}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-zinc-50 bg-zinc-50/50"
          >
            <div className="p-4 pt-2 space-y-2">
              <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Rincian Item:</p>
              {items.map((item: string, idx: number) => (
                <div key={idx} className="flex justify-between items-center bg-white border border-zinc-100 p-2.5 rounded-lg shadow-sm">
                  <span className="text-[10px] font-bold text-zinc-700 uppercase tracking-tight">{item}</span>
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </div>
              ))}
              {tx.paymentMethod && (
                <div className="pt-2 flex justify-between items-center border-t border-zinc-200/50 mt-2">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase">Metode Pembayaran:</span>
                  <span className="text-[9px] font-black text-zinc-900 uppercase">{tx.paymentMethod}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
