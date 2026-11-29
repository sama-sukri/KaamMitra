import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  AlertTriangle,
  RotateCcw,
  Volume2,
  ArrowLeft,
} from 'lucide-react';

import {
  TRANSLATIONS,
  LANGUAGE_BCP47,
} from '@/i18n/translations';
import type { Language } from '@/i18n/translations';
import {
  useSpeechRecognition,
  useSpeechSynthesis,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
} from '@/hooks/useSpeech';
import { parseRequest, matchJobs, jobToSpeech } from '@/utils/matcher';
import type { ParsedRequest } from '@/utils/matcher';
import type { Job } from '@/data/jobs';

import { MicButton } from '@/components/MicButton';
import { JobCard } from '@/components/JobCard';
import { TranscriptDisplay } from '@/components/TranscriptDisplay';
import { ParsedSummary } from '@/components/ParsedSummary';

type WorkerPhase = 'input' | 'searching' | 'results' | 'confirmed';

interface WorkerFlowProps {
  lang: Language;
  sharedJobs: Job[];
  onBackHome: () => void;
}

export function WorkerFlow({ lang, sharedJobs, onBackHome }: WorkerFlowProps) {
  const t = useMemo(() => TRANSLATIONS[lang], [lang]);
  const bcp47 = LANGUAGE_BCP47[lang];

  const recognitionSupported = isSpeechRecognitionSupported();
  const ttsSupported = isSpeechSynthesisSupported();

  const [phase, setPhase] = useState<WorkerPhase>('input');
  const [transcript, setTranscript] = useState('');
  const [parsed, setParsed] = useState<ParsedRequest | null>(null);
  const [matches, setMatches] = useState<Job[]>([]);
  const [jobIndex, setJobIndex] = useState(0);
  const [confirmedJob, setConfirmedJob] = useState<Job | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');

  const { speak, cancel: cancelTTS } = useSpeechSynthesis(bcp47);

  const runSearch = useCallback(
    (text: string) => {
      cancelTTS();
      const p = parseRequest(text);
      setParsed(p);
      setPhase('searching');
      setTimeout(() => {
        const { jobs } = matchJobs(p, sharedJobs);
        setMatches(jobs);
        setJobIndex(0);
        if (jobs.length > 0) {
          setPhase('results');
          if (ttsSupported) speak(jobToSpeech(jobs[0], bcp47));
        } else {
          setPhase('input');
          setError('no_jobs');
        }
      }, 900);
    },
    [sharedJobs, bcp47, cancelTTS, speak, ttsSupported],
  );

  // Use a ref so the speech recognition callback always calls the latest
  // runSearch without being re-created (which would tear down the mic).
  const runSearchRef = useRef(runSearch);
  useEffect(() => {
    runSearchRef.current = runSearch;
  }, [runSearch]);

  const handleResult = useCallback((finalText: string) => {
    setTranscript(finalText);
    setError(null);
    runSearchRef.current(finalText);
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
      setMatches([]);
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
      runSearch(text);
    },
    [textInput, runSearch],
  );

  const handleInterested = useCallback(() => {
    cancelTTS();
    const job = matches[jobIndex];
    if (job) {
      setConfirmedJob(job);
      setPhase('confirmed');
    }
  }, [matches, jobIndex, cancelTTS]);

  const handleNextJob = useCallback(() => {
    cancelTTS();
    setJobIndex((i) => {
      const next = (i + 1) % matches.length;
      if (ttsSupported) speak(jobToSpeech(matches[next], bcp47));
      return next;
    });
  }, [matches, ttsSupported, speak, cancelTTS]);

  const handleRepeat = useCallback(() => {
    const job = matches[jobIndex];
    if (job && ttsSupported) speak(jobToSpeech(job, bcp47));
  }, [matches, jobIndex, ttsSupported, speak]);

  const handleStartOver = useCallback(() => {
    cancelTTS();
    setPhase('input');
    setTranscript('');
    setParsed(null);
    setMatches([]);
    setJobIndex(0);
    setConfirmedJob(null);
    setError(null);
    setTextInput('');
  }, [cancelTTS]);

  const errorMessage = error ? t[errorKeyToField(error)] : null;

  return (
    <div className="flex flex-col gap-4">
      {/* Back bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.backHome}
        </button>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700">
          <Search className="h-4 w-4" />
          {t.findWork}
        </span>
        <span className="w-20" />
      </div>

      {/* Error banner */}
      {errorMessage && error !== 'no_jobs' && (
        <div className="mx-auto flex w-full max-w-md items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-semibold text-amber-800">{errorMessage}</p>
            <p className="mt-1 text-sm text-amber-700">
              {error === 'mic_unsupported'
                ? t.micUnsupportedHint
                : t.tryAgain}
            </p>
          </div>
        </div>
      )}

      {/* Unsupported notice */}
      {!recognitionSupported && phase === 'input' && (
        <div className="mx-auto w-full max-w-md rounded-2xl border border-blue-200 bg-blue-50 p-4">
          <p className="font-semibold text-blue-800">{t.micUnsupported}</p>
          <p className="mt-1 text-sm text-blue-700">{t.micUnsupportedHint}</p>
        </div>
      )}

      {/* INPUT PHASE */}
      {phase === 'input' && (
        <div className="flex flex-col items-center gap-6">
          <div className="mt-4">
            <MicButton
              listening={listening}
              disabled={!recognitionSupported}
              onClick={handleMicClick}
              label={t.speakToFind}
              listeningLabel={t.listening}
            />
          </div>

          {listening && (
            <p className="text-sm font-medium text-slate-500">
              {t.listeningHint}
            </p>
          )}

          <TranscriptDisplay
            text={transcript}
            interim={interimTranscript}
            label={t.transcript}
          />

          {error === 'no_jobs' && parsed && (
            <div className="mx-auto max-w-md rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center">
              <p className="font-semibold text-rose-700">{t.noJobs}</p>
              <p className="mt-1 text-sm text-rose-600">{t.noJobsHint}</p>
            </div>
          )}

          {/* Text fallback */}
          <form onSubmit={handleTextSubmit} className="w-full max-w-md">
            <label className="mb-1 block text-sm font-semibold text-slate-600">
              {t.orType}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder={t.typePlaceholder}
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-3 font-semibold text-white transition hover:bg-teal-700 active:scale-95"
              >
                <Search className="h-5 w-5" />
                <span className="hidden sm:inline">{t.findWork}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SEARCHING PHASE */}
      {phase === 'searching' && (
        <div className="flex flex-col items-center gap-4 py-10">
          <div className="flex h-16 w-16 animate-spin items-center justify-center rounded-full border-4 border-teal-200 border-t-teal-600" />
          <p className="text-lg font-semibold text-slate-700">{t.searching}</p>
          {parsed && <ParsedSummary parsed={parsed} strings={t} />}
        </div>
      )}

      {/* RESULTS PHASE */}
      {phase === 'results' && matches.length > 0 && (
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1.5 text-sm font-semibold text-teal-700">
            <span>
              {matches.length} {t.xJobsFound}
            </span>
            {ttsSupported && <Volume2 className="h-4 w-4" aria-label={t.repeat} />}
          </div>
          <TranscriptDisplay text={transcript} label={t.transcript} />
          {parsed && <ParsedSummary parsed={parsed} strings={t} />}
          <JobCard
            job={matches[jobIndex]}
            index={jobIndex}
            total={matches.length}
            strings={t}
            onInterested={handleInterested}
            onNext={handleNextJob}
            onRepeat={handleRepeat}
            onNextDisabled={matches.length <= 1}
          />
          <button
            type="button"
            onClick={handleStartOver}
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            {t.startOver}
          </button>
        </div>
      )}

      {/* CONFIRMED PHASE */}
      {phase === 'confirmed' && (
        <div className="flex flex-col items-center gap-5 py-8">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <span className="text-4xl">🤝</span>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900">
              {t.interestConfirmed}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-base text-slate-600">
              {t.interestConfirmedDesc}
            </p>
          </div>
          {confirmedJob && (
            <p className="rounded-xl bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
              {confirmedJob.title}
            </p>
          )}
          <button
            type="button"
            onClick={handleStartOver}
            className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-6 py-3 font-bold text-white transition hover:bg-teal-700 active:scale-95"
          >
            <RotateCcw className="h-5 w-5" />
            {t.startOver}
          </button>
        </div>
      )}
    </div>
  );
}

function errorKeyToField(key: string): keyof typeof TRANSLATIONS['en'] {
  switch (key) {
    case 'mic_error':
      return 'micError';
    case 'mic_unsupported':
      return 'micUnsupported';
    case 'no_speech':
      return 'speechNotRecognized';
    case 'no_jobs':
      return 'noJobs';
    default:
      return 'micError';
  }
}
