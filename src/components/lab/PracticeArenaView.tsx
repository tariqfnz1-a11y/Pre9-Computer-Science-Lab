import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Eye,
  EyeOff,
} from 'lucide-react';
import { ChapterId } from '../../types/simulation';
import { DifficultyLevel, LabProgressState } from '../../types/learningLab';
import {
  BLANK_BANK,
  MCQ_BANK,
  SHORT_QUESTIONS_BANK,
  TRUE_FALSE_BANK,
} from '../../data/questionBankData';

export type PracticeCategory = 'mcqs' | 'blanks' | 'truefalse' | 'shortquestions';

interface PracticeArenaViewProps {
  category: PracticeCategory;
  chapterFilter: 'all' | ChapterId;
  progress: LabProgressState;
  onRecordMcq: (id: string, isCorrect: boolean) => void;
  onRecordBlank: (id: string, isCorrect: boolean) => void;
  onRecordTf: (id: string, isCorrect: boolean) => void;
  onToggleShortReviewed: (id: string) => void;
  onResetCategory: (category: PracticeCategory) => void;
}

export const PracticeArenaView: React.FC<PracticeArenaViewProps> = ({
  category,
  chapterFilter,
  progress,
  onRecordMcq,
  onRecordBlank,
  onRecordTf,
  onToggleShortReviewed,
  onResetCategory,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | DifficultyLevel>('All');

  // Local interactive states per session
  const [mcqDrafts, setMcqDrafts] = useState<Record<string, number>>({});
  const [mcqChecked, setMcqChecked] = useState<Record<string, boolean>>({});

  const [blankInputs, setBlankInputs] = useState<Record<string, string>>({});
  const [blankChecked, setBlankChecked] = useState<Record<string, boolean>>({});

  const [tfDrafts, setTfDrafts] = useState<Record<string, boolean>>({});
  const [tfChecked, setTfChecked] = useState<Record<string, boolean>>({});

  const [shortDrafts, setShortDrafts] = useState<Record<string, string>>({});
  const [shortRevealed, setShortRevealed] = useState<Record<string, boolean>>({});

  const filterItem = (ch: ChapterId, diff: DifficultyLevel) =>
    (chapterFilter === 'all' || ch === chapterFilter) &&
    (difficultyFilter === 'All' || diff === difficultyFilter);

  const visibleMcqs = useMemo(
    () => MCQ_BANK.filter((q) => filterItem(q.chapter, q.difficulty)),
    [chapterFilter, difficultyFilter]
  );
  const visibleBlanks = useMemo(
    () => BLANK_BANK.filter((q) => filterItem(q.chapter, q.difficulty)),
    [chapterFilter, difficultyFilter]
  );
  const visibleTf = useMemo(
    () => TRUE_FALSE_BANK.filter((q) => filterItem(q.chapter, q.difficulty)),
    [chapterFilter, difficultyFilter]
  );
  const visibleShorts = useMemo(
    () => SHORT_QUESTIONS_BANK.filter((q) => filterItem(q.chapter, q.difficulty)),
    [chapterFilter, difficultyFilter]
  );

  const handleResetAllInView = () => {
    if (category === 'mcqs') {
      setMcqDrafts({});
      setMcqChecked({});
    } else if (category === 'blanks') {
      setBlankInputs({});
      setBlankChecked({});
    } else if (category === 'truefalse') {
      setTfDrafts({});
      setTfChecked({});
    } else {
      setShortDrafts({});
      setShortRevealed({});
    }
    onResetCategory(category);
  };

  const categoryTitle: Record<PracticeCategory, string> = {
    mcqs: 'MCQ Practice (Multiple Choice)',
    blanks: 'Fill in the Blanks',
    truefalse: 'True / False Concept Checks',
    shortquestions: 'Short Questions & Marking Guide',
  };

  // Summary calculation
  const scoreSummary = (() => {
    if (category === 'mcqs') {
      const answered = visibleMcqs.filter((q) => q.id in progress.mcqResults).length;
      const correct = visibleMcqs.filter((q) => progress.mcqResults[q.id] === true).length;
      return `${correct} / ${visibleMcqs.length} correct (${answered} answered)`;
    }
    if (category === 'blanks') {
      const answered = visibleBlanks.filter((q) => q.id in progress.blankResults).length;
      const correct = visibleBlanks.filter((q) => progress.blankResults[q.id] === true).length;
      return `${correct} / ${visibleBlanks.length} correct (${answered} answered)`;
    }
    if (category === 'truefalse') {
      const answered = visibleTf.filter((q) => q.id in progress.tfResults).length;
      const correct = visibleTf.filter((q) => progress.tfResults[q.id] === true).length;
      return `${correct} / ${visibleTf.length} correct (${answered} answered)`;
    }
    const reviewed = visibleShorts.filter((q) =>
      progress.shortReviewedIds.includes(q.id)
    ).length;
    return `${reviewed} / ${visibleShorts.length} reviewed`;
  })();

  return (
    <div className="space-y-5">
      {/* Control Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {categoryTitle[category]}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-mono tabular-nums">
              Progress: {scoreSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200"
              role="group"
              aria-label="Filter by difficulty"
            >
              {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md min-h-[36px] ${
                    difficultyFilter === diff
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetAllInView}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Section
            </button>
          </div>
        </div>
      </div>

      {/* A. MCQs */}
      {category === 'mcqs' && (
        <div className="space-y-4">
          {visibleMcqs.map((q, index) => {
            const chosenIdx = mcqDrafts[q.id];
            const isChecked = Boolean(mcqChecked[q.id]) || q.id in progress.mcqResults;
            const recordedOk = progress.mcqResults[q.id];

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Q{index + 1} · {q.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2 · p. 39'} ·{' '}
                    {q.topic}
                  </span>
                  <span>
                    {q.questionType} · {q.difficulty}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                  {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosenIdx === optIdx;
                    const isRightOpt = optIdx === q.correctIndex;
                    let cls =
                      'bg-slate-50 border-slate-200 text-slate-800 hover:border-sky-600 hover:bg-sky-50';
                    if (isChecked) {
                      if (isRightOpt) {
                        cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                      } else if (isPicked && !isRightOpt) {
                        cls = 'bg-rose-50 border-rose-400 text-rose-950';
                      } else {
                        cls = 'bg-white border-slate-200 text-slate-400';
                      }
                    } else if (isPicked) {
                      cls = 'bg-sky-50 border-sky-700 text-sky-950';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isChecked}
                        onClick={() => {
                          setMcqDrafts((p) => ({ ...p, [q.id]: optIdx }));
                          setMcqChecked((p) => ({ ...p, [q.id]: true }));
                          onRecordMcq(q.id, optIdx === q.correctIndex);
                        }}
                        className={`p-3 rounded-lg border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 min-h-[46px] ${cls}`}
                      >
                        <span>
                          <span className="font-mono font-bold mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          {opt}
                        </span>
                        {isChecked && isRightOpt && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                        )}
                        {isChecked && isPicked && !isRightOpt && (
                          <XCircle className="w-4 h-4 text-rose-700 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isChecked && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      recordedOk
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="font-semibold flex items-center gap-1.5">
                        {recordedOk ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            Answer: {String.fromCharCode(65 + q.correctIndex)}.{' '}
                            {q.options[q.correctIndex]}
                          </>
                        )}
                      </p>
                      <p className="text-slate-700">{q.explanation}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMcqDrafts((p) => {
                          const next = { ...p };
                          delete next[q.id];
                          return next;
                        });
                        setMcqChecked((p) => ({ ...p, [q.id]: false }));
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 self-start sm:self-center shrink-0 min-h-[36px]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Retry
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* B. FILL IN THE BLANKS */}
      {category === 'blanks' && (
        <div className="space-y-4">
          {visibleBlanks.map((q, index) => {
            const val = blankInputs[q.id] ?? '';
            const isChecked = Boolean(blankChecked[q.id]);
            const normalized = val.trim().toLowerCase().replace(/\s+/g, ' ');
            const isRight = q.acceptedVariations.some(
              (v) => v.toLowerCase() === normalized
            );

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Q{index + 1} · {q.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2 · p. 39'} ·{' '}
                    {q.topic}
                  </span>
                  <span>{q.difficulty}</span>
                </div>

                <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                  {q.promptBefore ? `${q.promptBefore} ` : ''}
                  <span className="font-mono font-bold text-sky-700 underline underline-offset-4">
                    {val.trim() || '________'}
                  </span>
                  {q.promptAfter ? ` ${q.promptAfter}` : ''}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <input
                    type="text"
                    disabled={isChecked}
                    value={val}
                    onChange={(e) =>
                      setBlankInputs((p) => ({ ...p, [q.id]: e.target.value }))
                    }
                    placeholder="Type missing word or value..."
                    aria-label={`Blank question ${index + 1}`}
                    className="w-full sm:w-80 px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 min-h-[42px]"
                  />
                  {!isChecked ? (
                    <button
                      type="button"
                      disabled={!val.trim()}
                      onClick={() => {
                        setBlankChecked((p) => ({ ...p, [q.id]: true }));
                        onRecordBlank(q.id, isRight);
                      }}
                      className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-45 min-h-[42px]"
                    >
                      Check Blank
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setBlankInputs((p) => ({ ...p, [q.id]: '' }));
                        setBlankChecked((p) => ({ ...p, [q.id]: false }));
                      }}
                      className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Retry
                    </button>
                  )}
                </div>

                {isChecked && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs sm:text-sm space-y-1 ${
                      isRight
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <p className="font-semibold flex items-center gap-1.5">
                      {isRight ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          Correct ({q.answer})
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          Expected Answer: {q.answer}
                        </>
                      )}
                    </p>
                    <p className="text-slate-700">{q.explanation}</p>
                    {q.acceptedVariations.length > 1 && (
                      <p className="text-xs text-slate-600">
                        Accepted variations: {q.acceptedVariations.join(' / ')}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* C. TRUE / FALSE */}
      {category === 'truefalse' && (
        <div className="space-y-4">
          {visibleTf.map((q, index) => {
            const chosen = tfDrafts[q.id];
            const isChecked = Boolean(tfChecked[q.id]);
            const isRight = chosen === q.isTrue;

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Statement {index + 1} ·{' '}
                    {q.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2 · p. 39'} · {q.topic}
                  </span>
                  <span>{q.difficulty}</span>
                </div>

                <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                  {q.statement}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  {[true, false].map((val) => {
                    const label = val ? 'True' : 'False';
                    const isPicked = chosen === val;
                    let cls =
                      'bg-slate-50 border-slate-300 text-slate-800 hover:border-sky-600';
                    if (isChecked) {
                      if (val === q.isTrue) {
                        cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                      } else if (isPicked && val !== q.isTrue) {
                        cls = 'bg-rose-50 border-rose-400 text-rose-950';
                      } else {
                        cls = 'bg-white border-slate-200 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={label}
                        type="button"
                        disabled={isChecked}
                        onClick={() => {
                          setTfDrafts((p) => ({ ...p, [q.id]: val }));
                          setTfChecked((p) => ({ ...p, [q.id]: true }));
                          onRecordTf(q.id, val === q.isTrue);
                        }}
                        className={`px-5 py-2 rounded-lg border text-sm font-semibold min-h-[42px] ${cls}`}
                      >
                        {label}
                      </button>
                    );
                  })}

                  {isChecked && (
                    <button
                      type="button"
                      onClick={() => {
                        setTfDrafts((p) => {
                          const next = { ...p };
                          delete next[q.id];
                          return next;
                        });
                        setTfChecked((p) => ({ ...p, [q.id]: false }));
                      }}
                      className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Retry
                    </button>
                  )}
                </div>

                {isChecked && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs sm:text-sm space-y-1 ${
                      isRight
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <p className="font-semibold flex items-center gap-1.5">
                      {isRight ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          Correct
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          Incorrect — Correct Answer: {q.isTrue ? 'True' : 'False'}
                        </>
                      )}
                    </p>
                    <p className="text-slate-700">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* D. SHORT QUESTIONS */}
      {category === 'shortquestions' && (
        <div className="space-y-4">
          {visibleShorts.map((q, index) => {
            const isRevealed = Boolean(shortRevealed[q.id]);
            const isReviewed = progress.shortReviewedIds.includes(q.id);

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    SQ {index + 1} · {q.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2 · p. 39'} ·{' '}
                    {q.topic}
                  </span>
                  <span className="font-mono">
                    {q.marks} Marks · {q.difficulty}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-900">
                  {q.question}
                </p>

                <textarea
                  rows={3}
                  value={shortDrafts[q.id] ?? ''}
                  onChange={(e) =>
                    setShortDrafts((p) => ({ ...p, [q.id]: e.target.value }))
                  }
                  placeholder="Write your practice answer here before checking the model answer..."
                  aria-label={`Practice answer box for short question ${index + 1}`}
                  className="w-full p-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setShortRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 min-h-[40px]"
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                        Hide Model Answer
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" aria-hidden="true" />
                        Show Model Answer &amp; Marking Points
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleShortReviewed(q.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border min-h-[40px] ${
                      isReviewed
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {isReviewed ? 'Reviewed' : 'Mark as Practised'}
                  </button>
                </div>

                {isRevealed && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-sm">
                    <div>
                      <p className="text-xs font-bold text-sky-700">Model Answer</p>
                      <p className="text-slate-800 mt-1 leading-relaxed">
                        {q.modelAnswer}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-xs font-bold text-slate-700">
                        Essential Marking Points ({q.marks} Marks)
                      </p>
                      <ul className="mt-1 space-y-1 text-xs sm:text-sm text-slate-700">
                        {q.markingPoints.map((pt, i) => (
                          <li key={i}>• {pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
