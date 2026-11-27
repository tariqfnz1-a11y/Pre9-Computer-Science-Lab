import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, BookOpen, AlertTriangle, Lightbulb } from 'lucide-react';
import { ChapterId } from '../../types/simulation';
import { STUDY_NOTES } from '../../data/studyNotesData';

interface StudyNotesViewProps {
  chapterFilter: 'all' | ChapterId;
  notesReadIds: string[];
  onToggleNoteRead: (noteId: string) => void;
}

export const StudyNotesView: React.FC<StudyNotesViewProps> = ({
  chapterFilter,
  notesReadIds,
  onToggleNoteRead,
}) => {
  const visibleNotes = useMemo(
    () =>
      chapterFilter === 'all'
        ? STUDY_NOTES
        : STUDY_NOTES.filter((n) => n.chapter === chapterFilter),
    [chapterFilter]
  );

  const [activeNoteId, setActiveNoteId] = useState<string>(STUDY_NOTES[0].id);

  useEffect(() => {
    if (!visibleNotes.some((n) => n.id === activeNoteId) && visibleNotes[0]) {
      setActiveNoteId(visibleNotes[0].id);
    }
  }, [visibleNotes, activeNoteId]);

  const activeNote =
    visibleNotes.find((n) => n.id === activeNoteId) ?? visibleNotes[0] ?? STUDY_NOTES[0];
  const isRead = notesReadIds.includes(activeNote.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Topic Selector */}
      <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
        <p className="px-2.5 py-1.5 text-xs font-semibold text-slate-500">
          Study Topics ({visibleNotes.length})
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
          {visibleNotes.map((note) => {
            const active = note.id === activeNote.id;
            const done = notesReadIds.includes(note.id);
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setActiveNoteId(note.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors min-h-[54px] ${
                  active
                    ? 'bg-sky-50 border-sky-600 text-slate-900'
                    : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="font-mono font-semibold text-sky-700">
                    {note.chapter === 'ch1' ? note.sectionRef : 'Ch 2 · p. 39'}
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Read
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                  {note.title}
                </p>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Active Topic Study Content */}
      <article className="lg:col-span-8 xl:col-span-9 bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-sky-700">
                {activeNote.chapter === 'ch1' ? 'Chapter 1' : 'Chapter 2'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeNote.sectionRef}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{activeNote.pageRef}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {activeNote.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onToggleNoteRead(activeNote.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors shrink-0 min-h-[42px] ${
              isRead
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                : 'bg-sky-700 border-sky-700 text-white hover:bg-sky-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            {isRead ? 'Completed (Click to Undo)' : 'Mark Topic as Studied'}
          </button>
        </header>

        {/* Learning Objectives */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900">Learning Objectives</h3>
          <ul className="space-y-1.5 text-sm text-slate-700">
            {activeNote.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-xs font-bold text-sky-700 mt-1">
                  {idx + 1}.
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Simple Explanation & Textbook Definition */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <h3 className="text-xs font-bold text-sky-700 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              Simple Pre-9th Explanation
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeNote.simpleExplanation}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-1.5">
            <h3 className="text-xs font-bold text-sky-900">Textbook-Aligned Definition</h3>
            <p className="text-sm text-slate-800 leading-relaxed">
              {activeNote.textbookDefinition}
            </p>
          </div>
        </section>

        {/* Concept -> How it works -> Real-life example -> Why it matters */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900">
            Concept Breakdown: {activeNote.conceptFlow.concept}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
              <p className="text-xs font-bold text-slate-500">How It Works</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeNote.conceptFlow.howItWorks}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
              <p className="text-xs font-bold text-slate-500">Everyday Example</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeNote.conceptFlow.realLifeExample}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
              <p className="text-xs font-bold text-slate-500">Why It Matters</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeNote.conceptFlow.whyItMatters}
              </p>
            </div>
          </div>
        </section>

        {/* Differences Table if applicable */}
        {activeNote.differences && (
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900">
              {activeNote.differences.heading}
            </h3>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="p-3">Feature</th>
                    <th className="p-3">{activeNote.differences.leftTitle}</th>
                    <th className="p-3">{activeNote.differences.rightTitle}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {activeNote.differences.rows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-semibold text-slate-900">{row.aspect}</td>
                      <td className="p-3 text-slate-700">{row.left}</td>
                      <td className="p-3 text-slate-700">{row.right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Exam Points & Misconceptions */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <h3 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              Important Examination Points
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950">
              {activeNote.examPoints.map((pt, idx) => (
                <li key={idx}>• {pt}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
            <h3 className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              Common Misconceptions to Avoid
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-amber-950">
              {activeNote.misconceptions.map((mc, idx) => (
                <li key={idx}>• {mc}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Revision Summary */}
        <footer className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-1">
          <p className="text-xs font-semibold text-sky-300">Quick Revision Summary</p>
          <p className="text-sm leading-relaxed">{activeNote.revisionSummary}</p>
        </footer>
      </article>
    </div>
  );
};
