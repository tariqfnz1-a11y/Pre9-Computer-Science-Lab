import React, { useState } from 'react';
import { BarChart3, RotateCcw, Trash2 } from 'lucide-react';
import { LabProgressState } from '../../types/learningLab';
import { ChapterProgressSummary } from '../../utils/progressStorage';
import {
  APPLICATION_QUESTIONS_BANK,
  BLANK_BANK,
  MCQ_BANK,
  SHORT_QUESTIONS_BANK,
  TRUE_FALSE_BANK,
} from '../../data/questionBankData';
import { STUDY_NOTES } from '../../data/studyNotesData';
import { SIMULATIONS } from '../../data/curriculumSimData';
import { DIAGRAM_ACTIVITIES } from '../../data/diagramActivitiesData';

interface MyProgressViewProps {
  progress: LabProgressState;
  ch1Summary: ChapterProgressSummary;
  ch2Summary: ChapterProgressSummary;
  onResetSavedProgress: () => void;
}

export const MyProgressView: React.FC<MyProgressViewProps> = ({
  progress,
  ch1Summary,
  ch2Summary,
  onResetSavedProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalUnits = ch1Summary.totalUnits + ch2Summary.totalUnits;
  const completedUnits = ch1Summary.completedUnits + ch2Summary.completedUnits;
  const overallPct =
    totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;

  const breakdownRows = [
    {
      label: 'Study Notes Studied',
      done: progress.notesReadIds.length,
      total: STUDY_NOTES.length,
    },
    {
      label: 'Simulations Explored',
      done: progress.simsExploredIds.length,
      total: SIMULATIONS.length,
    },
    {
      label: 'Diagrams Practised',
      done: Object.values(progress.diagramScores).filter((d) => d.earned > 0).length,
      total: DIAGRAM_ACTIVITIES.length,
    },
    {
      label: 'MCQ Questions Correct',
      done: Object.values(progress.mcqResults).filter(Boolean).length,
      total: MCQ_BANK.length,
    },
    {
      label: 'Fill in the Blanks Correct',
      done: Object.values(progress.blankResults).filter(Boolean).length,
      total: BLANK_BANK.length,
    },
    {
      label: 'True / False Correct',
      done: Object.values(progress.tfResults).filter(Boolean).length,
      total: TRUE_FALSE_BANK.length,
    },
    {
      label: 'Short Questions Practised',
      done: progress.shortReviewedIds.length,
      total: SHORT_QUESTIONS_BANK.length,
    },
    {
      label: 'Application Scenarios Correct',
      done: Object.values(progress.appResults).filter(Boolean).length,
      total: APPLICATION_QUESTIONS_BANK.length,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Safe Reset */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-sky-700" aria-hidden="true" />
            My Progress (Saved Locally)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            All study notes, quizzes, diagram scores, and exam attempts are stored automatically in your browser’s localStorage.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 shrink-0 min-h-[42px]"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            Reset Saved Progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetSavedProgress();
                setConfirmReset(false);
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 min-h-[40px]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Confirm Clear All
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[40px]"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Chapter Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: 'Overall Syllabus',
            pct: overallPct,
            detail: `${completedUnits} / ${totalUnits} total milestones`,
          },
          {
            title: 'Chapter 1 (Complete)',
            pct: ch1Summary.percentage,
            detail: `${ch1Summary.notesRead}/${ch1Summary.notesTotal} notes · ${ch1Summary.questionsCorrect}/${ch1Summary.questionsTotal} correct`,
          },
          {
            title: 'Chapter 2 (Page 39 Only)',
            pct: ch2Summary.percentage,
            detail: `${ch2Summary.notesRead}/${ch2Summary.notesTotal} notes · ${ch2Summary.questionsCorrect}/${ch2Summary.questionsTotal} correct`,
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
              <span className="text-xl font-mono font-bold tabular-nums text-sky-700">
                {card.pct}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-700 transition-all duration-300"
                style={{ width: `${card.pct}%` }}
              />
            </div>
            <p className="text-xs text-slate-600">{card.detail}</p>
          </div>
        ))}
      </div>

      {/* Activity Breakdown + Exam History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Progress by Activity Type
          </h3>
          <div className="space-y-3">
            {breakdownRows.map((row) => {
              const pct = row.total > 0 ? Math.round((row.done / row.total) * 100) : 0;
              return (
                <div key={row.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-800">{row.label}</span>
                    <span className="font-mono tabular-nums text-slate-600">
                      {row.done} / {row.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            Examination Attempt History
          </h3>
          {progress.examHistory.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">
              No exam tests submitted yet. Visit Examination Practice to take a graded Chapter 1, Chapter 2, or Full Syllabus test.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {progress.examHistory.slice(0, 8).map((attempt) => (
                <div
                  key={attempt.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {attempt.label}
                    </p>
                    <p className="text-xs text-slate-500">{attempt.timestamp}</p>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <p className="text-sm font-bold text-sky-700">
                      {attempt.percentage}%
                    </p>
                    <p className="text-xs text-slate-500">
                      {attempt.score}/{attempt.total}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
