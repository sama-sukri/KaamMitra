import { MapPin, IndianRupee, Clock, User, Phone, BadgeInfo, Users } from 'lucide-react';
import type { Job } from '@/data/jobs';
import type { Strings } from '@/i18n/translations';

interface JobCardProps {
  job: Job;
  index: number;
  total: number;
  strings: Strings;
  onInterested: () => void;
  onNext: () => void;
  onRepeat: () => void;
  onNextDisabled?: boolean;
}

export function JobCard({
  job,
  index,
  total,
  strings,
  onInterested,
  onNext,
  onRepeat,
  onNextDisabled,
}: JobCardProps) {
  const isEmployer = job.source === 'employer';
  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
          <BadgeInfo className="h-3.5 w-3.5" />
          {index + 1} / {total}
        </span>
        <span
          className={`text-xs font-medium ${
            isEmployer ? 'text-indigo-600' : 'text-amber-600'
          }`}
        >
          {isEmployer ? strings.postedLabel : strings.demoLabel}
        </span>
      </div>

      <h3 className="text-xl font-bold leading-snug text-slate-900">
        {job.title}
      </h3>

      <dl className="mt-4 space-y-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <MapPin className="h-5 w-5" />
          </span>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {strings.location}
            </dt>
            <dd className="text-base font-semibold text-slate-800">
              {job.area}, {job.location}
            </dd>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <IndianRupee className="h-5 w-5" />
          </span>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {strings.dailyWage}
            </dt>
            <dd className="text-base font-semibold text-slate-800">
              ₹{job.wage} <span className="text-sm font-normal text-slate-500">/ day</span>
            </dd>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <Clock className="h-5 w-5" />
          </span>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {strings.duration}
            </dt>
            <dd className="text-base font-semibold text-slate-800">
              {job.duration}
            </dd>
          </div>
        </div>

        {isEmployer && job.workersNeeded && (
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                {strings.workersNeeded}
              </dt>
              <dd className="text-base font-semibold text-slate-800">
                {job.workersNeeded}
              </dd>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <User className="h-5 w-5" />
          </span>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {strings.contact}
            </dt>
            <dd className="text-base font-semibold text-slate-800">
              {job.contactName} · <Phone className="inline h-4 w-4" /> {job.contactPhone}
            </dd>
          </div>
        </div>
      </dl>

      <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
        {job.description}
      </p>

      <div className="mt-6 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onInterested}
          className="flex flex-col items-center gap-1 rounded-2xl bg-emerald-600 px-3 py-3 text-sm font-bold text-white transition-all hover:bg-emerald-700 active:scale-95"
        >
          ✓
          <span>{strings.interested}</span>
        </button>
        <button
          type="button"
          onClick={onRepeat}
          className="flex flex-col items-center gap-1 rounded-2xl bg-amber-500 px-3 py-3 text-sm font-bold text-white transition-all hover:bg-amber-600 active:scale-95"
        >
          ↻
          <span>{strings.repeat}</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={onNextDisabled}
          className="flex flex-col items-center gap-1 rounded-2xl bg-slate-700 px-3 py-3 text-sm font-bold text-white transition-all hover:bg-slate-800 active:scale-95 disabled:opacity-40"
        >
          →
          <span>{strings.nextJob}</span>
        </button>
      </div>
    </div>
  );
}
