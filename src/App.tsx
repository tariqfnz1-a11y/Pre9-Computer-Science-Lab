/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChapterId, SimMode } from './types/simulation';
import {
  DashboardSectionId,
  ExamAttemptRecord,
  LabProgressState,
} from './types/learningLab';
import { SIMULATIONS } from './data/curriculumSimData';
import { DIAGRAM_ACTIVITIES } from './data/diagramActivitiesData';
import { STUDY_NOTES } from './data/studyNotesData';
import {
  APPLICATION_QUESTIONS_BANK,
  BLANK_BANK,
  MCQ_BANK,
  SHORT_QUESTIONS_BANK,
  TRUE_FALSE_BANK,
} from './data/questionBankData';
import {
  clearProgress,
  computeChapterProgress,
  loadProgress,
  saveProgress,
} from './utils/progressStorage';
import { SimulationShell } from './components/SimulationShell';
import { DiagramLabView } from './components/DiagramLabView';
import { WelcomeDashboard } from './components/lab/WelcomeDashboard';
import { ChapterHubView } from './components/lab/ChapterHubView';
import { StudyNotesView } from './components/lab/StudyNotesView';
import { RealLifeExamplesView } from './components/lab/RealLifeExamplesView';
import { TerminologyDictionaryView } from './components/lab/TerminologyDictionaryView';
import { PracticeArenaView } from './components/lab/PracticeArenaView';
import { ExamPracticeView } from './components/lab/ExamPracticeView';
import { MyProgressView } from './components/lab/MyProgressView';
import { Sim1SystemIPO } from './components/sims/Sim1SystemIPO';
import { Sim2SoftwareBridge } from './components/sims/Sim2SoftwareBridge';
import { Sim3VonNeumann } from './components/sims/Sim3VonNeumann';
import { Sim4NumberSystems } from './components/sims/Sim4NumberSystems';
import { Sim5DataRepresentation } from './components/sims/Sim5DataRepresentation';
import { Sim6BinaryArithmetic } from './components/sims/Sim6BinaryArithmetic';
import { Sim7TextEncodingStorage } from './components/sims/Sim7TextEncodingStorage';
import { Sim8TroubleshootingP39 } from './components/sims/Sim8TroubleshootingP39';

const MODULE_NAV_ITEMS: { id: DashboardSectionId; label: string }[] = [
  { id: 'welcome', label: 'Home' },
  { id: 'chapters', label: 'Chapters' },
  { id: 'notes', label: 'Study Notes' },
  { id: 'simulations', label: 'Simulations' },
  { id: 'diagrams', label: 'Diagrams' },
  { id: 'examples', label: 'Real-Life' },
  { id: 'dictionary', label: 'Dictionary' },
  { id: 'mcqs', label: 'MCQs' },
  { id: 'blanks', label: 'Blanks' },
  { id: 'truefalse', label: 'True/False' },
  { id: 'shortquestions', label: 'Short Qs' },
  { id: 'exam', label: 'Exam Practice' },
  { id: 'progress', label: 'My Progress' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<DashboardSectionId>('welcome');
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [hubChapter, setHubChapter] = useState<ChapterId>('ch1');
  const [activeSimId, setActiveSimId] = useState<string>(SIMULATIONS[0].id);
  const [mode, setMode] = useState<SimMode>('guided');
  const [resetSignal, setResetSignal] = useState<number>(0);
  const [progress, setProgress] = useState<LabProgressState>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Track simulation visits automatically
  useEffect(() => {
    if (activeSection === 'simulations') {
      setProgress((prev) =>
        prev.simsExploredIds.includes(activeSimId)
          ? prev
          : { ...prev, simsExploredIds: [...prev.simsExploredIds, activeSimId] }
      );
    }
  }, [activeSection, activeSimId]);

  const getChapterTotals = useCallback((ch: ChapterId) => {
    return {
      noteIds: STUDY_NOTES.filter((n) => n.chapter === ch).map((n) => n.id),
      simIds: SIMULATIONS.filter((s) => s.chapter === ch).map((s) => s.id),
      diagramIds: DIAGRAM_ACTIVITIES.filter((d) => d.chapter === ch).map((d) => d.id),
      mcqIds: MCQ_BANK.filter((q) => q.chapter === ch).map((q) => q.id),
      blankIds: BLANK_BANK.filter((q) => q.chapter === ch).map((q) => q.id),
      tfIds: TRUE_FALSE_BANK.filter((q) => q.chapter === ch).map((q) => q.id),
      shortIds: SHORT_QUESTIONS_BANK.filter((q) => q.chapter === ch).map((q) => q.id),
      appIds: APPLICATION_QUESTIONS_BANK.filter((q) => q.chapter === ch).map((q) => q.id),
    };
  }, []);

  const ch1Summary = useMemo(
    () => computeChapterProgress(progress, 'ch1', getChapterTotals('ch1')),
    [progress, getChapterTotals]
  );
  const ch2Summary = useMemo(
    () => computeChapterProgress(progress, 'ch2', getChapterTotals('ch2')),
    [progress, getChapterTotals]
  );

  const visibleSims =
    chapterFilter === 'all'
      ? SIMULATIONS
      : SIMULATIONS.filter((s) => s.chapter === chapterFilter);

  const activeSim =
    visibleSims.find((s) => s.id === activeSimId) ?? visibleSims[0] ?? SIMULATIONS[0];

  const handleSelectChapterFilter = (chapter: 'all' | ChapterId) => {
    setChapterFilter(chapter);
    if (chapter !== 'all') {
      setHubChapter(chapter);
      const firstInChapter = SIMULATIONS.find((s) => s.chapter === chapter);
      if (firstInChapter) setActiveSimId(firstInChapter.id);
    }
  };

  const handleNavigate = (
    section: DashboardSectionId,
    chapterScope?: 'all' | ChapterId
  ) => {
    if (chapterScope) {
      handleSelectChapterFilter(chapterScope);
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetView = () => {
    setResetSignal((prev) => prev + 1);
  };

  const handleDiagramScoreChange = useCallback(
    (diagramId: string, earned: number, total: number) => {
      setProgress((prev) => {
        const existing = prev.diagramScores[diagramId];
        if (existing && existing.earned === earned && existing.total === total) {
          return prev;
        }
        return {
          ...prev,
          diagramScores: {
            ...prev.diagramScores,
            [diagramId]: { earned, total },
          },
        };
      });
    },
    []
  );

  const renderSimulation = () => {
    switch (activeSim.id) {
      case 'sim1-system-ipo':
        return <Sim1SystemIPO mode={mode} resetSignal={resetSignal} />;
      case 'sim2-software-bridge':
        return <Sim2SoftwareBridge mode={mode} resetSignal={resetSignal} />;
      case 'sim3-von-neumann':
        return <Sim3VonNeumann mode={mode} resetSignal={resetSignal} />;
      case 'sim4-number-systems':
        return <Sim4NumberSystems mode={mode} resetSignal={resetSignal} />;
      case 'sim5-data-rep':
        return <Sim5DataRepresentation mode={mode} resetSignal={resetSignal} />;
      case 'sim6-binary-arithmetic':
        return <Sim6BinaryArithmetic mode={mode} resetSignal={resetSignal} />;
      case 'sim7-text-storage':
        return <Sim7TextEncodingStorage mode={mode} resetSignal={resetSignal} />;
      case 'sim8-troubleshooting':
        return <Sim8TroubleshootingP39 mode={mode} resetSignal={resetSignal} />;
      default:
        return <Sim1SystemIPO mode={mode} resetSignal={resetSignal} />;
    }
  };

  const isLearnGroup = ['notes', 'simulations', 'diagrams', 'examples', 'dictionary'].includes(
    activeSection
  );
  const isPracticeGroup = ['mcqs', 'blanks', 'truefalse', 'shortquestions', 'exam'].includes(
    activeSection
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavigate('welcome')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left"
          >
            Pre-9th CS Learning Lab
          </button>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="Primary navigation"
          >
            <button
              type="button"
              onClick={() => handleNavigate('welcome')}
              className={`hover:text-slate-900 underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'welcome'
                  ? 'text-sky-700 font-semibold underline'
                  : 'hover:underline'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('chapters')}
              className={`hover:text-slate-900 underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'chapters'
                  ? 'text-sky-700 font-semibold underline'
                  : 'hover:underline'
              }`}
            >
              Chapters
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('notes')}
              className={`hover:text-slate-900 underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                isLearnGroup
                  ? 'text-sky-700 font-semibold underline'
                  : 'hover:underline'
              }`}
            >
              Learn &amp; Explore
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('mcqs')}
              className={`hover:text-slate-900 underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                isPracticeGroup
                  ? 'text-sky-700 font-semibold underline'
                  : 'hover:underline'
              }`}
            >
              Practice &amp; Exams
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('progress')}
              className={`hover:text-slate-900 underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'progress'
                  ? 'text-sky-700 font-semibold underline'
                  : 'hover:underline'
              }`}
            >
              My Progress
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('exam')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Chapter Test
            </button>
          </div>
        </div>
      </header>

      {/* Sub-navigation bar providing one-click access to all 13 modules on desktop & mobile */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
            role="navigation"
            aria-label="Dashboard modules"
          >
            {MODULE_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    isActive
                      ? 'bg-sky-700 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {activeSection !== 'welcome' &&
            activeSection !== 'chapters' &&
            activeSection !== 'progress' && (
              <div
                className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto shrink-0"
                role="group"
                aria-label="Filter content by chapter"
              >
                {[
                  { id: 'all' as const, label: 'All Syllabus' },
                  { id: 'ch1' as const, label: 'Chapter 1' },
                  { id: 'ch2' as const, label: 'Ch 2 · p. 39' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectChapterFilter(tab.id)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] ${
                      chapterFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
        </div>
      </div>

      {/* Main Content */}
      <main
        id="lab-workspace"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
      >
        {activeSection === 'welcome' && (
          <WelcomeDashboard
            ch1Summary={ch1Summary}
            ch2Summary={ch2Summary}
            progress={progress}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'chapters' && (
          <ChapterHubView
            selectedChapter={hubChapter}
            onSelectChapter={(ch) => {
              setHubChapter(ch);
              handleSelectChapterFilter(ch);
            }}
            progress={progress}
            ch1Summary={ch1Summary}
            ch2Summary={ch2Summary}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'notes' && (
          <StudyNotesView
            chapterFilter={chapterFilter}
            notesReadIds={progress.notesReadIds}
            onToggleNoteRead={(noteId) =>
              setProgress((prev) => {
                const exists = prev.notesReadIds.includes(noteId);
                return {
                  ...prev,
                  notesReadIds: exists
                    ? prev.notesReadIds.filter((id) => id !== noteId)
                    : [...prev.notesReadIds, noteId],
                };
              })
            }
          />
        )}

        {activeSection === 'simulations' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
              <p className="px-2.5 py-1.5 text-xs font-semibold text-slate-500">
                Select a Simulation ({visibleSims.length})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                {visibleSims.map((sim) => {
                  const isActive = sim.id === activeSim.id;
                  return (
                    <button
                      key={sim.id}
                      type="button"
                      onClick={() => setActiveSimId(sim.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors min-h-[52px] ${
                        isActive
                          ? 'bg-sky-50 border-sky-600 text-slate-900'
                          : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                        <span className="font-mono font-semibold text-sky-700">
                          {sim.number}. {sim.sectionRef}
                        </span>
                        <span className="truncate">
                          {sim.chapter === 'ch1' ? 'Ch 1' : 'Ch 2 · p.39'}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                        {sim.shortTitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            <div className="lg:col-span-8 xl:col-span-9 min-w-0">
              <SimulationShell
                meta={activeSim}
                mode={mode}
                onModeChange={setMode}
                onReset={handleResetView}
              >
                {renderSimulation()}
              </SimulationShell>
            </div>
          </div>
        )}

        {activeSection === 'diagrams' && (
          <DiagramLabView
            chapterFilter={chapterFilter}
            resetSignal={resetSignal}
            onScoreChange={handleDiagramScoreChange}
          />
        )}

        {activeSection === 'examples' && (
          <RealLifeExamplesView
            chapterFilter={chapterFilter}
            reviewedIds={progress.examplesReviewedIds}
            onMarkReviewed={(id) =>
              setProgress((prev) =>
                prev.examplesReviewedIds.includes(id)
                  ? prev
                  : {
                      ...prev,
                      examplesReviewedIds: [...prev.examplesReviewedIds, id],
                    }
              )
            }
          />
        )}

        {activeSection === 'dictionary' && (
          <TerminologyDictionaryView
            chapterFilter={chapterFilter}
            bestMatchCount={progress.dictionaryMatchedCount}
            onSaveMatchCount={(count) =>
              setProgress((prev) => ({
                ...prev,
                dictionaryMatchedCount: Math.max(prev.dictionaryMatchedCount, count),
              }))
            }
          />
        )}

        {(activeSection === 'mcqs' ||
          activeSection === 'blanks' ||
          activeSection === 'truefalse' ||
          activeSection === 'shortquestions') && (
          <PracticeArenaView
            category={activeSection}
            chapterFilter={chapterFilter}
            progress={progress}
            onRecordMcq={(id, ok) =>
              setProgress((prev) => ({
                ...prev,
                mcqResults: { ...prev.mcqResults, [id]: ok },
              }))
            }
            onRecordBlank={(id, ok) =>
              setProgress((prev) => ({
                ...prev,
                blankResults: { ...prev.blankResults, [id]: ok },
              }))
            }
            onRecordTf={(id, ok) =>
              setProgress((prev) => ({
                ...prev,
                tfResults: { ...prev.tfResults, [id]: ok },
              }))
            }
            onToggleShortReviewed={(id) =>
              setProgress((prev) => {
                const exists = prev.shortReviewedIds.includes(id);
                return {
                  ...prev,
                  shortReviewedIds: exists
                    ? prev.shortReviewedIds.filter((item) => item !== id)
                    : [...prev.shortReviewedIds, id],
                };
              })
            }
            onResetCategory={(cat) =>
              setProgress((prev) => {
                if (cat === 'mcqs') return { ...prev, mcqResults: {} };
                if (cat === 'blanks') return { ...prev, blankResults: {} };
                if (cat === 'truefalse') return { ...prev, tfResults: {} };
                return { ...prev, shortReviewedIds: [] };
              })
            }
          />
        )}

        {activeSection === 'exam' && (
          <ExamPracticeView
            chapterFilter={chapterFilter}
            progress={progress}
            onRecordApp={(id, ok) =>
              setProgress((prev) => ({
                ...prev,
                appResults: { ...prev.appResults, [id]: ok },
              }))
            }
            onSaveExamAttempt={(attempt: ExamAttemptRecord) =>
              setProgress((prev) => ({
                ...prev,
                examHistory: [attempt, ...prev.examHistory].slice(0, 20),
              }))
            }
          />
        )}

        {activeSection === 'progress' && (
          <MyProgressView
            progress={progress}
            ch1Summary={ch1Summary}
            ch2Summary={ch2Summary}
            onResetSavedProgress={() => {
              const cleared = clearProgress();
              setProgress(cleared);
              handleResetView();
            }}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Pre-9th Computer Science Interactive Learning Lab · Understand. Explore. Practise. Achieve.
          </span>
          <span>
            Strictly scoped to Chapter 1 (Complete) &amp; Chapter 2 (Importance of Troubleshooting, p. 39)
          </span>
        </div>
      </footer>
    </div>
  );
}
