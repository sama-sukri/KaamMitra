import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Search,
  RotateCcw,
  CheckCircle2,
  ArrowLeft,
  Briefcase,
  Users,
  IndianRupee,
  Clock,
  MapPin,
  Wrench,
} from 'lucide-react';

import {
  TRANSLATIONS,
  LANGUAGE_BCP47,
} from '@/i18n/translations';
import type { Language, Strings } from '@/i18n/translations';
import {
  useSpeechRecognition,
  useSpeechSynthesis,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
} from '@/hooks/useSpeech';
import {
  parsePosting,
  postingToSpeech,
  isPostingComplete,
} from '@/utils/matcher';
import type { ParsedPosting } from '@/utils/matcher';
import {
  DEMO_NOTICE,
  nextEmployerId,
  buildEmployerJob,
  type Job,
} from '@/data/jobs';

import { MicButton } from '@/components/MicButton';
import { TranscriptDisplay } from '@/components/TranscriptDisplay';
import { LanguageSelector } from '@/components/LanguageSelector';

type EmployerPhase = 'input' | 'review' | 'posted';

interface EmployerFlowProps {
  lang: Language;
  setLang: (l: Language) => void;
  employerJobs: Job[];
  onPostJob: (job: Job) => void;
  onBackHome: () => void;
}

export function EmployerFlow({
  lang,
  setLang,
  employerJobs,
  onPostJob,
  onBackHome,
}: EmployerFlowProps) {
  const t = useMemo(() => TRANSLATIONS[lang], [lang]);
  const bcp47 = LANGUAGE_BCP47[lang];

  const recognitionSupported = isSpeechRecognitionSupported();
  const ttsSupported = isSpeechSynthesisSupported();

  const [phase, setPhase] = useState<EmployerPhase>('input');
  const [transcript, setTranscript] = useState('');
  const [parsed, setParsed] = useState<ParsedPosting | null>(null);
  const [textInput, setTextInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [postedJob, setPostedJob] = useState<Job | null>(null);

  // Editable fields shown in review.
  const [editSkill, setEditSkill] = useState('');
  const [editArea, setEditArea] = useState('');
  const [editLocation, setEditLocation] = useState('Bengaluru');
  const [editWorkers, setEditWorkers] = useState('1');
  const [editDuration, setEditDuration] = useState('1 day');
  const [editWage, setEditWage] = useState('');
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');

  const { speak, cancel: cancelTTS } = useSpeechSynthesis(bcp47);

  const moveToReview = useCallback(
    (text: string) => {
      cancelTTS();
      const p = parsePosting(text);
      setParsed(p);
      setEditSkill(p.skill ?? '');
      setEditArea(p.area ?? '');
      setEditLocation(p.location ?? 'Bengaluru');
      setEditWorkers(String(p.workersNeeded ?? 1));
      setEditDuration(p.duration ?? '1 day');
      setEditWage(p.wage ? String(p.wage) : '');
      setPhase('review');
      if (ttsSupported) speak(postingToSpeech(p, bcp47));
    },
    [bcp47, cancelTTS, speak, ttsSupported],
  );

  // Use a ref so the speech recognition callback always calls the latest
  // moveToReview without being re-created (which would tear down the mic).
  const moveToReviewRef = useRef(moveToReview);
  useEffect(() => {
    moveToReviewRef.current = moveToReview;
  }, [moveToReview]);

  const handleResult = useCallback((finalText: string) => {
    setTranscript(finalText);
    setError(null);
    moveToReviewRef.current(finalText);
  }, []);

  const handleError = useCallback((err: string) => {
    if (err === 'not-allowed' || err === 'service-not-allowed') {
      setError('mic_error');
    } else if (err === 'no-speech') {
      setError('no_speech');
    } else {
      setError('mic_error');
    }
  }, []);

  const { listening, interimTranscript, start, stop } = useSpeechRecognition({
    lang: bcp47,
    onResult: handleResult,
    onError: handleError,
  });

  const handleMicClick = useCallback(() => {
    if (!recognitionSupported) return;
    setError(null);
    cancelTTS();
    if (listening) {
      stop();
    } else {
      setTranscript('');
      setParsed(null);
      start();
    }
  }, [recognitionSupported, listening, start, stop, cancelTTS]);

  const handleTextSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const text = textInput.trim();
      if (!text) return;
      setTranscript(text);
      setError(null);
      moveToReview(text);
    },
    [textInput, moveToReview],
  );

  const handleConfirmPost = useCallback(() => {
    const skill = editSkill.trim().toLowerCase();
    const wageNum = parseInt(editWage, 10);
    const workersNum = Math.max(1, parseInt(editWorkers, 10) || 1);
    if (!skill || !editLocation.trim() || !Number.isFinite(wageNum) || wageNum <= 0) {
      setError('missing_details');
      return;
    }
    const id = nextEmployerId([...employerJobs]);
    const job = buildEmployerJob(id, {
      skill,
      location: editLocation.trim() || 'Bengaluru',
      area: editArea.trim() || editLocation.trim() || 'Bengaluru',
      wage: wageNum,
      duration: editDuration.trim() || '1 day',
      workersNeeded: workersNum,
      contactName: editName.trim() || t.employerContactDefault,
      contactPhone: editPhone.trim() || t.employerContactDefault,
      description: transcript.trim() || `${skill} needed in ${editArea || editLocation}.`,
    });
    onPostJob(job);
    setPostedJob(job);
    setPhase('posted');
    if (ttsSupported) speak(jobToPostedSpeech(job, bcp47, t));
  }, [
    editSkill,
    editArea,
    editLocation,
    editWage,
    editWorkers,
    editDuration,
    editName,
    editPhone,
    transcript,
    employerJobs,
    onPostJob,
    bcp47,
    speak,
    ttsSupported,
    t,
  ]);

  const handlePostAnother = useCallback(() => {
    cancelTTS();
    setPhase('input');
    setTranscript('');
    setParsed(null);
    setTextInput('');
    setError(null);
    setPostedJob(null);
    setEditSkill('');
    setEditArea('');
    setEditWorkers('1');
    setEditDuration('1 day');
    setEditWage('');
    setEditName('');
    setEditPhone('');
  }, [cancelTTS]);

  const handleEditBack = useCallback(() => {
    cancelTTS();
    setPhase('input');
    setError(null);
  }, [cancelTTS]);

  const complete = parsed ? isPostingComplete(parsed) : false;
  const errorMessage = error ? t[errorKeyToField(error)] : null;

  return (
    <div className="flex flex-col gap-4">
      {/* Top bar with back + language */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.backHome}
        </button>
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-amber-500" />
          <span className="text-sm font-bold text-slate-700">{t.hireWorkers}</span>
        </div>
        <LanguageSelector value={lang} onChange={setLang} />
      </div>

      {/* Error / unsupported banners */}
      {errorMessage && error !== 'missing_details' && (
        <div className="mx-auto flex w-full max-w-md items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-semibold text-amber-800">{errorMessage}</p>
            <p className="mt-1 text-sm text-amber-700">{t.tryAgain}</p>
          </div>
        </div>
      )}

      {!recognitionSupported && phase === 'input' && (
        <div className="mx-auto w-full max-w-md rounded-2xl border border-blue-200 bg-blue-50 p-4">
          <p className="font-semibold text-blue-800">{t.micUnsupported}</p>
          <p className="mt-1 text-sm text-blue-700">{t.micUnsupportedHint}</p>
        </div>
      )}

      {/* INPUT PHASE */}
      {phase === 'input' && (
        <div className="flex flex-col items-center gap-6">
          <div className="mt-2">
            <MicButton
              listening={listening}
              disabled={!recognitionSupported}
              onClick={handleMicClick}
              label={t.speakToPost}
              listeningLabel={t.listening}
            />
          </div>

          {listening && (
            <p className="text-sm font-medium text-slate-500">
              {t.listeningHintEmployer}
            </p>
          )}

          <TranscriptDisplay
            text={transcript}
            interim={interimTranscript}
            label={t.transcript}
          />

          <p className="max-w-md rounded-xl bg-amber-50/70 px-4 py-2 text-center text-sm text-amber-700">
            {t.postExample}
          </p>

          <form onSubmit={handleTextSubmit} className="w-full max-w-md">
            <label className="mb-1 block text-sm font-semibold text-slate-600">
              {t.orTypeJob}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder={t.typeJobPlaceholder}
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-3 font-semibold text-white transition hover:bg-amber-600 active:scale-95"
              >
                <Search className="h-5 w-5" />
                <span className="hidden sm:inline">{t.postJob}</span>
              </button>
            </div>
          </form>

          <p className="rounded-full bg-amber-100/70 px-4 py-1.5 text-center text-xs font-medium text-amber-700">
            {DEMO_NOTICE}
          </p>
        </div>
      )}

      {/* REVIEW PHASE */}
      {phase === 'review' && (
        <div className="flex flex-col items-center gap-4">
          <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-1 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <h2 className="text-lg font-bold text-slate-900">{t.reviewPost}</h2>
            </div>
            <p className="mb-4 text-sm text-slate-500">{t.reviewPostDesc}</p>

            <TranscriptDisplay text={transcript} label={t.transcript} />

            {/* Detected summary (read-only) */}
            {parsed && (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                <DetectedChip icon={<Wrench className="h-3.5 w-3.5" />} label={t.detectedSkill} value={parsed.skill} strings={t} />
                <DetectedChip icon={<MapPin className="h-3.5 w-3.5" />} label={t.detectedLocation} value={parsed.area ?? parsed.location} strings={t} />
                <DetectedChip icon={<Users className="h-3.5 w-3.5" />} label={t.detectedWorkers} value={parsed.workersNeeded ? String(parsed.workersNeeded) : null} strings={t} />
                <DetectedChip icon={<Clock className="h-3.5 w-3.5" />} label={t.detectedDuration} value={parsed.duration} strings={t} />
                <DetectedChip icon={<IndianRupee className="h-3.5 w-3.5" />} label={t.detectedWage} value={parsed.wage ? String(parsed.wage) : null} strings={t} />
              </div>
            )}

            {!complete && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="text-sm font-semibold text-amber-800">{t.missingDetails}</p>
                  <p className="text-xs text-amber-700">{t.missingDetailsHint}</p>
                </div>
              </div>
            )}

            <p className="mt-4 text-xs font-medium text-slate-400">{t.editBeforePost}</p>

            {/* Editable fields */}
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label={t.detectedSkill}>
                <input className={inputCls} value={editSkill} onChange={(e) => setEditSkill(e.target.value)} placeholder="plumber" />
              </Field>
              <Field label={t.detectedLocation}>
                <input className={inputCls} value={editArea} onChange={(e) => setEditArea(e.target.value)} placeholder="Indiranagar" />
              </Field>
              <Field label={t.workersNeeded}>
                <input className={inputCls} type="number" min={1} value={editWorkers} onChange={(e) => setEditWorkers(e.target.value)} />
              </Field>
              <Field label={t.detectedDuration}>
                <input className={inputCls} value={editDuration} onChange={(e) => setEditDuration(e.target.value)} placeholder="2 days" />
              </Field>
              <Field label={t.detectedWage}>
                <input className={inputCls} type="number" min={1} value={editWage} onChange={(e) => setEditWage(e.target.value)} placeholder="800" />
              </Field>
              <Field label={t.contactNameLabel}>
                <input className={inputCls} value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Your name" />
              </Field>
              <Field label={t.contactPhoneLabel} full>
                <input className={inputCls} value={editPhone} onChange={(e) => setEditPhone(e.target.value)} placeholder="98XXX XXXXX" />
              </Field>
            </div>
            <p className="mt-2 text-xs text-slate-400">{t.contactHint}</p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleConfirmPost}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 font-bold text-white transition hover:bg-emerald-700 active:scale-95"
              >
                <CheckCircle2 className="h-5 w-5" />
                {t.confirmPost}
              </button>
              <button
                type="button"
                onClick={handleEditBack}
                className="flex items-center justify-center gap-2 rounded-2xl bg-slate-200 px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-300 active:scale-95"
              >
                <ArrowLeft className="h-5 w-5" />
                {t.editDetails}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POSTED PHASE */}
      {phase === 'posted' && (
        <div className="flex flex-col items-center gap-5 py-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900">{t.jobPosted}</h2>
            <p className="mx-auto mt-2 max-w-sm text-base text-slate-600">
              {t.jobPostedDesc}
            </p>
          </div>
          {postedJob && (
            <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
                {t.postedLabel}
              </p>
              <p className="mt-1 text-lg font-bold text-slate-900">{postedJob.title}</p>
              <p className="mt-1 text-sm text-slate-600">{postedJob.description}</p>
              <p className="mt-2 text-sm font-semibold text-slate-700">
                {postedJob.area}, {postedJob.location} · ₹{postedJob.wage}/day · {postedJob.duration}
              </p>
            </div>
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handlePostAnother}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-6 py-3 font-bold text-white transition hover:bg-amber-600 active:scale-95"
            >
              <RotateCcw className="h-5 w-5" />
              {t.postAnother}
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-300 active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
              {t.backHome}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const inputCls =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-800 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200';

function Field({
  label,
  full,
  children,
}: {
  label: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>
      {children}
    </label>
  );
}

function DetectedChip({
  icon,
  label,
  value,
  strings,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | null;
  strings: Strings;
}) {
  return (
    <div className="rounded-xl bg-slate-50 px-3 py-2">
      <p className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-slate-400">
        {icon}
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold text-slate-800">
        {value ? value : <span className="text-slate-400">{strings.notSpecified}</span>}
      </p>
    </div>
  );
}

function jobToPostedSpeech(job: Job, lang: string, t: Strings): string {
  const base = postingToSpeech(
    {
      skill: job.skill,
      location: job.location,
      area: job.area,
      workersNeeded: job.workersNeeded ?? 1,
      duration: job.duration,
      wage: job.wage,
      raw: '',
    },
    lang,
  );
  return `${t.jobPosted}. ${base}`;
}

function errorKeyToField(key: string): keyof Strings {
  switch (key) {
    case 'mic_error':
      return 'micError';
    case 'mic_unsupported':
      return 'micUnsupported';
    case 'no_speech':
      return 'speechNotRecognized';
    case 'missing_details':
      return 'missingDetails';
    default:
      return 'micError';
  }
}
