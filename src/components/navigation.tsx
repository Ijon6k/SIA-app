
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Receipt, Box, History, PieChart } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: Home, label: 'Beranda', path: '/' },
  { icon: Receipt, label: 'Kasir', path: '/transactions' },
  { icon: Box, label: 'Stok', path: '/inventory' },
  { icon: History, label: 'Log', path: '/logs' },
  { icon: PieChart, label: 'Laporan', path: '/reports' },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 pb-safe px-4 md:px-8 mb-6">
      <div className="max-w-md mx-auto bg-white border border-zinc-200 shadow-[0_8px_32px_rgba(0,0,0,0.1)] rounded-[2rem] flex items-center justify-around py-3 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "relative flex flex-col items-center justify-center py-1 transition-all duration-300 flex-1",
                isActive ? "text-emerald-600" : "text-zinc-400 hover:text-zinc-600"
              )}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} className={cn("transition-all duration-300 mb-1", isActive ? "scale-110" : "scale-100")} />
              <span className={cn(
                "text-[9px] font-bold uppercase tracking-widest transition-all duration-300",
                isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 h-0 overflow-hidden"
              )}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-active-pill"
                  className="absolute -bottom-1 h-1 w-1 bg-emerald-600 rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
