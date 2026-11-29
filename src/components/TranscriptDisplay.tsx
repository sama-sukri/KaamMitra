import { Quote } from 'lucide-react';

interface TranscriptDisplayProps {
  text: string;
  interim?: string;
  label: string;
}

export function TranscriptDisplay({ text, interim, label }: TranscriptDisplayProps) {
  if (!text && !interim) return null;
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-teal-100 bg-teal-50/60 p-4">
      <div className="flex items-start gap-2">
        <Quote className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-600">
            {label}
          </p>
          <p className="mt-1 text-lg font-medium leading-relaxed text-slate-800">
            {text}
            {interim && <span className="text-slate-400"> {interim}</span>}
          </p>
        </div>
      </div>
    </div>
  );
}
