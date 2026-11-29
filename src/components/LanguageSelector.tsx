import { Globe } from 'lucide-react';
import type { Language } from '@/i18n/translations';
import { LANGUAGE_LABELS } from '@/i18n/translations';

interface LanguageSelectorProps {
  value: Language;
  onChange: (lang: Language) => void;
}

const LANGS: Language[] = ['en', 'kn', 'hi'];

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1.5 shadow-sm">
      <Globe className="ml-1 h-4 w-4 text-slate-400" />
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
            value === l
              ? 'bg-teal-600 text-white shadow'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {LANGUAGE_LABELS[l]}
        </button>
      ))}
    </div>
  );
}
