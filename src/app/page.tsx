
'use client';

import { useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, Wallet, Drumstick, CupSoda, Wheat, Calendar, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PageContainer, Card } from "@/components/ui-elements";
import { AnalyticsChart } from "@/components/analytics-chart";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const { stats, inventory, transactions } = useStore();
  const [chartRange, setChartRange] = useState<'H' | 'M' | 'B'>('M');

  const lowStockItems = inventory.filter(item => (item.stock / item.max) < 0.2);

  const topItems = [
    { name: 'Dada Ayam', sales: 142, percent: 85, icon: Drumstick },
    { name: 'Es Teh Manis', sales: 98, percent: 60, icon: CupSoda },
    { name: 'Kulit Ayam', sales: 45, percent: 30, icon: Wheat }
  ];

  // Functional Chart Data based on range
  const chartData = useMemo(() => {
    if (chartRange === 'H') {
      return [
        { label: '08:00', income: 120000, expense: 50000 },
        { label: '10:00', income: 250000, expense: 80000 },
        { label: '12:00', income: 450000, expense: 150000 },
        { label: '14:00', income: 320000, expense: 100000 },
        { label: '16:00', income: 180000, expense: 60000 },
        { label: '18:00', income: 550000, expense: 200000 },
        { label: '20:00', income: stats.totalIncome / 2, expense: stats.totalExpense / 2 }
      ];
    }
    if (chartRange === 'B') {
      return [
        { label: 'Ming 1', income: 2450000, expense: 1200000 },
        { label: 'Ming 2', income: 3120000, expense: 1500000 },
        { label: 'Ming 3', income: 2880000, expense: 1100000 },
        { label: 'Ming 4', income: stats.totalIncome * 4, expense: (stats.totalExpense + stats.totalCogs) * 4 }
      ];
    }
    // Default Weekly (M)
    return [
      { label: 'Sen', income: 450000, expense: 200000 },
      { label: 'Sel', income: 520000, expense: 310000 },
      { label: 'Rab', income: 380000, expense: 150000 },
      { label: 'Kam', income: 610000, expense: 420000 },
      { label: 'Jum', income: 750000, expense: 380000 },
      { label: 'Sab', income: 920000, expense: 500000 },
      { label: 'Min', income: stats.totalIncome, expense: stats.totalExpense + stats.totalCogs }
    ];
  }, [chartRange, stats]);

  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <PageContainer>
      {/* Sleek Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1 pr-4">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 truncate">Beranda</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
            <p className="text-[10px] md:text-xs font-semibold text-zinc-400 uppercase tracking-wider truncate">{today}</p>
          </div>
        </div>
        <button 
          onClick={() => router.push('/transactions')}
          className="h-12 w-12 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shadow-sm active:scale-95 transition-all"
        >
          <Wallet size={20} strokeWidth={1.5} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Main Metric Card - Ultra Slick */}
        <Card variant="dark" className="relative overflow-hidden border-none bg-gradient-to-br from-zinc-900 to-zinc-800">
          <div className="relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">Laba Bersih Konsolidasi</p>
            <h2 className="text-4xl font-bold tracking-tight text-white mb-8">
              {formatCurrency(stats.netProfit)}
            </h2>
            
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
              <div className="space-y-1">
                <p className="text-[9px] font-semibold text-zinc-500 uppercase tracking-wider">Pendapatan</p>
                <p className="font-bold text-sm text-zinc-100">{formatCurrency(stats.totalIncome)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] font-semibold text-zinc-500 uppercase tracking-wider">HPP (COGS)</p>
                <p className="font-bold text-sm text-emerald-400">-{formatCurrency(stats.totalCogs)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] font-semibold text-zinc-500 uppercase tracking-wider">Beban Ops</p>
                <p className="font-bold text-sm text-amber-400">-{formatCurrency(stats.totalExpense)}</p>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-[100px] rounded-full -mr-24 -mt-24" />
        </Card>

        {/* Dynamic Alerts */}
        <AnimatePresence>
          {lowStockItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <button onClick={() => router.push('/inventory')} className="w-full text-left">
                <Card className="bg-rose-50/40 border-rose-100 py-6 px-6 hover:bg-rose-50/60 transition-all group">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                        <h3 className="text-[10px] font-bold text-rose-900 uppercase tracking-[0.2em]">Peringatan Stok Rendah</h3>
                      </div>
                      <ChevronRight size={14} className="text-rose-300 group-hover:translate-x-1 transition-transform" />
                    </div>
                    
                    <div className="grid grid-cols-1 gap-2">
                      {lowStockItems.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center justify-between bg-white/60 rounded-xl px-4 py-2.5 border border-rose-100/50 shadow-sm">
                          <span className="text-[11px] font-bold text-rose-700 uppercase tracking-tight">{item.name}</span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xs font-extrabold text-rose-600">{item.stock}</span>
                            <span className="text-[9px] font-bold text-rose-300 uppercase">{item.unit}</span>
                          </div>
                        </div>
                      ))}
                      {lowStockItems.length > 3 && (
                        <p className="text-[9px] font-bold text-rose-400 uppercase tracking-widest text-center mt-1">
                          + {lowStockItems.length - 3} Item Lainnya perlu perhatian
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Analytics Section */}
        <Card className="px-0 py-6 overflow-hidden">
          <div className="px-6 flex items-center justify-between mb-8">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider">Analisis Arus Kas</h3>
              <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest">Laporan {chartRange === 'H' ? 'Harian' : chartRange === 'M' ? 'Mingguan' : 'Bulanan'}</p>
            </div>
            <div className="flex bg-zinc-100 p-1 rounded-lg">
              {['H', 'M', 'B'].map((t) => (
                <button 
                  key={t} 
                  onClick={() => setChartRange(t as any)}
                  className={cn(
                    "w-8 h-8 rounded-md text-[10px] font-bold flex items-center justify-center transition-all",
                    t === chartRange ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[200px] w-full pr-4">
            <AnalyticsChart data={chartData} />
          </div>
        </Card>

        {/* Performance Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-widest">Kinerja Terbaik</h3>
            <Link href="/reports" className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 hover:text-emerald-700 transition-colors uppercase tracking-wider">
              Analisa Lengkap <ChevronRight size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topItems.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.name} className="flex items-center gap-4 py-4 hover:border-zinc-300 transition-all cursor-pointer group shadow-sm border-zinc-100">
                  <div className="h-12 w-12 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 transition-all duration-300">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-baseline">
                      <p className="text-[11px] font-bold text-zinc-900 uppercase tracking-tight">{item.name}</p>
                      <span className="text-[11px] font-bold text-zinc-950">{item.sales}</span>
                    </div>
                    <div className="w-full bg-zinc-100 h-1 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${item.percent}%` }} />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
