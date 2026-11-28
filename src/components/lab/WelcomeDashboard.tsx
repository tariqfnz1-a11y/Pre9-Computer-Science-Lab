import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Globe,
  BookMarked,
  Layers,
  CheckSquare,
  PenLine,
  Scale,
  FileText,
  Award,
  BarChart3,
  Compass,
  FolderKanban,
} from 'lucide-react';
import { ChapterId } from '../../types/simulation';
import { DashboardSectionId, LabProgressState } from '../../types/learningLab';
import { ChapterProgressSummary } from '../../utils/progressStorage';

interface WelcomeDashboardProps {
  ch1Summary: ChapterProgressSummary;
  ch2Summary: ChapterProgressSummary;
  progress: LabProgressState;
  onNavigate: (section: DashboardSectionId, chapterScope?: 'all' | ChapterId) => void;
}

export const WelcomeDashboard: React.FC<WelcomeDashboardProps> = ({
  ch1Summary,
  ch2Summary,
  progress,
  onNavigate,
}) => {
  const totalUnits = ch1Summary.totalUnits + ch2Summary.totalUnits;
  const completedUnits = ch1Summary.completedUnits + ch2Summary.completedUnits;
  const overallPct =
    totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;

  const dashboardCards: {
    id: DashboardSectionId;
    title: string;
    subtitle: string;
    metric: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'chapters',
      title: 'Chapter Selection & Hub',
      subtitle: 'Structured chapter workspace with objectives, notes, activities, and tests.',
      metric: '2 Chapters',
      icon: FolderKanban,
    },
    {
      id: 'notes',
      title: 'Study Notes',
      subtitle: 'Complete textbook-faithful notes with everyday examples and exam points.',
      metric: `${progress.notesReadIds.length}/8 topics read`,
      icon: BookOpen,
    },
    {
      id: 'simulations',
      title: 'Interactive Simulations',
      subtitle: 'Hands-on CPU cycle, binary conversion, 2’s complement, and p. 39 labs.',
      metric: `${progress.simsExploredIds.length}/8 explored`,
      icon: Cpu,
    },
    {
      id: 'diagrams',
      title: 'Diagram Labelling',
      subtitle: 'Label Fig 1.1, Fig 1.2, Fig 1.5, and Page 39 concept map with a word bank.',
      metric: `${Object.keys(progress.diagramScores).length}/4 active`,
      icon: Layers,
    },
    {
      id: 'examples',
      title: 'Real-Life Examples',
      subtitle: 'School, home, mobile phone, computer, and office scenarios.',
      metric: `${progress.examplesReviewedIds.length}/8 checked`,
      icon: Globe,
    },
    {
      id: 'dictionary',
      title: 'Terminology Dictionary',
      subtitle: 'Alphabetical & chapter-wise glossary plus matching activity.',
      metric: '23 key terms',
      icon: BookMarked,
    },
    {
      id: 'mcqs',
      title: 'MCQ Practice',
      subtitle: 'Conceptual, factual, and application-based four-option quizzes.',
      metric: `${Object.keys(progress.mcqResults).length}/18 answered`,
      icon: CheckSquare,
    },
    {
      id: 'blanks',
      title: 'Fill in the Blanks',
      subtitle: 'Definitions and terminology practice accepting spelling variations.',
      metric: `${Object.keys(progress.blankResults).length}/14 answered`,
      icon: PenLine,
    },
    {
      id: 'truefalse',
      title: 'True / False',
      subtitle: 'Concept checks with clear explanations for false statements.',
      metric: `${Object.keys(progress.tfResults).length}/12 answered`,
      icon: Scale,
    },
    {
      id: 'shortquestions',
      title: 'Short Questions',
      subtitle: 'Textbook-style questions with model answers and marking points.',
      metric: `${progress.shortReviewedIds.length}/12 reviewed`,
      icon: FileText,
    },
    {
      id: 'exam',
      title: 'Examination Practice',
      subtitle: 'Application scenarios and graded Chapter 1, Chapter 2, or Full Tests.',
      metric: `${progress.examHistory.length} tests taken`,
      icon: Award,
    },
    {
      id: 'progress',
      title: 'My Progress',
      subtitle: 'Local progress tracker by chapter, activity type, and exam history.',
      metric: `${overallPct}% overall`,
      icon: BarChart3,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero / Welcome Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-700">
            <span>Pakistani Pre-9th Computer Science</span>
            <span aria-hidden="true">·</span>
            <span>No Login Required</span>
            <span aria-hidden="true">·</span>
            <span>Saved Locally on Your Device</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Pre-9th Computer Science Interactive Learning Lab
          </h1>
          <p className="text-base sm:text-lg font-semibold text-sky-800">
            Understand. Explore. Practise. Achieve.
          </p>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Revise strictly according to the approved Pre-9th curriculum: complete Chapter 1
            (Introduction to Computational Systems) and Chapter 2 (Importance of Troubleshooting, Page 39).
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('chapters', 'ch1')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors min-h-[44px]"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              Start Chapter 1
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chapters', 'ch2')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors min-h-[44px]"
            >
              Explore Chapter 2 (p. 39)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('exam', 'all')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors min-h-[44px]"
            >
              Take Exam Practice
            </button>
          </div>
        </div>

        {/* Overall Readiness Snapshot */}
        <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Overall Lab Progress</span>
            <span className="text-lg font-mono font-bold tabular-nums text-sky-700">
              {overallPct}%
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-700 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
            <div className="p-3 bg-white border border-slate-200 rounded-lg">
              <span className="text-slate-500 block">Chapter 1</span>
              <span className="text-base font-mono font-bold tabular-nums text-slate-900">
                {ch1Summary.percentage}%
              </span>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg">
              <span className="text-slate-500 block">Chapter 2 · p. 39</span>
              <span className="text-base font-mono font-bold tabular-nums text-slate-900">
                {ch2Summary.percentage}%
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 min-h-[40px]"
          >
            View Detailed Progress
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Chapter Selection Row */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Select Your Syllabus Chapter
          </h2>
          <span className="text-xs text-slate-500">Strictly scoped curriculum</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('chapters', 'ch1')}
            className="text-left p-5 bg-white border border-slate-200 rounded-xl hover:border-sky-600 transition-colors space-y-3"
          >
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-sky-700">Chapter 1 · Complete (pp. 1–24)</span>
              <span className="font-mono tabular-nums">{ch1Summary.percentage}% complete</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Introduction to Computational Systems
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Covers Systems &amp; IPO, System vs. Application Software, Von Neumann Architecture, Number
              Systems, 2’s Complement, Binary Arithmetic, Text Encoding (ASCII/Unicode), and Storage Units.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
              <span>{ch1Summary.notesRead}/{ch1Summary.notesTotal} Notes</span>
              <span aria-hidden="true">·</span>
              <span>{ch1Summary.simsDone}/{ch1Summary.simsTotal} Sims</span>
              <span aria-hidden="true">·</span>
              <span>{ch1Summary.questionsAnswered}/{ch1Summary.questionsTotal} Questions</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('chapters', 'ch2')}
            className="text-left p-5 bg-white border border-slate-200 rounded-xl hover:border-sky-600 transition-colors space-y-3"
          >
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-sky-700">Chapter 2 · Page 39 Only</span>
              <span className="font-mono tabular-nums">{ch2Summary.percentage}% complete</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              System Design &amp; Troubleshooting: Importance of Troubleshooting
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Covers the six core Page 39 pillars: Preventing Downtime, Ensuring Data Integrity,
              Improving Security (CIA), Enhancing Performance, Extending Equipment Life, and Saving Costs.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
              <span>{ch2Summary.notesRead}/{ch2Summary.notesTotal} Notes</span>
              <span aria-hidden="true">·</span>
              <span>{ch2Summary.simsDone}/{ch2Summary.simsTotal} Sims</span>
              <span aria-hidden="true">·</span>
              <span>{ch2Summary.questionsAnswered}/{ch2Summary.questionsTotal} Questions</span>
            </div>
          </button>
        </div>
      </section>

      {/* Main Dashboard Grid — All Learning & Practice Modules */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Learning Lab Modules
          </h2>
          <span className="text-xs text-slate-500">Click any card to open</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {dashboardCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-600 hover:bg-sky-50/30 transition-colors flex flex-col justify-between gap-3 min-h-[136px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {card.metric}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
