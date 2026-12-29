import { Info } from 'lucide-react';

export function DemoNotice({ message, tone = 'yellow', className = '' }) {
  const toneClasses = {
    yellow: 'bg-soft-yellow/80 border-[#F0D98A] text-[#5F4607]',
    lavender: 'bg-lavender/80 border-[#CFC5FF] text-deep-purple',
    peach: 'bg-peach/80 border-[#F1C9B8] text-[#6B332F]',
  };

  return (
    <div
      className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm leading-relaxed ${
        toneClasses[tone] || toneClasses.yellow
      } ${className}`}
      role="note"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p className="font-medium">{message}</p>
    </div>
  );
}
