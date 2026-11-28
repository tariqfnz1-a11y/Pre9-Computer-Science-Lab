import React from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Cpu,
  Globe,
  Layers,
} from 'lucide-react';
import { ChapterId } from '../../types/simulation';
import { DashboardSectionId, LabProgressState } from '../../types/learningLab';
import { STUDY_NOTES } from '../../data/studyNotesData';
import { GLOSSARY_ENTRIES, REAL_LIFE_EXAMPLES } from '../../data/terminologyAndExamplesData';
import { SIMULATIONS } from '../../data/curriculumSimData';
import { DIAGRAM_ACTIVITIES } from '../../data/diagramActivitiesData';
import { ChapterProgressSummary } from '../../utils/progressStorage';

interface ChapterHubViewProps {
  selectedChapter: ChapterId;
  onSelectChapter: (ch: ChapterId) => void;
  progress: LabProgressState;
  ch1Summary: ChapterProgressSummary;
  ch2Summary: ChapterProgressSummary;
  onNavigate: (section: DashboardSectionId, chapterScope?: 'all' | ChapterId) => void;
}

export const ChapterHubView: React.FC<ChapterHubViewProps> = ({
  selectedChapter,
  onSelectChapter,
  progress,
  ch1Summary,
  ch2Summary,
  onNavigate,
}) => {
  const summary = selectedChapter === 'ch1' ? ch1Summary : ch2Summary;
  const chapterNotes = STUDY_NOTES.filter((n) => n.chapter === selectedChapter);
  const chapterTerms = GLOSSARY_ENTRIES.filter((g) => g.chapter === selectedChapter);
  const chapterExamples = REAL_LIFE_EXAMPLES.filter((e) => e.chapter === selectedChapter);
  const chapterSims = SIMULATIONS.filter((s) => s.chapter === selectedChapter);
  const chapterDiagrams = DIAGRAM_ACTIVITIES.filter((d) => d.chapter === selectedChapter);

  return (
    <div className="space-y-6">
      {/* Chapter Switcher Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-sky-700">Chapter Learning Workspace</span>
              <span aria-hidden="true">·</span>
              <span>
                {selectedChapter === 'ch1'
                  ? 'Textbook pp. 1–24 (Complete Chapter)'
                  : 'Textbook Page 39 (Importance of Troubleshooting Only)'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {selectedChapter === 'ch1'
                ? 'Chapter 1: Introduction to Computational Systems'
                : 'Chapter 2: Importance of Troubleshooting (Page 39)'}
            </h2>
          </div>

          <div
            className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
            role="group"
            aria-label="Choose chapter"
          >
            <button
              type="button"
              onClick={() => onSelectChapter('ch1')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                selectedChapter === 'ch1'
                  ? 'bg-sky-700 text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Chapter 1 ({ch1Summary.percentage}%)
            </button>
            <button
              type="button"
              onClick={() => onSelectChapter('ch2')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                selectedChapter === 'ch2'
                  ? 'bg-sky-700 text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Chapter 2 · p. 39 ({ch2Summary.percentage}%)
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>Chapter Completion</span>
            <span className="font-mono font-bold tabular-nums text-slate-900">
              {summary.completedUnits} / {summary.totalUnits} milestones ({summary.percentage}%)
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-700 transition-all duration-300"
              style={{ width: `${summary.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 7 Structured Chapter Elements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Learning Objectives & Study Notes */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Learning Objectives */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              1. Learning Objectives
            </h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {chapterNotes.flatMap((note) => note.learningObjectives).slice(0, 6).map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Study Notes Topics */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                2. Study Notes ({chapterNotes.length} {chapterNotes.length === 1 ? 'Topic' : 'Topics'})
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('notes', selectedChapter)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline min-h-[36px]"
              >
                Open Full Study Notes
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {chapterNotes.map((note) => {
                const isRead = progress.notesReadIds.includes(note.id);
                return (
                  <div key={note.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">
                        {note.sectionRef} · {note.pageRef}
                      </p>
                      <p className="text-sm font-semibold text-slate-900">{note.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('notes', selectedChapter)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border shrink-0 min-h-[36px] ${
                        isRead
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-sky-50'
                      }`}
                    >
                      {isRead ? 'Read' : 'Study'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. Interactive Learning Activities (Simulations & Diagram Labelling) */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              3. Interactive Learning Activities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('simulations', selectedChapter)}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-600 text-left space-y-1.5 min-h-[104px]"
              >
                <div className="flex items-center justify-between">
                  <Cpu className="w-5 h-5 text-sky-700" aria-hidden="true" />
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {chapterSims.length} Sims
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">Interactive Simulations</p>
                <p className="text-xs text-slate-600">
                  Guided demos &amp; hands-on practice drills for this chapter.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('diagrams', selectedChapter)}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-600 text-left space-y-1.5 min-h-[104px]"
              >
                <div className="flex items-center justify-between">
                  <Layers className="w-5 h-5 text-sky-700" aria-hidden="true" />
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {chapterDiagrams.length} {chapterDiagrams.length === 1 ? 'Diagram' : 'Diagrams'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">Diagram Labelling Lab</p>
                <p className="text-xs text-slate-600">
                  Label diagrams, match functions, and solve scenario prompts.
                </p>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Key Terminology, Real-Life Examples, Practice & Chapter Test */}
        <div className="lg:col-span-5 space-y-6">
          {/* 4. Key Terminology */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-sky-700" aria-hidden="true" />
                4. Key Terminology
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('dictionary', selectedChapter)}
                className="text-xs font-semibold text-sky-700 hover:underline min-h-[34px]"
              >
                All {chapterTerms.length} Terms
              </button>
            </div>
            <div className="space-y-2">
              {chapterTerms.slice(0, 4).map((t) => (
                <div key={t.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-xs font-bold text-slate-900">{t.term}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{t.simpleDefinition}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Real-Life Examples */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-700" aria-hidden="true" />
                5. Real-Life Examples
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('examples', selectedChapter)}
                className="text-xs font-semibold text-sky-700 hover:underline min-h-[34px]"
              >
                Explore ({chapterExamples.length})
              </button>
            </div>
            <div className="space-y-2">
              {chapterExamples.slice(0, 3).map((ex) => (
                <div key={ex.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-xs text-sky-700 font-semibold">{ex.context}</p>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">{ex.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{ex.scenario}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 6 & 7. Practice Questions & Chapter Test */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-sky-700" aria-hidden="true" />
              6 &amp; 7. Practice Questions &amp; Chapter Test
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onNavigate('mcqs', selectedChapter)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:border-sky-600 min-h-[42px]"
              >
                MCQs
              </button>
              <button
                type="button"
                onClick={() => onNavigate('blanks', selectedChapter)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:border-sky-600 min-h-[42px]"
              >
                Fill Blanks
              </button>
              <button
                type="button"
                onClick={() => onNavigate('truefalse', selectedChapter)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:border-sky-600 min-h-[42px]"
              >
                True / False
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shortquestions', selectedChapter)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:border-sky-600 min-h-[42px]"
              >
                Short Questions
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('exam', selectedChapter)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors min-h-[44px]"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              Launch {selectedChapter === 'ch1' ? 'Chapter 1 Test' : 'Chapter 2 (p. 39) Test'}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
