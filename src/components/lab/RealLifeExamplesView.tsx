import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Globe } from 'lucide-react';
import { ChapterId } from '../../types/simulation';
import { ExampleContext } from '../../types/learningLab';
import { REAL_LIFE_EXAMPLES } from '../../data/terminologyAndExamplesData';

interface RealLifeExamplesViewProps {
  chapterFilter: 'all' | ChapterId;
  reviewedIds: string[];
  onMarkReviewed: (id: string) => void;
}

const CONTEXTS: ('All' | ExampleContext)[] = [
  'All',
  'School',
  'Home',
  'Mobile Phones',
  'Computers',
  'Offices',
];

export const RealLifeExamplesView: React.FC<RealLifeExamplesViewProps> = ({
  chapterFilter,
  reviewedIds,
  onMarkReviewed,
}) => {
  const [selectedContext, setSelectedContext] = useState<'All' | ExampleContext>('All');
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const visibleExamples = useMemo(() => {
    return REAL_LIFE_EXAMPLES.filter((item) => {
      const chMatch = chapterFilter === 'all' || item.chapter === chapterFilter;
      const ctxMatch = selectedContext === 'All' || item.context === selectedContext;
      return chMatch && ctxMatch;
    });
  }, [chapterFilter, selectedContext]);

  const handleCheck = (id: string, isRight: boolean) => {
    setChecked((prev) => ({ ...prev, [id]: true }));
    if (isRight) {
      onMarkReviewed(id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Context Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <Globe className="w-5 h-5 text-sky-700" aria-hidden="true" />
              Everyday &amp; Real-Life Examples
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Connect syllabus concepts to school labs, homes, mobile phones, computers, and offices.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-600">
            Completed: {reviewedIds.length} / {REAL_LIFE_EXAMPLES.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by real-life context">
          {CONTEXTS.map((ctx) => (
            <button
              key={ctx}
              type="button"
              onClick={() => setSelectedContext(ctx)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors min-h-[40px] ${
                selectedContext === ctx
                  ? 'bg-sky-700 border-sky-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {ctx}
            </button>
          ))}
        </div>
      </div>

      {/* Examples Grid */}
      {visibleExamples.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
          No examples match the selected chapter and context filter. Try selecting &ldquo;All&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {visibleExamples.map((item) => {
            const chosen = choices[item.id] ?? '';
            const isChecked = Boolean(checked[item.id]);
            const isCorrect = isChecked && chosen === item.quickCheckAnswer;

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-sky-700">{item.context}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2 · p. 39'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.topic}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{item.scenario}</p>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">Concept Link: </span>
                    {item.explanation}
                  </div>
                </div>

                {/* Quick Interactive Probe */}
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <p className="text-xs font-bold text-slate-900">
                    Quick Check: {item.quickCheckPrompt}
                  </p>
                  <div className="space-y-1.5">
                    {item.quickCheckOptions.map((opt) => {
                      const picked = chosen === opt;
                      const rightOpt = opt === item.quickCheckAnswer;
                      let cls =
                        'bg-white border-slate-300 text-slate-800 hover:border-sky-600';
                      if (isChecked) {
                        if (rightOpt) {
                          cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                        } else if (picked && !rightOpt) {
                          cls = 'bg-rose-50 border-rose-400 text-rose-950';
                        } else {
                          cls = 'bg-white border-slate-200 text-slate-400';
                        }
                      } else if (picked) {
                        cls = 'bg-sky-50 border-sky-700 text-sky-950';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isChecked}
                          onClick={() =>
                            setChoices((prev) => ({ ...prev, [item.id]: opt }))
                          }
                          className={`w-full px-3 py-2 rounded-lg border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 min-h-[40px] ${cls}`}
                        >
                          <span>{opt}</span>
                          {isChecked && rightOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                          )}
                          {isChecked && picked && !rightOpt && (
                            <XCircle className="w-4 h-4 text-rose-700 shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    {isChecked ? (
                      <span
                        className={`text-xs font-semibold inline-flex items-center gap-1 ${
                          isCorrect ? 'text-emerald-800' : 'text-rose-800'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            Review Concept Link above
                          </>
                        )}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Select an answer</span>
                    )}

                    {!isChecked ? (
                      <button
                        type="button"
                        disabled={!chosen}
                        onClick={() =>
                          handleCheck(item.id, chosen === item.quickCheckAnswer)
                        }
                        className="px-3.5 py-1.5 text-xs font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-45 min-h-[38px]"
                      >
                        Check
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setChoices((p) => ({ ...p, [item.id]: '' }));
                          setChecked((p) => ({ ...p, [item.id]: false }));
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[38px]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        Retry
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
