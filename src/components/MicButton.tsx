import { Mic, Square } from 'lucide-react';

interface MicButtonProps {
  listening: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
  listeningLabel: string;
}

export function MicButton({
  listening,
  disabled,
  onClick,
  label,
  listeningLabel,
}: MicButtonProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={listening ? listeningLabel : label}
        className={`relative flex h-36 w-36 items-center justify-center rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2 ${
          listening
            ? 'bg-red-500 text-white focus:ring-red-300 scale-105'
            : 'bg-teal-600 text-white hover:bg-teal-700 focus:ring-teal-300 hover:scale-105 shadow-lg shadow-teal-600/30'
        } ${disabled ? 'opacity-40 cursor-not-allowed hover:scale-100' : ''}`}
      >
        {listening && (
          <>
            <span className="absolute inset-0 animate-ping rounded-full bg-red-400 opacity-60" />
            <span className="absolute -inset-2 animate-pulse rounded-full border-2 border-red-300 opacity-50" />
          </>
        )}
        <span className="relative z-10">
          {listening ? (
            <Square className="h-12 w-12" fill="currentColor" />
          ) : (
            <Mic className="h-14 w-14" />
          )}
        </span>
      </button>
      <p
        className={`text-lg font-semibold ${
          listening ? 'text-red-600' : 'text-slate-700'
        }`}
      >
        {listening ? listeningLabel : label}
      </p>
    </div>
  );
}
