import { Wrench, CheckCircle2 } from 'lucide-react';
import type { ParsedRequest } from '@/utils/matcher';
import type { Strings } from '@/i18n/translations';

interface ParsedSummaryProps {
  parsed: ParsedRequest;
  strings: Strings;
}

export function ParsedSummary({ parsed, strings }: ParsedSummaryProps) {
  const rows = [
    { label: strings.detectedSkill, value: parsed.skill },
    { label: strings.detectedLocation, value: parsed.location },
    { label: strings.detectedAvailability, value: parsed.availability },
  ];

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center gap-2 text-slate-500">
        <Wrench className="h-4 w-4" />
        <span className="text-xs font-semibold uppercase tracking-wide">
          {strings.processing}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {rows.map((r) => (
          <div
            key={r.label}
            className="rounded-xl bg-slate-50 px-3 py-2"
          >
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              {r.label}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-slate-800">
              {r.value ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  {r.value}
                </>
              ) : (
                <span className="text-slate-400">{strings.notDetected}</span>
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
