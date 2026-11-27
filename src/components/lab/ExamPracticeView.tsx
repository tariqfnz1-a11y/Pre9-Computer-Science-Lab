import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ChapterId } from '../../types/simulation';
import { ExamAttemptRecord, LabProgressState } from '../../types/learningLab';
import {
  APPLICATION_QUESTIONS_BANK,
  BLANK_BANK,
  MCQ_BANK,
  TRUE_FALSE_BANK,
} from '../../data/questionBankData';

interface ExamPracticeViewProps {
  chapterFilter: 'all' | ChapterId;
  progress: LabProgressState;
  onRecordApp: (id: string, isCorrect: boolean) => void;
  onSaveExamAttempt: (attempt: ExamAttemptRecord) => void;
}

type ExamTab = 'scenarios' | 'mocktest';

export const ExamPracticeView: React.FC<ExamPracticeViewProps> = ({
  chapterFilter,
  progress,
  onRecordApp,
  onSaveExamAttempt,
}) => {
  const [activeTab, setActiveTab] = useState<ExamTab>('mocktest');
  const [examScope, setExamScope] = useState<'all' | ChapterId>(chapterFilter);

  // Application scenario states
  const [appChoices, setAppChoices] = useState<Record<string, string>>({});
  const [appChecked, setAppChecked] = useState<Record<string, boolean>>({});

  // Mock Exam states
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [blankAnswers, setBlankAnswers] = useState<Record<string, string>>({});
  const [appExamAnswers, setAppExamAnswers] = useState<Record<string, string>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);

  const visibleScenarios = useMemo(
    () =>
      chapterFilter === 'all'
        ? APPLICATION_QUESTIONS_BANK
        : APPLICATION_QUESTIONS_BANK.filter((q) => q.chapter === chapterFilter),
    [chapterFilter]
  );

  // Build deterministic paper from verified banks based on examScope
  const examPaper = useMemo(() => {
    const matchScope = (ch: ChapterId) => examScope === 'all' || ch === examScope;
    const mcqs = MCQ_BANK.filter((q) => matchScope(q.chapter)).slice(
      0,
      examScope === 'all' ? 6 : 4
    );
    const tfs = TRUE_FALSE_BANK.filter((q) => matchScope(q.chapter)).slice(
      0,
      examScope === 'all' ? 4 : 2
    );
    const blanks = BLANK_BANK.filter((q) => matchScope(q.chapter)).slice(
      0,
      examScope === 'all' ? 4 : 2
    );
    const apps = APPLICATION_QUESTIONS_BANK.filter((q) =>
      matchScope(q.chapter)
    ).slice(0, examScope === 'all' ? 2 : 2);
    return { mcqs, tfs, blanks, apps };
  }, [examScope]);

  const totalQuestions =
    examPaper.mcqs.length +
    examPaper.tfs.length +
    examPaper.blanks.length +
    examPaper.apps.length;

  const answeredCount =
    examPaper.mcqs.filter((q) => q.id in mcqAnswers).length +
    examPaper.tfs.filter((q) => q.id in tfAnswers).length +
    examPaper.blanks.filter((q) => Boolean(blankAnswers[q.id]?.trim())).length +
    examPaper.apps.filter((q) => Boolean(appExamAnswers[q.id])).length;

  const isBlankRight = (id: string) => {
    const q = examPaper.blanks.find((b) => b.id === id);
    if (!q) return false;
    const clean = (blankAnswers[id] ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
    return q.acceptedVariations.some((v) => v.toLowerCase() === clean);
  };

  const earnedScore =
    examPaper.mcqs.filter((q) => mcqAnswers[q.id] === q.correctIndex).length +
    examPaper.tfs.filter((q) => tfAnswers[q.id] === q.isTrue).length +
    examPaper.blanks.filter((q) => isBlankRight(q.id)).length +
    examPaper.apps.filter((q) => appExamAnswers[q.id] === q.correctOption).length;

  const handleSubmitExam = () => {
    setExamSubmitted(true);
    const pct =
      totalQuestions > 0 ? Math.round((earnedScore / totalQuestions) * 100) : 0;
    const label =
      examScope === 'all'
        ? 'Full Syllabus Mock Exam'
        : examScope === 'ch1'
          ? 'Chapter 1 Test'
          : 'Chapter 2 (Page 39) Test';
    onSaveExamAttempt({
      id: `exam-${Date.now()}`,
      scope: examScope,
      label,
      score: earnedScore,
      total: totalQuestions,
      percentage: pct,
      timestamp: new Date().toLocaleString(),
    });
  };

  const resetExamPaper = (nextScope?: 'all' | ChapterId) => {
    if (nextScope) setExamScope(nextScope);
    setMcqAnswers({});
    setTfAnswers({});
    setBlankAnswers({});
    setAppExamAnswers({});
    setExamSubmitted(false);
  };

  return (
    <div className="space-y-5">
      {/* Header & Mode Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-sky-700" aria-hidden="true" />
              Examination Practice &amp; Application Scenarios
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Test your readiness with graded chapter tests or school lab &amp; everyday scenarios.
            </p>
          </div>

          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('mocktest')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md min-h-[38px] ${
                activeTab === 'mocktest'
                  ? 'bg-sky-700 text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Chapter &amp; Full Exam
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('scenarios')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md min-h-[38px] ${
                activeTab === 'scenarios'
                  ? 'bg-sky-700 text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Application Scenarios ({visibleScenarios.length})
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: GRADED CHAPTER / SYLLABUS EXAM */}
      {activeTab === 'mocktest' && (
        <div className="space-y-5">
          {/* Paper Scope Selector */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 mr-1">
                Select Test Paper:
              </span>
              {[
                { id: 'all' as const, label: 'Full Syllabus Exam' },
                { id: 'ch1' as const, label: 'Chapter 1 Test' },
                { id: 'ch2' as const, label: 'Chapter 2 (p. 39) Test' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => resetExamPaper(s.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border min-h-[38px] ${
                    examScope === s.id
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono tabular-nums text-slate-700">
              {examSubmitted
                ? `Final Score: ${earnedScore}/${totalQuestions} (${Math.round((earnedScore / totalQuestions) * 100)}%)`
                : `Answered: ${answeredCount}/${totalQuestions}`}
            </div>
          </div>

          {/* Result Banner if Submitted */}
          {examSubmitted && (
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-sky-700" aria-hidden="true" />
                  Exam Graded: {earnedScore} / {totalQuestions} (
                  <span className="font-mono tabular-nums">
                    {Math.round((earnedScore / totalQuestions) * 100)}%
                  </span>
                  )
                </p>
                <p className="text-sm text-slate-700">
                  Your result has been saved to My Progress. Review every explanation below.
                </p>
              </div>
              <button
                type="button"
                onClick={() => resetExamPaper()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 shrink-0 min-h-[42px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Retake Exam
              </button>
            </div>
          )}

          {/* Exam Questions */}
          <div className="space-y-4">
            {/* Part 1: MCQs */}
            {examPaper.mcqs.map((q, idx) => {
              const picked = mcqAnswers[q.id];
              const isOk = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <p className="text-xs text-slate-500">
                    Part A · MCQ {idx + 1} · {q.topic}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-slate-900">
                    {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = picked === oIdx;
                      const right = oIdx === q.correctIndex;
                      let cls = 'bg-slate-50 border-slate-200 text-slate-800';
                      if (examSubmitted) {
                        if (right) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                        else if (selected) cls = 'bg-rose-50 border-rose-400 text-rose-950';
                      } else if (selected) {
                        cls = 'bg-sky-50 border-sky-700 text-sky-950';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={examSubmitted}
                          onClick={() =>
                            setMcqAnswers((p) => ({ ...p, [q.id]: oIdx }))
                          }
                          className={`p-3 rounded-lg border text-left text-xs sm:text-sm font-medium min-h-[44px] ${cls}`}
                        >
                          {String.fromCharCode(65 + oIdx)}. {opt}
                        </button>
                      );
                    })}
                  </div>
                  {examSubmitted && (
                    <p
                      className={`text-xs font-medium ${
                        isOk ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {isOk ? 'Correct: ' : 'Explanation: '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Part 2: True/False */}
            {examPaper.tfs.map((q, idx) => {
              const picked = tfAnswers[q.id];
              const isOk = picked === q.isTrue;
              return (
                <div
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <p className="text-xs text-slate-500">
                    Part B · True/False {idx + 1} · {q.topic}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-slate-900">
                    {q.statement}
                  </p>
                  <div className="flex gap-2.5">
                    {[true, false].map((val) => {
                      const selected = picked === val;
                      const right = val === q.isTrue;
                      let cls = 'bg-slate-50 border-slate-200 text-slate-800';
                      if (examSubmitted) {
                        if (right) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                        else if (selected) cls = 'bg-rose-50 border-rose-400 text-rose-950';
                      } else if (selected) {
                        cls = 'bg-sky-700 border-sky-700 text-white';
                      }
                      return (
                        <button
                          key={String(val)}
                          type="button"
                          disabled={examSubmitted}
                          onClick={() =>
                            setTfAnswers((p) => ({ ...p, [q.id]: val }))
                          }
                          className={`px-5 py-2 rounded-lg border text-xs sm:text-sm font-semibold min-h-[42px] ${cls}`}
                        >
                          {val ? 'True' : 'False'}
                        </button>
                      );
                    })}
                  </div>
                  {examSubmitted && (
                    <p
                      className={`text-xs font-medium ${
                        isOk ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Part 3: Fill in the Blanks */}
            {examPaper.blanks.map((q, idx) => {
              const isOk = isBlankRight(q.id);
              return (
                <div
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <p className="text-xs text-slate-500">
                    Part C · Fill in the Blank {idx + 1} · {q.topic}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-slate-900">
                    {q.promptBefore ? `${q.promptBefore} ` : ''}
                    <span className="font-mono font-bold text-sky-700">
                      {blankAnswers[q.id]?.trim() || '________'}
                    </span>
                    {q.promptAfter ? ` ${q.promptAfter}` : ''}
                  </p>
                  <input
                    type="text"
                    disabled={examSubmitted}
                    value={blankAnswers[q.id] ?? ''}
                    onChange={(e) =>
                      setBlankAnswers((p) => ({ ...p, [q.id]: e.target.value }))
                    }
                    placeholder="Type answer..."
                    className="w-full sm:w-80 px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg min-h-[42px]"
                  />
                  {examSubmitted && (
                    <p
                      className={`text-xs font-medium ${
                        isOk ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {isOk
                        ? `Correct (${q.answer}). `
                        : `Expected: ${q.answer}. `}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Part 4: Application Scenarios */}
            {examPaper.apps.map((q, idx) => {
              const picked = appExamAnswers[q.id];
              const isOk = picked === q.correctOption;
              return (
                <div
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <p className="text-xs text-slate-500">
                    Part D · Application {idx + 1} · {q.context} · {q.topic}
                  </p>
                  <p className="text-sm text-slate-700">{q.scenario}</p>
                  <p className="text-sm sm:text-base font-bold text-slate-900">
                    {q.problemQuestion}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const selected = picked === opt;
                      const right = opt === q.correctOption;
                      let cls = 'bg-slate-50 border-slate-200 text-slate-800';
                      if (examSubmitted) {
                        if (right) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                        else if (selected) cls = 'bg-rose-50 border-rose-400 text-rose-950';
                      } else if (selected) {
                        cls = 'bg-sky-50 border-sky-700 text-sky-950';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={examSubmitted}
                          onClick={() =>
                            setAppExamAnswers((p) => ({ ...p, [q.id]: opt }))
                          }
                          className={`w-full p-3 rounded-lg border text-left text-xs sm:text-sm font-medium min-h-[44px] ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {examSubmitted && (
                    <p
                      className={`text-xs font-medium ${
                        isOk ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {q.solutionExplanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {!examSubmitted && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4">
              <span className="text-sm text-slate-600">
                Completed{' '}
                <span className="font-mono font-bold tabular-nums text-slate-900">
                  {answeredCount} / {totalQuestions}
                </span>{' '}
                questions
              </span>
              <button
                type="button"
                disabled={answeredCount === 0}
                onClick={handleSubmitExam}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-45 min-h-[44px]"
              >
                Submit &amp; Grade Exam
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: APPLICATION-BASED SCENARIOS */}
      {activeTab === 'scenarios' && (
        <div className="space-y-4">
          {visibleScenarios.map((item, idx) => {
            const picked = appChoices[item.id] ?? '';
            const isChecked = Boolean(appChecked[item.id]) || item.id in progress.appResults;
            const isOk = progress.appResults[item.id] === true || picked === item.correctOption;

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Scenario {idx + 1} · {item.context} ·{' '}
                    {item.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2 · p. 39'}
                  </span>
                  <span>{item.difficulty}</span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{item.scenario}</p>
                <p className="text-sm sm:text-base font-bold text-slate-900">
                  {item.problemQuestion}
                </p>

                <div className="space-y-2">
                  {item.options.map((opt) => {
                    const selected = picked === opt;
                    const right = opt === item.correctOption;
                    let cls =
                      'bg-slate-50 border-slate-200 text-slate-800 hover:border-sky-600';
                    if (isChecked) {
                      if (right) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                      else if (selected) cls = 'bg-rose-50 border-rose-400 text-rose-950';
                      else cls = 'bg-white border-slate-200 text-slate-400';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isChecked}
                        onClick={() => {
                          setAppChoices((p) => ({ ...p, [item.id]: opt }));
                          setAppChecked((p) => ({ ...p, [item.id]: true }));
                          onRecordApp(item.id, opt === item.correctOption);
                        }}
                        className={`w-full p-3 rounded-lg border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 min-h-[44px] ${cls}`}
                      >
                        <span>{opt}</span>
                        {isChecked && right && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                        )}
                        {isChecked && selected && !right && (
                          <XCircle className="w-4 h-4 text-rose-700 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isChecked && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isOk
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <p className="leading-relaxed">
                      <span className="font-semibold">Solution: </span>
                      {item.solutionExplanation}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setAppChoices((p) => ({ ...p, [item.id]: '' }));
                        setAppChecked((p) => ({ ...p, [item.id]: false }));
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 shrink-0 min-h-[36px]"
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
    </div>
  );
};
