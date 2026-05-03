
'use client';

import { useState } from 'react';
import { useStore } from "@/lib/store";
import { formatCurrency, formatFullDate } from "@/lib/utils";
import { 
  FileText, Table, ChevronRight, 
  Calendar, CheckCircle2, History as HistoryIcon, PieChart,
  BarChart3
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { PageContainer, Card, SectionHeader, TabButton } from "@/components/ui-elements";
import { cn } from "@/lib/utils";

const formats = [
  { id: 'pdf', name: 'Laporan Laba Rugi (PDF)', icon: FileText, bg: 'bg-zinc-50', color: 'text-zinc-600' },
  { id: 'excel', name: 'Data Transaksi (Excel)', icon: Table, bg: 'bg-emerald-50', color: 'text-emerald-600' }
];

export default function Reports() {
  const { stats, transactions } = useStore();
  const [activeTab, setActiveTab] = useState<'daily' | 'history'>('daily');
  const [isClosing, setIsClosing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('Bulan Ini');

  const handleClosing = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      toast.success('Shift berhasil ditutup', {
        description: 'Laporan harian telah diarsipkan ke database.'
      });
    }, 2000);
  };

  const handleExport = (name: string) => {
    const promise = new Promise((resolve) => setTimeout(resolve, 2000));
    toast.promise(promise, {
      loading: `Menyiapkan ${name}...`,
      success: `${name} berhasil diunduh.`,
      error: 'Gagal mengunduh laporan.',
    });
  };

  const handleContactSales = () => {
    toast.info('Menghubungi Tim Enterprise...', {
      description: 'Permintaan Anda telah dikirim. Kami akan segera menghubungi Anda.'
    });
  };

  return (
    <PageContainer className="px-6">
      <header className="space-y-6">
        <SectionHeader title="Analitik" subtitle="Performa & Laporan Keuangan" icon={PieChart} />
        <div className="bg-zinc-100 p-1.5 rounded-2xl flex gap-1 shadow-inner">
          <TabButton active={activeTab === 'daily'} onClick={() => setActiveTab('daily')} label="Harian" icon={Calendar} />
          <TabButton active={activeTab === 'history'} onClick={() => setActiveTab('history')} label="Riwayat" icon={HistoryIcon} />
        </div>
      </header>

      <AnimatePresence mode="wait">
        {activeTab === 'daily' ? (
          <motion.div 
            key="daily"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            {/* Summary Card */}
            <Card variant="dark" className="relative overflow-hidden border-none bg-zinc-900 p-8 shadow-2xl">
              <div className="relative z-10 space-y-10">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Status Operasional</p>
                    <h3 className="text-xl font-bold tracking-tight text-white uppercase">{formatFullDate(new Date().toISOString())}</h3>
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-500/20 px-3 py-1.5 rounded-full border border-emerald-500/20">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-white text-[9px] font-bold tracking-widest uppercase">Aktif</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-2">
                    <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Laba Bersih</p>
                    <p className="text-xl font-bold text-emerald-400">{formatCurrency(stats.netProfit)}</p>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-5 rounded-2xl space-y-2">
                    <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Transaksi</p>
                    <p className="text-xl font-bold text-white">{transactions.length}</p>
                  </div>
                </div>

                <button 
                  onClick={handleClosing}
                  disabled={isClosing}
                  className="w-full h-16 bg-white text-zinc-950 rounded-2xl font-bold tracking-[0.05em] shadow-xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {isClosing ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="h-5 w-5 border-2 border-zinc-950 border-t-transparent rounded-full" />
                  ) : (
                    <>
                      <CheckCircle2 size={22} strokeWidth={2.5} />
                      <span>TUTUP SHIFT</span>
                    </>
                  )}
                </button>
              </div>
              <div className="absolute top-0 right-0 h-64 w-64 bg-emerald-500/10 blur-[100px] rounded-full -mr-32 -mt-32" />
            </Card>

            {/* Insights */}
            <Card className="border border-zinc-100 shadow-sm py-8 px-6">
              <div className="flex items-start gap-5">
                <div className="h-12 w-12 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-950 shadow-sm flex-shrink-0">
                  <BarChart3 size={24} strokeWidth={1.5} />
                </div>
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-widest">Wawasan Harian</h4>
                  <p className="text-[13px] text-zinc-500 leading-relaxed font-medium">
                    Margin Anda saat ini berada di angka <span className="text-emerald-600 font-bold">24.5%</span>. Pendapatan terpantau stabil. Pastikan stok bahan baku siap untuk jam sibuk berikutnya.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div 
            key="history"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <Card className="p-8 border-zinc-200/60 shadow-sm">
              <div className="space-y-8">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Pilih Periode</label>
                <div className="flex flex-wrap gap-2">
                  {['7 Hari', '30 Hari', 'Bulan Ini'].map(p => (
                    <button 
                      key={p} 
                      onClick={() => setSelectedPeriod(p)}
                      className={cn(
                        "px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-tight transition-all border",
                        selectedPeriod === p 
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-md" 
                          : "bg-zinc-50 text-zinc-600 border-zinc-100 hover:border-zinc-300"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4 pt-8 border-t border-zinc-100">
                  <div className="space-y-3">
                    <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Tanggal Mulai</p>
                    <input type="date" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3.5 text-xs font-bold text-zinc-900 outline-none focus:border-zinc-950 focus:bg-white transition-all" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Tanggal Selesai</p>
                    <input type="date" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3.5 text-xs font-bold text-zinc-900 outline-none focus:border-zinc-950 focus:bg-white transition-all" />
                  </div>
                </div>
              </div>
            </Card>

            <div className="space-y-4">
              {formats.map((format) => {
                const Icon = format.icon;
                return (
                  <Card 
                    key={format.name}
                    onClick={() => handleExport(format.name)}
                    className="flex items-center justify-between hover:border-zinc-400 cursor-pointer group shadow-sm border-zinc-100 py-6 px-8 transition-all active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-6">
                      <div className={cn(
                        "h-14 w-14 rounded-2xl flex items-center justify-center border transition-all duration-300",
                        format.bg, format.color.replace('text-', 'border-')
                      )}>
                        <Icon className="h-6 w-6" strokeWidth={1.5} />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-sm font-bold text-zinc-900 tracking-tight uppercase">{format.name}</p>
                        <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-widest">Klik untuk Ekspor</p>
                      </div>
                    </div>
                    <ChevronRight className="text-zinc-200 group-hover:text-zinc-950 group-hover:translate-x-1 transition-all" />
                  </Card>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Card className="bg-zinc-50 border-zinc-200 p-10 text-center shadow-none mt-12">
        <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-[0.2em] mb-4">Akses Enterprise</h3>
        <p className="text-[11px] text-zinc-500 max-w-[260px] mx-auto leading-relaxed font-medium">Buka fitur analitik lengkap, pelaporan pajak otomatis, dan manajemen multi-lokasi.</p>
        <button 
          onClick={handleContactSales}
          className="mt-8 px-14 py-4 bg-zinc-950 text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Hubungi Sales
        </button>
      </Card>
    </PageContainer>
  );
}
