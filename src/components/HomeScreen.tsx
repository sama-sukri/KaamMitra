import { Search, Briefcase } from 'lucide-react';
import type { Strings } from '@/i18n/translations';

interface HomeScreenProps {
  strings: Strings;
  onSelectFindWork: () => void;
  onSelectHireWorkers: () => void;
}

export function HomeScreen({
  strings,
  onSelectFindWork,
  onSelectHireWorkers,
}: HomeScreenProps) {
  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <p className="text-lg font-semibold text-slate-600">{strings.homeIntro}</p>

      <div className="grid w-full max-w-md grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Find Work */}
        <button
          type="button"
          onClick={onSelectFindWork}
          className="group flex flex-col items-center gap-3 rounded-3xl border-2 border-teal-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-teal-500 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-teal-200 active:scale-95"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-md transition-transform group-hover:scale-110">
            <Search className="h-8 w-8" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {strings.findWork}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{strings.findWorkDesc}</p>
          </div>
        </button>

        {/* Hire Workers */}
        <button
          type="button"
          onClick={onSelectHireWorkers}
          className="group flex flex-col items-center gap-3 rounded-3xl border-2 border-amber-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-amber-200 active:scale-95"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-md transition-transform group-hover:scale-110">
            <Briefcase className="h-8 w-8" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {strings.hireWorkers}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{strings.hireWorkersDesc}</p>
          </div>
        </button>
      </div>
    </div>
  );
}
