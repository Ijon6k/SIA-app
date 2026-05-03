
'use client';

import { useState } from 'react';
import { useStore } from "@/lib/store";
import { formatCurrency, formatTime } from "@/lib/utils";
import { 
  Drumstick, CupSoda, Zap, CheckCircle2, MinusCircle, 
  Wallet, History, Receipt, ArrowDown, ArrowUp
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { PageContainer, Card, SectionHeader, TabButton, InputGroup } from "@/components/ui-elements";
import { TransactionCard } from "@/components/transactions/transaction-card";
import { cn } from "@/lib/utils";

const quickMenu = [
  { name: 'Dada Ayam', price: 15000, cost: 8000, icon: Drumstick },
  { name: 'Paha Atas', price: 15000, cost: 8000, icon: Drumstick },
  { name: 'Paha Bawah', price: 12000, cost: 6000, icon: Drumstick },
  { name: 'Sayap', price: 10000, cost: 5000, icon: Drumstick },
  { name: 'Minum', price: 5000, cost: 2000, icon: CupSoda },
  { name: 'Kentang', price: 12000, cost: 5000, icon: Zap },
  { name: 'Kulit Ayam', price: 10000, cost: 4000, icon: Zap }
];

export default function Transactions() {
  const { transactions, addTransaction } = useStore();
  const [activeTab, setActiveTab] = useState<'sales' | 'expense'>('sales');
  const [loading, setLoading] = useState(false);
  
  // Sales State
  const [cart, setCart] = useState<Record<string, { qty: number, price: number, cost: number }>>({});
  const [salesAmount, setSalesAmount] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'qris'>('cash');

  // Expense State
  const [expAmount, setExpAmount] = useState(0);
  const [expDesc, setExpDesc] = useState('');

  const addToCart = (item: { name: string, price: number, cost: number }) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[item.name]) {
        newCart[item.name].qty++;
      } else {
        newCart[item.name] = { qty: 1, price: item.price, cost: item.cost };
      }
      
      recalculateTotals(newCart);
      return newCart;
    });
  };

  const removeFromCart = (name: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (!newCart[name]) return prev;
      
      if (newCart[name].qty > 1) {
        newCart[name].qty--;
      } else {
        delete newCart[name];
      }
      
      recalculateTotals(newCart);
      return newCart;
    });
  };

  const recalculateTotals = (currentCart: Record<string, any>) => {
    let total = 0;
    let totalC = 0;
    for (const [_, data] of Object.entries(currentCart)) {
      total += data.qty * data.price;
      totalC += data.qty * data.cost;
    }
    setSalesAmount(total);
    setTotalCost(totalC);
  };

  const resetCart = () => {
    setCart({});
    setSalesAmount(0);
    setTotalCost(0);
  };

  const handleSalesSubmit = async () => {
    if (!salesAmount) {
      toast.warning('Keranjang kosong');
      return;
    }

    const desc = Object.entries(cart).map(([name, data]) => `${name} ${data.qty}x`).join(', ');
    setLoading(true);
    try {
      addTransaction({
        type: 'income',
        amount: salesAmount,
        cost: totalCost,
        desc,
        paymentMethod,
        date: new Date().toISOString().split('T')[0]
      });
      toast.success('Penjualan dicatat');
      resetCart();
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer className="px-6">
      <header className="space-y-6">
        <SectionHeader title="Mesin Kasir" subtitle="Catat Penjualan & Biaya" icon={Receipt} />
        
        <div className="bg-zinc-100 p-1.5 rounded-2xl flex gap-1 shadow-inner">
          <TabButton active={activeTab === 'sales'} onClick={() => setActiveTab('sales')} label="Penjualan" icon={Wallet} />
          <TabButton active={activeTab === 'expense'} onClick={() => setActiveTab('expense')} label="Biaya-biaya" icon={MinusCircle} />
        </div>
      </header>

      <AnimatePresence mode="wait">
        {activeTab === 'sales' ? (
          <motion.div 
            key="sales"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="flex flex-col gap-6"
          >
            {/* Catalog Grid */}
            <Card className="p-5 border-zinc-200/60 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Katalog Produk</span>
                {Object.keys(cart).length > 0 && (
                  <button onClick={resetCart} className="text-rose-500 text-[10px] font-bold hover:underline uppercase tracking-widest transition-all">Hapus Semua</button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {quickMenu.map((menu) => {
                  const Icon = menu.icon;
                  const inCart = cart[menu.name];
                  return (
                    <button
                      key={menu.name}
                      onClick={() => addToCart(menu)}
                      className={cn(
                        "flex flex-col items-center py-5 rounded-2xl border transition-all relative",
                        inCart 
                          ? 'bg-zinc-900 text-white border-zinc-900 shadow-lg' 
                          : 'bg-white text-zinc-900 border-zinc-100 hover:border-zinc-300'
                      )}
                    >
                      {inCart && (
                        <div className="absolute -top-1.5 -right-1.5 h-6 w-6 bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg border-2 border-white z-10">
                          {inCart.qty}
                        </div>
                      )}
                      <div className={cn(
                        "h-10 w-10 flex items-center justify-center rounded-xl mb-3",
                        inCart ? 'bg-white/10' : 'bg-zinc-50 border border-zinc-100'
                      )}>
                        <Icon size={20} strokeWidth={1.5} />
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-tight text-center px-2 leading-tight min-h-[24px] flex items-center justify-center">
                        {menu.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Transaction Area */}
            <div className="space-y-6">
              {Object.keys(cart).length > 0 && (
                <Card className="bg-zinc-50/50 border-zinc-200/60 border-dashed py-4 px-6">
                  <div className="space-y-4">
                    {Object.entries(cart).map(([name, data]) => (
                      <div key={name} className="flex justify-between items-center text-[11px] font-bold uppercase tracking-tight">
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => removeFromCart(name)}
                            className="h-6 w-6 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-rose-500 hover:bg-rose-50 hover:border-rose-200 transition-all shadow-sm"
                          >
                            <MinusCircle size={12} />
                          </button>
                          <span className="text-zinc-500">{name} <span className="text-zinc-900 ml-1">x{data.qty}</span></span>
                        </div>
                        <span className="text-zinc-900">{formatCurrency(data.qty * data.price)}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              <Card className="bg-zinc-900 text-white p-8">
                <div className="space-y-8">
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-6 w-full">
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-2">Total Bayar</p>
                          <h3 className="text-4xl font-bold tracking-tight text-white">{formatCurrency(salesAmount)}</h3>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Pilih Metode Pembayaran</p>
                        <div className="flex bg-white/5 p-1 rounded-xl w-full">
                          {['tunai', 'qris'].map(m => (
                            <button 
                              key={m}
                              onClick={() => setPaymentMethod(m as any)}
                              className={cn(
                                "flex-1 py-3 rounded-lg text-[10px] font-bold uppercase transition-all",
                                (paymentMethod === m || (paymentMethod === 'cash' && m === 'tunai')) ? 'bg-white text-zinc-950 shadow-lg' : 'text-zinc-500 hover:text-zinc-300'
                              )}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={handleSalesSubmit}
                    disabled={loading || salesAmount === 0}
                    className="w-full h-14 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-30 text-white rounded-2xl font-bold tracking-[0.1em] shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
                  >
                    <CheckCircle2 size={20} strokeWidth={2.5} />
                    <span>PROSES TRANSAKSI</span>
                  </button>
                </div>
              </Card>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="expense"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="max-w-xl mx-auto w-full"
          >
            <Card className="space-y-8 p-8 border-zinc-200/60 shadow-sm">
              <InputGroup label="JUMLAH BIAYA (Rp)">
                <div className="flex items-center bg-zinc-50 rounded-2xl px-6 py-5 border border-zinc-200 focus-within:border-zinc-950 focus-within:bg-white transition-all group">
                  <span className="text-xl font-bold text-zinc-300 mr-4 group-focus-within:text-zinc-500">IDR</span>
                  <input 
                    type="number" 
                    value={expAmount || ''} 
                    onChange={(e) => setExpAmount(Number(e.target.value))}
                    placeholder="0"
                    className="w-full text-3xl font-bold bg-transparent outline-none text-zinc-950 tracking-tight"
                  />
                </div>
              </InputGroup>

              <InputGroup label="KETERANGAN / CATATAN">
                <textarea 
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  placeholder="Listrik, Gas, Parkir, dll..."
                  className="w-full h-40 bg-zinc-50 rounded-2xl px-6 py-6 text-sm font-semibold text-zinc-950 placeholder-zinc-300 border border-zinc-200 outline-none focus:border-zinc-950 focus:bg-white transition-all resize-none"
                />
              </InputGroup>

              <button 
                onClick={() => {
                  if (!expAmount || !expDesc) return toast.warning('Data tidak lengkap');
                  addTransaction({ type: 'expense', amount: expAmount, desc: expDesc, paymentMethod: 'cash', date: new Date().toISOString().split('T')[0] });
                  toast.success('Biaya dicatat');
                  setExpAmount(0); setExpDesc('');
                }}
                className="w-full h-16 bg-zinc-950 text-white rounded-2xl font-bold tracking-[0.1em] shadow-xl flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
              >
                <MinusCircle size={20} strokeWidth={2.5} />
                <span>CATAT BIAYA</span>
              </button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="space-y-4 pt-6 pb-20">
        <div className="flex items-center justify-between px-1">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-[0.2em]">Aktivitas Terbaru</h3>
            <p className="text-[9px] font-medium text-zinc-400 uppercase tracking-widest">Update Real-time</p>
          </div>
          <History size={16} className="text-zinc-300" />
        </div>

        <div className="flex flex-col gap-3">
          {transactions.slice(0, 10).map((tx) => (
            <TransactionCard key={tx.id} tx={tx} />
          ))}
        </div>
      </section>
    </PageContainer>
  );
}

