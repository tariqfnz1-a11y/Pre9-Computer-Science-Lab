import React from 'react';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { FeedbackState } from '../types/simulation';

interface FeedbackBannerProps {
  feedback: FeedbackState;
  onTryAgain?: () => void;
  onReset?: () => void;
}

export const FeedbackBanner: React.FC<FeedbackBannerProps> = ({
  feedback,
  onTryAgain,
  onReset,
}) => {
  if (feedback.status === 'idle') return null;

  const isCorrect = feedback.status === 'correct';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`mt-4 p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
        isCorrect
          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
          : 'bg-rose-50 border-rose-200 text-rose-950'
      }`}
    >
      <div className="flex items-start gap-2.5">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" />
        ) : (
          <XCircle className="w-5 h-5 text-rose-700 mt-0.5 shrink-0" />
        )}
        <div>
          <p className="text-sm font-semibold flex items-center gap-1.5">
            <span>{isCorrect ? 'Correct:' : 'Check Again:'}</span>
            <span>{feedback.title}</span>
          </p>
          <p className="text-sm mt-0.5 opacity-90">{feedback.message}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {!isCorrect && onTryAgain && (
          <button
            type="button"
            onClick={onTryAgain}
            className="px-3.5 py-2 text-xs font-semibold rounded-md bg-white border border-rose-300 text-rose-800 hover:bg-rose-100 transition-colors whitespace-nowrap min-h-[40px]"
          >
            Try Again
          </button>
        )}
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="px-3.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[40px]"
          >
            Reset Activity
          </button>
        )}
      </div>
    </div>
  );
};

export const InfoNote: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-sm text-slate-700">
    <Info className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" />
    <div>{children}</div>
  </div>
);
