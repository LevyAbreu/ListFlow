"use client";

interface ProgressBarProps {
  progresso: number;
  totalItens: number;
}

export default function ProgressBar({ progresso, totalItens }: ProgressBarProps) {
  return (
    <div className="hidden md:block w-48">
      <div className="flex justify-between text-[10px] font-black uppercase text-text-muted mb-1.5 tracking-tighter">
        <span>Progresso</span>
        <span>{Math.round(progresso)}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden border border-border">
        <div 
          className="h-full bg-accent transition-all duration-500 ease-out" 
          style={{ width: `${progresso}%` }}
        />
      </div>
    </div>
  );
}