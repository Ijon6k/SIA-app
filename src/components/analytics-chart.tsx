
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { formatCurrency } from '@/lib/utils';

interface DataPoint {
  label: string;
  income: number;
  expense: number;
}

export const AnalyticsChart = ({ data }: { data: DataPoint[] }) => {
  const maxVal = Math.max(...data.map(d => Math.max(d.income, d.expense)), 100000);

  const formatYAxis = (val: number) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}jt`;
    if (val >= 1000) return `${(val / 1000).toFixed(0)}rb`;
    return val;
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Legend & Stats Overview */}
      <div className="flex items-center justify-between px-6 mb-4">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
            <span className="text-[9px] font-bold text-zinc-900 uppercase tracking-widest">Masuk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]" />
            <span className="text-[9px] font-bold text-rose-600 uppercase tracking-widest">Keluar</span>
          </div>
        </div>
        <div className="text-[9px] font-bold text-zinc-300 uppercase tracking-widest truncate">
          S: {formatYAxis(maxVal)}
        </div>
      </div>

      {/* Main Chart Container */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 relative flex items-end pl-10 pr-4">
          {/* Y-Axis Labels */}
          <div className="absolute left-0 inset-y-0 flex flex-col justify-between text-[8px] font-bold text-zinc-300 pointer-events-none pr-4 text-right w-10 py-1">
            <span>{formatYAxis(maxVal)}</span>
            <span>{formatYAxis(maxVal / 2)}</span>
            <span>0</span>
          </div>

          {/* Horizontal Grid Lines */}
          <div className="absolute inset-0 left-10 right-4 flex flex-col justify-between pointer-events-none py-1">
            {[0, 1, 2].map((_, i) => (
              <div key={i} className="w-full border-t border-zinc-100/80" />
            ))}
          </div>

          {/* Bars Container */}
          <div className="flex-1 h-full flex items-end justify-around gap-1 relative z-10">
            {data.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                {/* Hover Tooltip */}
                <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center gap-1 pointer-events-none z-30">
                  <span className="text-[7px] font-bold text-emerald-600 bg-white border border-emerald-100 px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
                    +{formatYAxis(d.income)}
                  </span>
                  <span className="text-[7px] font-bold text-rose-600 bg-white border border-rose-100 px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
                    -{formatYAxis(d.expense)}
                  </span>
                </div>

                <div className="w-full flex items-end justify-center gap-[2px] h-[95%] max-w-[32px]">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.income / maxVal) * 100}%` }}
                    className="w-1/2 bg-emerald-500 rounded-t-sm shadow-sm group-hover:bg-emerald-600 transition-colors"
                  />
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.expense / maxVal) * 100}%` }}
                    className="w-1/2 bg-rose-500 rounded-t-sm shadow-sm group-hover:bg-rose-600 transition-colors"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* X-Axis Day Labels (Separated) */}
        <div className="h-8 flex items-center pl-10 pr-4 mt-2">
          <div className="flex-1 flex justify-around">
            {data.map((d, i) => (
              <div key={i} className="flex-1 text-center">
                <span className="text-[8px] md:text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
                  {d.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
