import { useCallback, useEffect, useMemo, useState } from 'react';
import { Handshake } from 'lucide-react';

import {
  SAMPLE_JOBS,
  DEMO_NOTICE,
  loadEmployerJobs,
  saveEmployerJobs,
  type Job,
} from '@/data/jobs';
import { TRANSLATIONS } from '@/i18n/translations';
import type { Language } from '@/i18n/translations';

import { LanguageSelector } from '@/components/LanguageSelector';
import { HomeScreen } from '@/components/HomeScreen';
import { WorkerFlow } from '@/components/WorkerFlow';
import { EmployerFlow } from '@/components/EmployerFlow';

type View = 'home' | 'worker' | 'employer';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [view, setView] = useState<View>('home');
  const [employerJobs, setEmployerJobs] = useState<Job[]>([]);

  const t = useMemo(() => TRANSLATIONS[lang], [lang]);

  // Load employer-posted jobs from localStorage on first render.
  useEffect(() => {
    setEmployerJobs(loadEmployerJobs());
  }, []);

  // Persist employer jobs whenever they change.
  useEffect(() => {
    saveEmployerJobs(employerJobs);
  }, [employerJobs]);

  // Shared job list = sample jobs + employer-posted jobs (employer jobs first
  // so freshly posted opportunities surface at the top of worker results when
  // scores tie).
  const sharedJobs = useMemo(
    () => [...employerJobs, ...SAMPLE_JOBS],
    [employerJobs],
  );

  const handlePostJob = useCallback((job: Job) => {
    setEmployerJobs((prev) => [job, ...prev]);
  }, []);

  const goHome = useCallback(() => setView('home'), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-slate-50 to-slate-100">
      {/* Header */}
      <header className="px-4 pt-6 pb-2">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3">
          <button
            type="button"
            onClick={goHome}
            className="flex items-center gap-2 transition hover:opacity-80"
            aria-label={t.appName}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-md">
              <Handshake className="h-6 w-6" />
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              {t.appName}
            </h1>
          </button>
          <p className="max-w-md text-center text-sm font-medium text-slate-600">
            {t.tagline}
          </p>
          {view === 'home' && (
            <div className="mt-1">
              <LanguageSelector value={lang} onChange={setLang} />
            </div>
          )}
        </div>
      </header>

      <main className="px-4 pb-16 pt-4">
        <div className="mx-auto max-w-2xl">
          {view === 'home' && (
            <HomeScreen
              strings={t}
              onSelectFindWork={() => setView('worker')}
              onSelectHireWorkers={() => setView('employer')}
            />
          )}

          {view === 'worker' && (
            <WorkerFlow
              lang={lang}
              sharedJobs={sharedJobs}
              onBackHome={goHome}
            />
          )}

          {view === 'employer' && (
            <EmployerFlow
              lang={lang}
              setLang={setLang}
              employerJobs={employerJobs}
              onPostJob={handlePostJob}
              onBackHome={goHome}
            />
          )}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white/70 py-4">
        <p className="text-center text-xs text-slate-400">
          {t.appName} · {DEMO_NOTICE}
        </p>
      </footer>
    </div>
  );
}
