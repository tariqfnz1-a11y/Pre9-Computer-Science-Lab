import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import { ChapterId } from '../../types/simulation';
import { GLOSSARY_ENTRIES } from '../../data/terminologyAndExamplesData';

interface TerminologyDictionaryViewProps {
  chapterFilter: 'all' | ChapterId;
  bestMatchCount: number;
  onSaveMatchCount: (count: number) => void;
}

const TEST_PAIRS = [
  {
    id: 'p1',
    term: 'Address Bus',
    definition: 'Carries destination memory address information inside the System Bus.',
  },
  {
    id: 'p2',
    term: 'Device Driver',
    definition: 'System software that translates OS commands for a physical peripheral like a printer.',
  },
  {
    id: 'p3',
    term: 'Data Integrity',
    definition: 'Ensuring stored and processed information stays accurate and uncorrupted (Page 39).',
  },
  {
    id: 'p4',
    term: 'UTF-8',
    definition: 'Unicode format using 1–4 bytes per character that stays backward compatible with ASCII.',
  },
  {
    id: 'p5',
    term: 'Downtime',
    definition: 'Non-operational computer time that leads to lost productivity and revenue (Page 39).',
  },
];

export const TerminologyDictionaryView: React.FC<TerminologyDictionaryViewProps> = ({
  chapterFilter,
  bestMatchCount,
  onSaveMatchCount,
}) => {
  const [viewMode, setViewMode] = useState<'alphabetical' | 'chapter' | 'quiz'>('alphabetical');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [quizChecked, setQuizChecked] = useState(false);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = GLOSSARY_ENTRIES.filter((entry) => {
      const chMatch = chapterFilter === 'all' || entry.chapter === chapterFilter;
      const textMatch =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.simpleDefinition.toLowerCase().includes(q) ||
        entry.technicalExplanation.toLowerCase().includes(q);
      return chMatch && textMatch;
    });
    return [...list].sort((a, b) => a.term.localeCompare(b.term));
  }, [chapterFilter, searchQuery]);

  const ch1Terms = filteredEntries.filter((e) => e.chapter === 'ch1');
  const ch2Terms = filteredEntries.filter((e) => e.chapter === 'ch2');

  const shuffledDefs = useMemo(
    () => [TEST_PAIRS[2], TEST_PAIRS[0], TEST_PAIRS[4], TEST_PAIRS[1], TEST_PAIRS[3]],
    []
  );

  const quizScore = TEST_PAIRS.filter(
    (p) => selectedAnswers[p.id] === p.definition
  ).length;
  const allQuizAnswered = TEST_PAIRS.every((p) => Boolean(selectedAnswers[p.id]));

  const handleCheckQuiz = () => {
    setQuizChecked(true);
    if (quizScore > bestMatchCount) {
      onSaveMatchCount(quizScore);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-sky-700" aria-hidden="true" />
              Terminology Dictionary
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Browse {GLOSSARY_ENTRIES.length} textbook terms alphabetically, by chapter, or test your knowledge.
            </p>
          </div>

          <div
            className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
            role="tablist"
          >
            {[
              { id: 'alphabetical' as const, label: 'Alphabetical (A–Z)' },
              { id: 'chapter' as const, label: 'By Chapter' },
              { id: 'quiz' as const, label: `Test Knowledge (${bestMatchCount}/${TEST_PAIRS.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={viewMode === tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                  viewMode === tab.id
                    ? 'bg-sky-700 text-white'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {viewMode !== 'quiz' && (
          <div className="relative max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technical term or definition..."
              aria-label="Search terminology dictionary"
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 min-h-[42px]"
            />
          </div>
        )}
      </div>

      {/* Alphabetical View */}
      {viewMode === 'alphabetical' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900">{entry.term}</h3>
                <span className="text-xs font-mono text-sky-700">
                  {entry.chapter === 'ch1' ? 'Ch 1' : 'Ch 2'} · {entry.sectionRef}
                </span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                <span className="font-semibold">Simple Definition: </span>
                {entry.simpleDefinition}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-700">Technical Detail: </span>
                {entry.technicalExplanation}
              </p>
              <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                <p>
                  <span className="font-semibold text-slate-800">Practical Example: </span>
                  {entry.practicalExample}
                </p>
                {entry.relatedTerm && (
                  <p>
                    <span className="font-semibold text-slate-800">Related Term: </span>
                    {entry.relatedTerm}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* By-Chapter View */}
      {viewMode === 'chapter' && (
        <div className="space-y-6">
          {ch1Terms.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">
                Chapter 1: Introduction to Computational Systems ({ch1Terms.length} Terms)
              </h3>
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="p-3.5">Term</th>
                      <th className="p-3.5">Simple Definition</th>
                      <th className="p-3.5">Practical Example</th>
                      <th className="p-3.5">Related Term</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {ch1Terms.map((t) => (
                      <tr key={t.id}>
                        <td className="p-3.5 font-bold text-slate-900 align-top">
                          {t.term}
                          <span className="block text-[11px] font-mono font-normal text-sky-700 mt-0.5">
                            {t.sectionRef}
                          </span>
                        </td>
                        <td className="p-3.5 text-slate-700 align-top">{t.simpleDefinition}</td>
                        <td className="p-3.5 text-slate-600 align-top">{t.practicalExample}</td>
                        <td className="p-3.5 text-slate-600 align-top">{t.relatedTerm ?? '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {ch2Terms.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">
                Chapter 2: Importance of Troubleshooting, Page 39 ({ch2Terms.length} Terms)
              </h3>
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="p-3.5">Term</th>
                      <th className="p-3.5">Simple Definition</th>
                      <th className="p-3.5">Practical Example</th>
                      <th className="p-3.5">Related Term</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {ch2Terms.map((t) => (
                      <tr key={t.id}>
                        <td className="p-3.5 font-bold text-slate-900 align-top">
                          {t.term}
                          <span className="block text-[11px] font-mono font-normal text-sky-700 mt-0.5">
                            {t.sectionRef}
                          </span>
                        </td>
                        <td className="p-3.5 text-slate-700 align-top">{t.simpleDefinition}</td>
                        <td className="p-3.5 text-slate-600 align-top">{t.practicalExample}</td>
                        <td className="p-3.5 text-slate-600 align-top">{t.relatedTerm ?? '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      )}

      {/* Test Your Knowledge Quiz */}
      {viewMode === 'quiz' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Test Your Knowledge: Match Terms with Definitions
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Select the accurate textbook definition for each key technical term.
            </p>
          </div>

          <div className="space-y-3">
            {TEST_PAIRS.map((pair) => {
              const chosen = selectedAnswers[pair.id] ?? '';
              const isCorrect = quizChecked && chosen === pair.definition;
              const isWrong = quizChecked && chosen !== pair.definition;

              return (
                <div
                  key={pair.id}
                  className={`p-4 rounded-xl border space-y-2 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-300'
                      : isWrong
                        ? 'bg-rose-50 border-rose-300'
                        : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <span className="text-sm font-bold text-slate-900 md:w-1/4">
                      {pair.term}
                    </span>
                    <div className="md:w-3/4 flex items-center gap-2">
                      <select
                        aria-label={`Definition for ${pair.term}`}
                        disabled={quizChecked}
                        value={chosen}
                        onChange={(e) =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [pair.id]: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 min-h-[44px]"
                      >
                        <option value="">-- Choose matching definition --</option>
                        {shuffledDefs.map((d) => (
                          <option key={d.id} value={d.definition}>
                            {d.definition}
                          </option>
                        ))}
                      </select>
                      {quizChecked && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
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
                              Incorrect
                            </>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                  {isWrong && (
                    <p className="text-xs font-semibold text-rose-900">
                      Correct definition: {pair.definition}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <span className="text-sm font-semibold text-slate-800">
              Score:{' '}
              <span className="font-mono tabular-nums">
                {quizChecked ? quizScore : 0} / {TEST_PAIRS.length}
              </span>
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedAnswers({});
                  setQuizChecked(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Retry
              </button>
              {!quizChecked && (
                <button
                  type="button"
                  disabled={!allQuizAnswered}
                  onClick={handleCheckQuiz}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-45 min-h-[42px]"
                >
                  Check Matches
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
