import { useCallback, useEffect, useRef, useState } from 'react';

// Minimal typings for the Web Speech Recognition API (not in lib.dom yet).
interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}
interface SpeechRecognitionResult {
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
  isFinal: boolean;
}
interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}
interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}
interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}
interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: SpeechRecognitionEvent) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEvent) => void) | null;
  onend: ((e: Event) => void) | null;
  onstart: ((e: Event) => void) | null;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

interface UseSpeechRecognitionOptions {
  lang: string;
  onResult?: (transcript: string) => void;
  onError?: (error: string) => void;
}

interface UseSpeechRecognitionReturn {
  supported: boolean;
  listening: boolean;
  interimTranscript: string;
  start: () => void;
  stop: () => void;
}

export function useSpeechRecognition(
  opts: UseSpeechRecognitionOptions,
): UseSpeechRecognitionReturn {
  const { lang, onResult, onError } = opts;
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalAccumulatorRef = useRef('');
  const autoStopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [listening, setListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const supported = isSpeechRecognitionSupported();

  // Keep latest callbacks without re-creating the recognition instance.
  const onResultRef = useRef(onResult);
  const onErrorRef = useRef(onError);
  useEffect(() => {
    onResultRef.current = onResult;
    onErrorRef.current = onError;
  }, [onResult, onError]);

  useEffect(() => {
    if (!supported) return;
    const Ctor = getRecognitionCtor()!;
    const recognition = new Ctor();
    // continuous: true keeps the mic open across brief pauses so longer
    // sentences like "I am a plumber looking for work near Bengaluru
    // tomorrow" are not cut off mid-sentence.
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.lang = lang;

    recognition.onresult = (e: SpeechRecognitionEvent) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        const alt = res[0];
        if (res.isFinal) {
          finalAccumulatorRef.current += alt.transcript + ' ';
        } else {
          interim += alt.transcript;
        }
      }
      setInterimTranscript(interim);

      const accumulated = finalAccumulatorRef.current.trim();
      if (accumulated) {
        // Clear any previous auto-stop timer and set a new one. This gives
        // the speaker a brief window to continue talking before we finalize.
        if (autoStopTimerRef.current) clearTimeout(autoStopTimerRef.current);
        autoStopTimerRef.current = setTimeout(() => {
          const text = finalAccumulatorRef.current.trim();
          finalAccumulatorRef.current = '';
          setInterimTranscript('');
          if (text) onResultRef.current?.(text);
          try {
            recognition.stop();
          } catch {
            // already stopped
          }
        }, 1500);
      }
    };
    recognition.onerror = (e: SpeechRecognitionErrorEvent) => {
      if (autoStopTimerRef.current) clearTimeout(autoStopTimerRef.current);
      finalAccumulatorRef.current = '';
      setListening(false);
      setInterimTranscript('');
      onErrorRef.current?.(e.error);
    };
    recognition.onend = () => {
      if (autoStopTimerRef.current) clearTimeout(autoStopTimerRef.current);
      // If there's accumulated text that hasn't been delivered yet (e.g. the
      // user or browser stopped before the auto-stop timer fired), deliver it
      // now so no speech is lost.
      const text = finalAccumulatorRef.current.trim();
      finalAccumulatorRef.current = '';
      setListening(false);
      setInterimTranscript('');
      if (text) onResultRef.current?.(text);
    };
    recognition.onstart = () => setListening(true);

    recognitionRef.current = recognition;
    return () => {
      if (autoStopTimerRef.current) clearTimeout(autoStopTimerRef.current);
      recognition.abort();
      recognitionRef.current = null;
    };
  }, [supported, lang]);

  const start = useCallback(() => {
    if (!recognitionRef.current) return;
    finalAccumulatorRef.current = '';
    setInterimTranscript('');
    try {
      recognitionRef.current.start();
    } catch {
      // start() throws if already started — ignore.
    }
  }, []);

  const stop = useCallback(() => {
    if (!recognitionRef.current) return;
    if (autoStopTimerRef.current) clearTimeout(autoStopTimerRef.current);
    // Deliver any accumulated final transcript before stopping.
    const text = finalAccumulatorRef.current.trim();
    finalAccumulatorRef.current = '';
    setInterimTranscript('');
    if (text) onResultRef.current?.(text);
    try {
      recognitionRef.current.stop();
    } catch {
      // ignore
    }
  }, []);

  return { supported, listening, interimTranscript, start, stop };
}

export function useSpeechSynthesis(lang: string) {
  const supported = isSpeechSynthesisSupported();
  const langRef = useRef(lang);
  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  const speak = useCallback((text: string) => {
    if (!supported || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langRef.current;
      utter.rate = 0.95;
      utter.pitch = 1;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore TTS failures
    }
  }, [supported]);

  const cancel = useCallback(() => {
    if (!supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }, [supported]);

  return { supported, speak, cancel };
}
