
'use client';

import { useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { formatTime, formatFullDate } from "@/lib/utils";
import { History as HistoryIcon, Activity, Search } from "lucide-react";
import { PageContainer, Card, SectionHeader } from "@/components/ui-elements";

export default function Logs() {
  const { logs } = useStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = useMemo(() => {
    if (!searchQuery) return logs;
    return logs.filter(log => 
      log.message.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [logs, searchQuery]);

  return (
    <PageContainer className="px-6">
      <header className="space-y-6">
        <SectionHeader title="Log Aktivitas" subtitle="Arsip Riwayat Sistem" icon={HistoryIcon} />
        
        <div className="relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-zinc-950 transition-colors" size={18} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari aktivitas sistem (misal: jual, restok)..."
            className="w-full h-14 bg-white border border-zinc-200 rounded-2xl pl-14 pr-6 text-xs font-semibold text-zinc-950 placeholder:text-zinc-300 outline-none focus:border-zinc-950 transition-all shadow-sm"
          />
        </div>
      </header>

      <div className="space-y-4">
        {filteredLogs.length > 0 ? (
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <Card key={log.id} className="py-6 px-6 hover:border-zinc-400 group transition-all shadow-sm border-zinc-100">
                <div className="flex items-start gap-5">
                  <div className="h-12 w-12 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-zinc-950 group-hover:text-white group-hover:border-zinc-950 transition-all shrink-0">
                    <Activity size={20} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0 space-y-3">
                    <p className="text-[13px] font-bold text-zinc-900 leading-tight uppercase tracking-tight">
                      {log.message}
                    </p>
                    <div className="flex items-center gap-4">
                      <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.2em] bg-zinc-100 px-2.5 py-1 rounded-md">SISTEM</span>
                      <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">
                        {formatFullDate(log.timestamp)} • {formatTime(log.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center space-y-6">
            <div className="h-24 w-24 bg-zinc-50 border border-zinc-100 rounded-full flex items-center justify-center">
              <HistoryIcon size={36} strokeWidth={1} className="text-zinc-200" />
            </div>
            <p className="text-xs font-bold text-zinc-300 uppercase tracking-[0.2em]">
              {searchQuery ? 'Hasil tidak ditemukan' : 'Tidak Ada Rekaman Aktivitas'}
            </p>
          </div>
        )}
      </div>
    </PageContainer>
  );
}
