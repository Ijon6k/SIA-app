
import React from 'react';
import { cn } from "@/lib/utils";

// Card Component
export const Card = ({ children, className, variant = 'default', onClick }: { children: React.ReactNode, className?: string, variant?: 'default' | 'dark' | 'glass' | 'outline', onClick?: () => void }) => {
  const variants = {
    default: "bg-white border border-zinc-200/60 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)]",
    dark: "bg-zinc-900 text-white shadow-xl shadow-zinc-200/10",
    glass: "bg-white border border-zinc-200 shadow-sm",
    outline: "bg-transparent border border-zinc-200"
  };
  
  return (
    <div 
      onClick={onClick}
      className={cn(
        "rounded-2xl p-4 md:p-6 transition-all duration-300", 
        variants[variant as keyof typeof variants], 
        onClick && "cursor-pointer active:scale-[0.98]",
        className
      )}
    >
      {children}
    </div>
  );
};

// Section Header
export const SectionHeader = ({ title, subtitle, icon: Icon }: { title: string, subtitle?: string, icon?: any }) => (
  <div className="flex items-center justify-between mb-6 px-1">
    <div className="space-y-1 pr-2">
      <h2 className="text-xl font-bold text-zinc-900 tracking-tight leading-tight break-words">{title}</h2>
      {subtitle && <p className="text-[10px] md:text-xs font-medium text-zinc-400 leading-tight line-clamp-1">{subtitle}</p>}
    </div>
    {Icon && (
      <div className="h-10 w-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-600 flex-shrink-0">
        <Icon size={20} strokeWidth={1.5} />
      </div>
    )}
  </div>
);

// Tab Button
export const TabButton = ({ active, onClick, label, icon: Icon }: { active: boolean, onClick: () => void, label: string, icon?: any }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex-1 py-3 rounded-xl text-[10px] md:text-[11px] font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2",
      active 
        ? "bg-white text-zinc-900 shadow-sm" 
        : "text-zinc-400 hover:text-zinc-600"
    )}
  >
    {Icon && <Icon size={14} strokeWidth={2} />}
    <span className="truncate">{label}</span>
  </button>
);

// Input Group
export const InputGroup = ({ label, children, error }: { label: string, children: React.ReactNode, error?: string }) => (
  <div className="space-y-2">
    <label className="text-xs font-semibold text-zinc-500 ml-1">{label}</label>
    <div className="w-full">{children}</div>
    {error && <p className="text-xs font-medium text-rose-500 ml-1">{error}</p>}
  </div>
);

// Main Layout Container
export const PageContainer = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("w-full max-w-screen-xl mx-auto space-y-6 pb-32 pt-6 px-4 md:px-8", className)}>
    {children}
  </div>
);
