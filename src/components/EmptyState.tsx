import { Film } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  message: string;
}

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
      <Film aria-hidden="true" className="mx-auto mb-3 h-10 w-10 text-cyan-300" />
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm text-slate-300">{message}</p>
    </div>
  );
}
