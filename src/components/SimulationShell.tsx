import React from 'react';
import { BookOpen, GraduationCap, Lightbulb, RotateCcw } from 'lucide-react';
import { SimMode, SimulationMeta } from '../types/simulation';

interface SimulationShellProps {
  meta: SimulationMeta;
  mode: SimMode;
  onModeChange: (mode: SimMode) => void;
  onReset: () => void;
  children: React.ReactNode;
}

export const SimulationShell: React.FC<SimulationShellProps> = ({
  meta,
  mode,
  onModeChange,
  onReset,
  children,
}) => {
  return (
    <section className="bg-white border border-slate-200 rounded-xl shadow-xs">
      {/* Header & Metadata Band */}
      <div className="p-5 sm:p-6 border-b border-slate-200">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>{meta.chapterLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{meta.sectionRef}</span>
              <span aria-hidden="true">·</span>
              <span className="text-sky-700 font-semibold">{meta.pageRef}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-balance">
              {meta.number}. {meta.title}
            </h2>
          </div>

          {/* Mode Toggle & Global Reset */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
              role="tablist"
              aria-label="Simulation mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'guided'}
                onClick={() => onModeChange('guided')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] flex items-center gap-1.5 ${
                  mode === 'guided'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Lightbulb className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Guided Demo</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'practice'}
                onClick={() => onModeChange('practice')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] flex items-center gap-1.5 ${
                  mode === 'practice'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Practice Activity</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onReset}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 min-h-[40px] flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Learning Objective & Textbook Connection */}
        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-start gap-2.5">
            <GraduationCap className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" />
            <div>
              <span className="font-semibold text-slate-900">Learning Objective: </span>
              <span className="text-slate-600 leading-relaxed">{meta.learningObjective}</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
            <div>
              <span className="font-semibold text-slate-900">Textbook Connection: </span>
              <span className="text-slate-600 leading-relaxed">{meta.textbookConnection}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Simulation Stage */}
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
};
