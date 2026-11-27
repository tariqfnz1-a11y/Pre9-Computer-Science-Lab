import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Info,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ChapterId } from '../types/simulation';
import {
  DIAGRAM_ACTIVITIES,
  DiagramActivitySpec,
  DiagramId,
} from '../data/diagramActivitiesData';
import { DiagramIllustration, SlotVisualState } from './DiagramIllustration';

type SubActivityTab = 'label' | 'identify' | 'match' | 'reallife';

interface DiagramLabViewProps {
  chapterFilter: 'all' | ChapterId;
  resetSignal: number;
  onScoreChange?: (diagramId: string, earned: number, total: number) => void;
}

interface ActivityProgress {
  placedLabels: Record<number, string>;
  labelChecked: boolean;
  identifyChoice: string;
  identifyChecked: boolean;
  matchChoices: Record<string, string>;
  matchChecked: boolean;
  realLifeChoices: Record<string, string>;
  realLifeChecked: boolean;
}

function createEmptyProgress(): ActivityProgress {
  return {
    placedLabels: {},
    labelChecked: false,
    identifyChoice: '',
    identifyChecked: false,
    matchChoices: {},
    matchChecked: false,
    realLifeChoices: {},
    realLifeChecked: false,
  };
}

function deterministicShuffle<T>(items: T[], seedOffset: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 7 + seedOffset * 3 + 1) % (i + 1);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

export const DiagramLabView: React.FC<DiagramLabViewProps> = ({
  chapterFilter,
  resetSignal,
  onScoreChange,
}) => {
  const visibleDiagrams = useMemo(
    () =>
      chapterFilter === 'all'
        ? DIAGRAM_ACTIVITIES
        : DIAGRAM_ACTIVITIES.filter((d) => d.chapter === chapterFilter),
    [chapterFilter]
  );

  const [activeDiagramId, setActiveDiagramId] = useState<DiagramId>(
    DIAGRAM_ACTIVITIES[0].id
  );
  const [activeTab, setActiveTab] = useState<SubActivityTab>('label');
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedSlotNum, setSelectedSlotNum] = useState<number | null>(null);
  const [progressByDiagram, setProgressByDiagram] = useState<
    Record<DiagramId, ActivityProgress>
  >({
    'fig1-1': createEmptyProgress(),
    'fig1-2': createEmptyProgress(),
    'fig1-5-ladder': createEmptyProgress(),
    'ch2-p39-hub': createEmptyProgress(),
  });

  // Ensure active diagram matches chapter filter
  useEffect(() => {
    if (!visibleDiagrams.some((d) => d.id === activeDiagramId)) {
      if (visibleDiagrams[0]) {
        setActiveDiagramId(visibleDiagrams[0].id);
      }
    }
  }, [visibleDiagrams, activeDiagramId]);

  // Global reset signal
  useEffect(() => {
    if (resetSignal > 0) {
      setProgressByDiagram({
        'fig1-1': createEmptyProgress(),
        'fig1-2': createEmptyProgress(),
        'fig1-5-ladder': createEmptyProgress(),
        'ch2-p39-hub': createEmptyProgress(),
      });
      setSelectedWord(null);
      setSelectedSlotNum(null);
      setActiveTab('label');
    }
  }, [resetSignal]);

  const activeSpec: DiagramActivitySpec =
    visibleDiagrams.find((d) => d.id === activeDiagramId) ??
    visibleDiagrams[0] ??
    DIAGRAM_ACTIVITIES[0];

  const progress = progressByDiagram[activeSpec.id];

  const updateProgress = (
    updater: (prev: ActivityProgress) => ActivityProgress
  ) => {
    setProgressByDiagram((prev) => ({
      ...prev,
      [activeSpec.id]: updater(prev[activeSpec.id]),
    }));
  };

  // Shuffled function options for "Match Component with Function"
  const shuffledFunctions = useMemo(() => {
    const seed = activeSpec.id.length + activeSpec.slots.length;
    return deterministicShuffle(
      activeSpec.slots.map((s) => ({
        id: s.id,
        correctLabel: s.correctLabel,
        functionText: s.functionText,
      })),
      seed
    );
  }, [activeSpec]);

  // Used labels in Label the Diagram
  const usedLabels = useMemo(
    () => new Set(Object.values(progress.placedLabels)),
    [progress.placedLabels]
  );

  // Assign a label to a slot number (used by both click/tap and drag-and-drop)
  const assignLabelToSlot = (slotNum: number, label: string) => {
    if (progress.labelChecked) return;
    updateProgress((prev) => {
      const next = { ...prev.placedLabels };
      // Remove label if already placed on another slot so each word bank label stays unique
      Object.keys(next).forEach((k) => {
        const keyNum = Number(k);
        if (next[keyNum] === label) {
          delete next[keyNum];
        }
      });
      next[slotNum] = label;
      return { ...prev, placedLabels: next };
    });
    setSelectedWord(null);
    setSelectedSlotNum(null);
  };

  const handleWordBankClick = (word: string) => {
    if (progress.labelChecked) return;
    if (selectedSlotNum !== null) {
      assignLabelToSlot(selectedSlotNum, word);
      return;
    }
    setSelectedWord((prev) => (prev === word ? null : word));
  };

  const handleSlotClick = (slotNum: number) => {
    if (activeTab !== 'label' || progress.labelChecked) return;
    if (selectedWord) {
      assignLabelToSlot(slotNum, selectedWord);
      return;
    }
    if (progress.placedLabels[slotNum]) {
      // Clear placed label on tap when no word is selected
      updateProgress((prev) => {
        const next = { ...prev.placedLabels };
        delete next[slotNum];
        return { ...prev, placedLabels: next };
      });
      return;
    }
    setSelectedSlotNum((prev) => (prev === slotNum ? null : slotNum));
  };

  const clearLabelSlot = (slotNum: number) => {
    if (progress.labelChecked) return;
    updateProgress((prev) => {
      const next = { ...prev.placedLabels };
      delete next[slotNum];
      return { ...prev, placedLabels: next };
    });
  };

  // Compute SVG visual states depending on active sub-activity tab
  const slotStates: Record<number, SlotVisualState> = useMemo(() => {
    const states: Record<number, SlotVisualState> = {};
    if (activeTab === 'label') {
      activeSpec.slots.forEach((slot) => {
        if (progress.labelChecked) {
          const placed = progress.placedLabels[slot.num];
          states[slot.num] =
            placed === slot.correctLabel ? 'correct' : 'incorrect';
        } else if (selectedSlotNum === slot.num) {
          states[slot.num] = 'selected';
        } else {
          states[slot.num] = 'idle';
        }
      });
    } else if (activeTab === 'identify') {
      const targetNum = activeSpec.identifyQuestion.highlightSlotNum;
      activeSpec.slots.forEach((slot) => {
        if (slot.num === targetNum) {
          if (progress.identifyChecked) {
            states[slot.num] =
              progress.identifyChoice ===
              activeSpec.identifyQuestion.correctLabel
                ? 'correct'
                : 'incorrect';
          } else {
            states[slot.num] = 'highlight';
          }
        } else {
          states[slot.num] = 'idle';
        }
      });
    } else {
      activeSpec.slots.forEach((slot) => {
        states[slot.num] = 'idle';
      });
    }
    return states;
  }, [activeTab, activeSpec, progress, selectedSlotNum]);

  // Display labels in SVG (blank/placed during 'label'; hidden target for 'identify'; full answers in 'match'/'reallife' as reference)
  const displayedDiagramLabels: Record<number, string> = useMemo(() => {
    const map: Record<number, string> = {};
    if (activeTab === 'label') {
      return progress.placedLabels;
    }
    if (activeTab === 'identify') {
      activeSpec.slots.forEach((s) => {
        if (s.num === activeSpec.identifyQuestion.highlightSlotNum) {
          map[s.num] = progress.identifyChecked
            ? s.correctLabel
            : 'Identify Me';
        } else {
          map[s.num] = s.correctLabel;
        }
      });
      return map;
    }
    activeSpec.slots.forEach((s) => {
      map[s.num] = s.correctLabel;
    });
    return map;
  }, [activeTab, activeSpec, progress.placedLabels, progress.identifyChecked]);

  // Score calculations
  const labelScore = activeSpec.slots.filter(
    (s) => progress.placedLabels[s.num] === s.correctLabel
  ).length;
  const labelTotal = activeSpec.slots.length;
  const allLabelsPlaced =
    Object.keys(progress.placedLabels).length === activeSpec.slots.length;

  const identifyScore =
    progress.identifyChecked &&
    progress.identifyChoice === activeSpec.identifyQuestion.correctLabel
      ? 1
      : 0;
  const identifyTotal = 1;

  const matchScore = activeSpec.slots.filter(
    (s) => progress.matchChoices[s.id] === s.functionText
  ).length;
  const matchTotal = activeSpec.slots.length;
  const allMatched = activeSpec.slots.every(
    (s) => Boolean(progress.matchChoices[s.id])
  );

  const realLifeScore = activeSpec.realLifeQuestions.filter(
    (q) => progress.realLifeChoices[q.id] === q.correctTarget
  ).length;
  const realLifeTotal = activeSpec.realLifeQuestions.length;
  const allRealLifeAnswered = activeSpec.realLifeQuestions.every((q) =>
    Boolean(progress.realLifeChoices[q.id])
  );

  const totalPossible = labelTotal + identifyTotal + matchTotal + realLifeTotal;
  const totalEarned =
    (progress.labelChecked ? labelScore : 0) +
    (progress.identifyChecked ? identifyScore : 0) +
    (progress.matchChecked ? matchScore : 0) +
    (progress.realLifeChecked ? realLifeScore : 0);

  useEffect(() => {
    if (
      onScoreChange &&
      (progress.labelChecked ||
        progress.identifyChecked ||
        progress.matchChecked ||
        progress.realLifeChecked)
    ) {
      onScoreChange(activeSpec.id, totalEarned, totalPossible);
    }
  }, [
    activeSpec.id,
    totalEarned,
    totalPossible,
    progress.labelChecked,
    progress.identifyChecked,
    progress.matchChecked,
    progress.realLifeChecked,
    onScoreChange,
  ]);

  const retryActiveDiagram = () => {
    setProgressByDiagram((prev) => ({
      ...prev,
      [activeSpec.id]: createEmptyProgress(),
    }));
    setSelectedWord(null);
    setSelectedSlotNum(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Diagram Selector Sidebar */}
      <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
        <p className="px-2.5 py-1.5 text-xs font-semibold text-slate-500">
          Select Textbook Diagram
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
          {visibleDiagrams.map((spec) => {
            const isActive = spec.id === activeSpec.id;
            const p = progressByDiagram[spec.id];
            const specTotal =
              spec.slots.length +
              1 +
              spec.slots.length +
              spec.realLifeQuestions.length;
            const specEarned =
              (p.labelChecked
                ? spec.slots.filter(
                    (s) => p.placedLabels[s.num] === s.correctLabel
                  ).length
                : 0) +
              (p.identifyChecked &&
              p.identifyChoice === spec.identifyQuestion.correctLabel
                ? 1
                : 0) +
              (p.matchChecked
                ? spec.slots.filter(
                    (s) => p.matchChoices[s.id] === s.functionText
                  ).length
                : 0) +
              (p.realLifeChecked
                ? spec.realLifeQuestions.filter(
                    (q) => p.realLifeChoices[q.id] === q.correctTarget
                  ).length
                : 0);

            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => {
                  setActiveDiagramId(spec.id);
                  setSelectedWord(null);
                  setSelectedSlotNum(null);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors min-h-[56px] ${
                  isActive
                    ? 'bg-sky-50 border-sky-600 text-slate-900'
                    : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="font-mono font-semibold text-sky-700 truncate">
                    {spec.chapter === 'ch1' ? 'Ch 1' : 'Ch 2 · p. 39'}
                  </span>
                  <span className="font-mono tabular-nums text-slate-600 shrink-0">
                    {specEarned}/{specTotal}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                  {spec.title}
                </p>
                {spec.isSimplifiedIllustration && (
                  <p className="text-[11px] text-amber-800 mt-0.5">
                    Simplified illustration (p. 39)
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Active Diagram Workspace Stage */}
      <div className="lg:col-span-8 xl:col-span-9 min-w-0 bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Stage Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-sky-700">
                  {activeSpec.chapterLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activeSpec.figureRef}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {activeSpec.title}
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
              <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">
                Total Score:{' '}
                <span className="font-mono font-bold tabular-nums text-slate-900">
                  {totalEarned} / {totalPossible}
                </span>
              </div>
              <button
                type="button"
                onClick={retryActiveDiagram}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors min-h-[38px]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Retry Activity
              </button>
            </div>
          </div>

          {/* Illustration Accuracy / Simplified Disclosure Notice */}
          <div
            className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs sm:text-sm ${
              activeSpec.isSimplifiedIllustration
                ? 'bg-amber-50 border-amber-200 text-amber-950'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <Info
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                activeSpec.isSimplifiedIllustration
                  ? 'text-amber-700'
                  : 'text-sky-700'
              }`}
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <span className="font-semibold">
                {activeSpec.isSimplifiedIllustration
                  ? 'Simplified Educational Illustration: '
                  : 'Textbook Illustration Source: '}
              </span>
              {activeSpec.illustrationNote}
            </p>
          </div>

          {/* 4 Sub-Activity Tabs */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1"
            role="tablist"
            aria-label="Diagram activity modes"
          >
            {[
              {
                id: 'label' as const,
                step: '1',
                title: 'Label the Diagram',
                status: progress.labelChecked
                  ? `${labelScore}/${labelTotal}`
                  : `${Object.keys(progress.placedLabels).length}/${labelTotal}`,
              },
              {
                id: 'identify' as const,
                step: '2',
                title: 'Identify Component',
                status: progress.identifyChecked
                  ? `${identifyScore}/1`
                  : progress.identifyChoice
                    ? 'Ready'
                    : '0/1',
              },
              {
                id: 'match' as const,
                step: '3',
                title: 'Match Function',
                status: progress.matchChecked
                  ? `${matchScore}/${matchTotal}`
                  : `${Object.keys(progress.matchChoices).length}/${matchTotal}`,
              },
              {
                id: 'reallife' as const,
                step: '4',
                title: 'Real-Life Example',
                status: progress.realLifeChecked
                  ? `${realLifeScore}/${realLifeTotal}`
                  : `${Object.keys(progress.realLifeChoices).length}/${realLifeTotal}`,
              },
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-start px-3 py-2.5 rounded-lg border text-left transition-colors min-h-[54px] ${
                    isSelected
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="w-full flex items-center justify-between text-[11px] opacity-90">
                    <span className="font-mono font-semibold">
                      Task {tab.step}
                    </span>
                    <span className="font-mono tabular-nums">{tab.status}</span>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold mt-0.5 leading-tight">
                    {tab.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Body */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Interactive Diagram Canvas shown in Label & Identify tabs (and collapsible/reference in others) */}
          {(activeTab === 'label' || activeTab === 'identify') && (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>
                  {activeTab === 'label'
                    ? 'Drag a label from the Word Bank onto a numbered slot, or click a label and click a slot.'
                    : `Examine highlighted slot #${activeSpec.identifyQuestion.highlightSlotNum} in the diagram below.`}
                </span>
                {activeTab === 'label' && !progress.labelChecked && (
                  <span className="text-slate-500">
                    Tip: Click a filled slot to remove its label.
                  </span>
                )}
              </div>
              <DiagramIllustration
                diagramId={activeSpec.id}
                slotStates={slotStates}
                placedLabels={displayedDiagramLabels}
                onSlotClick={handleSlotClick}
                onDropLabel={assignLabelToSlot}
              />
            </div>
          )}

          {/* TAB 1: LABEL THE DIAGRAM */}
          {activeTab === 'label' && (
            <div className="space-y-5">
              {/* Word Bank */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    Word Bank
                  </h3>
                  <span className="text-xs text-slate-500">
                    {selectedWord
                      ? `Selected: "${selectedWord}" — click any numbered diagram slot`
                      : selectedSlotNum !== null
                        ? `Slot #${selectedSlotNum} selected — click a label below`
                        : 'Select or drag labels to numbered diagram slots'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {activeSpec.wordBank.map((word) => {
                    const isUsed = usedLabels.has(word);
                    const isSelected = selectedWord === word;
                    return (
                      <button
                        key={word}
                        type="button"
                        draggable={!progress.labelChecked}
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', word);
                          setSelectedWord(word);
                        }}
                        onClick={() => handleWordBankClick(word)}
                        disabled={progress.labelChecked}
                        className={`px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors min-h-[44px] ${
                          isSelected
                            ? 'bg-sky-700 border-sky-700 text-white'
                            : isUsed
                              ? 'bg-slate-200 border-slate-300 text-slate-600'
                              : 'bg-white border-slate-300 text-slate-800 hover:border-sky-600 hover:bg-sky-50'
                        } disabled:cursor-default`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Accessible Numbered Slot List (for mobile tapping & keyboard clarity) */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900">
                  Numbered Diagram Slots
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeSpec.slots.map((slot) => {
                    const placed = progress.placedLabels[slot.num] ?? '';
                    const isCorrect =
                      progress.labelChecked && placed === slot.correctLabel;
                    const isIncorrect =
                      progress.labelChecked && placed !== slot.correctLabel;
                    const isSelected =
                      !progress.labelChecked && selectedSlotNum === slot.num;

                    return (
                      <div
                        key={slot.id}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const dropped = e.dataTransfer.getData('text/plain');
                          if (dropped) assignLabelToSlot(slot.num, dropped);
                        }}
                        className={`p-3.5 rounded-xl border transition-colors ${
                          isCorrect
                            ? 'bg-emerald-50 border-emerald-300'
                            : isIncorrect
                              ? 'bg-rose-50 border-rose-300'
                              : isSelected
                                ? 'bg-sky-50 border-sky-500'
                                : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleSlotClick(slot.num)}
                            disabled={progress.labelChecked}
                            className="flex-1 flex items-center gap-2.5 text-left min-h-[40px]"
                          >
                            <span className="w-6 h-6 rounded-full bg-slate-800 text-white text-xs font-mono font-bold inline-flex items-center justify-center shrink-0">
                              {slot.num}
                            </span>
                            <span
                              className={`text-sm font-semibold ${
                                placed ? 'text-slate-900' : 'text-slate-400'
                              }`}
                            >
                              {placed || 'Tap or drop label here'}
                            </span>
                          </button>

                          {!progress.labelChecked && placed && (
                            <button
                              type="button"
                              onClick={() => clearLabelSlot(slot.num)}
                              className="px-2 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded bg-white min-h-[34px]"
                            >
                              Clear
                            </button>
                          )}

                          {progress.labelChecked && (
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                                isCorrect ? 'text-emerald-800' : 'text-rose-800'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                  />
                                  Correct
                                </>
                              ) : (
                                <>
                                  <XCircle
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                  />
                                  Incorrect
                                </>
                              )}
                            </span>
                          )}
                        </div>

                        {progress.labelChecked && (
                          <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 text-xs space-y-1">
                            {isIncorrect && (
                              <p className="font-semibold text-rose-900">
                                Correct label: {slot.correctLabel}
                              </p>
                            )}
                            <p className="text-slate-700 leading-relaxed">
                              {slot.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <div className="text-sm text-slate-700">
                  {progress.labelChecked ? (
                    <span className="font-semibold">
                      Labelling Score:{' '}
                      <span className="font-mono tabular-nums text-slate-900">
                        {labelScore} / {labelTotal}
                      </span>
                    </span>
                  ) : (
                    <span>
                      Placed:{' '}
                      <span className="font-mono tabular-nums font-semibold">
                        {Object.keys(progress.placedLabels).length} /{' '}
                        {labelTotal}
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      updateProgress((prev) => ({
                        ...prev,
                        placedLabels: {},
                        labelChecked: false,
                      }));
                      setSelectedWord(null);
                      setSelectedSlotNum(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Retry Labelling
                  </button>

                  {!progress.labelChecked ? (
                    <button
                      type="button"
                      disabled={!allLabelsPlaced}
                      onClick={() =>
                        updateProgress((prev) => ({
                          ...prev,
                          labelChecked: true,
                        }))
                      }
                      className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-45 disabled:cursor-not-allowed min-h-[42px]"
                    >
                      Check Labels
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('identify')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-800 rounded-lg hover:bg-slate-900 min-h-[42px]"
                    >
                      Next: Identify Component
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: IDENTIFY THE COMPONENT */}
          {activeTab === 'identify' && (
            <div className="space-y-5">
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-start gap-2.5">
                  <HelpCircle
                    className="w-5 h-5 text-sky-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      Identify the Highlighted Component
                    </h3>
                    <p className="text-sm text-slate-700 mt-1">
                      {activeSpec.identifyQuestion.prompt}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeSpec.identifyQuestion.options.map((opt) => {
                    const isPicked = progress.identifyChoice === opt;
                    const isCorrectOpt =
                      opt === activeSpec.identifyQuestion.correctLabel;
                    let cardStyle =
                      'bg-white border-slate-300 text-slate-800 hover:border-sky-600 hover:bg-sky-50';
                    if (progress.identifyChecked) {
                      if (isCorrectOpt) {
                        cardStyle =
                          'bg-emerald-50 border-emerald-500 text-emerald-950';
                      } else if (isPicked && !isCorrectOpt) {
                        cardStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                      } else {
                        cardStyle = 'bg-white border-slate-200 text-slate-500';
                      }
                    } else if (isPicked) {
                      cardStyle = 'bg-sky-50 border-sky-700 text-sky-950';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={progress.identifyChecked}
                        onClick={() =>
                          updateProgress((prev) => ({
                            ...prev,
                            identifyChoice: opt,
                          }))
                        }
                        className={`p-3.5 rounded-lg border text-left text-sm font-medium transition-colors flex items-center justify-between gap-2 min-h-[48px] ${cardStyle}`}
                      >
                        <span>{opt}</span>
                        {progress.identifyChecked && isCorrectOpt && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-700 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        {progress.identifyChecked &&
                          isPicked &&
                          !isCorrectOpt && (
                            <XCircle
                              className="w-4 h-4 text-rose-700 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                      </button>
                    );
                  })}
                </div>

                {progress.identifyChecked && (
                  <div
                    className={`p-3.5 rounded-lg border text-sm space-y-1 ${
                      identifyScore === 1
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <p className="font-semibold flex items-center gap-1.5">
                      {identifyScore === 1 ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          Correct Answer
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          Incorrect — Correct Answer:{' '}
                          {activeSpec.identifyQuestion.correctLabel}
                        </>
                      )}
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      {activeSpec.identifyQuestion.explanation}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <div className="text-sm text-slate-700">
                  Score:{' '}
                  <span className="font-mono font-bold tabular-nums text-slate-900">
                    {progress.identifyChecked ? identifyScore : 0} /{' '}
                    {identifyTotal}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      updateProgress((prev) => ({
                        ...prev,
                        identifyChoice: '',
                        identifyChecked: false,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Retry
                  </button>
                  {!progress.identifyChecked ? (
                    <button
                      type="button"
                      disabled={!progress.identifyChoice}
                      onClick={() =>
                        updateProgress((prev) => ({
                          ...prev,
                          identifyChecked: true,
                        }))
                      }
                      className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-45 disabled:cursor-not-allowed min-h-[42px]"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('match')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-800 rounded-lg hover:bg-slate-900 min-h-[42px]"
                    >
                      Next: Match Function
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: MATCH COMPONENT WITH ITS FUNCTION */}
          {activeTab === 'match' && (
            <div className="space-y-5">
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
                <BookOpen
                  className="w-4 h-4 text-sky-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  Match each component or concept from{' '}
                  <span className="font-semibold text-slate-900">
                    {activeSpec.title}
                  </span>{' '}
                  with its exact textbook function.
                </p>
              </div>

              <div className="space-y-3">
                {activeSpec.slots.map((slot) => {
                  const chosen = progress.matchChoices[slot.id] ?? '';
                  const isCorrect =
                    progress.matchChecked && chosen === slot.functionText;
                  const isIncorrect =
                    progress.matchChecked && chosen !== slot.functionText;

                  return (
                    <div
                      key={slot.id}
                      className={`p-4 rounded-xl border transition-colors space-y-2.5 ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-300'
                          : isIncorrect
                            ? 'bg-rose-50 border-rose-300'
                            : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 md:w-1/3">
                          <span className="w-6 h-6 rounded-full bg-slate-800 text-white text-xs font-mono font-bold inline-flex items-center justify-center shrink-0">
                            {slot.num}
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {slot.correctLabel}
                          </span>
                        </div>

                        <div className="md:w-2/3 flex items-center gap-2">
                          <select
                            aria-label={`Select function for ${slot.correctLabel}`}
                            disabled={progress.matchChecked}
                            value={chosen}
                            onChange={(e) =>
                              updateProgress((prev) => ({
                                ...prev,
                                matchChoices: {
                                  ...prev.matchChoices,
                                  [slot.id]: e.target.value,
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 min-h-[44px]"
                          >
                            <option value="">
                              -- Choose matching function --
                            </option>
                            {shuffledFunctions.map((fn) => (
                              <option key={fn.id} value={fn.functionText}>
                                {fn.functionText}
                              </option>
                            ))}
                          </select>

                          {progress.matchChecked && (
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                                isCorrect ? 'text-emerald-800' : 'text-rose-800'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                  />
                                  Correct
                                </>
                              ) : (
                                <>
                                  <XCircle
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                  />
                                  Incorrect
                                </>
                              )}
                            </span>
                          )}
                        </div>
                      </div>

                      {progress.matchChecked && (
                        <div className="pt-2 border-t border-slate-200/80 text-xs space-y-1">
                          {isIncorrect && (
                            <p className="font-semibold text-rose-900">
                              Correct function: {slot.functionText}
                            </p>
                          )}
                          <p className="text-slate-700 leading-relaxed">
                            {slot.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <div className="text-sm text-slate-700">
                  {progress.matchChecked ? (
                    <span className="font-semibold">
                      Matching Score:{' '}
                      <span className="font-mono tabular-nums text-slate-900">
                        {matchScore} / {matchTotal}
                      </span>
                    </span>
                  ) : (
                    <span>
                      Matched:{' '}
                      <span className="font-mono tabular-nums font-semibold">
                        {Object.keys(progress.matchChoices).length} /{' '}
                        {matchTotal}
                      </span>
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      updateProgress((prev) => ({
                        ...prev,
                        matchChoices: {},
                        matchChecked: false,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Retry Matching
                  </button>
                  {!progress.matchChecked ? (
                    <button
                      type="button"
                      disabled={!allMatched}
                      onClick={() =>
                        updateProgress((prev) => ({
                          ...prev,
                          matchChecked: true,
                        }))
                      }
                      className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-45 disabled:cursor-not-allowed min-h-[42px]"
                    >
                      Check Matches
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('reallife')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-800 rounded-lg hover:bg-slate-900 min-h-[42px]"
                    >
                      Next: Real-Life Example
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: IDENTIFY FROM REAL-LIFE EXAMPLE */}
          {activeTab === 'reallife' && (
            <div className="space-y-5">
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
                <Sparkles
                  className="w-4 h-4 text-sky-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  Read each everyday school, home, or computing scenario and
                  identify the matching component or concept from the word bank.
                </p>
              </div>

              <div className="space-y-4">
                {activeSpec.realLifeQuestions.map((q, idx) => {
                  const chosen = progress.realLifeChoices[q.id] ?? '';
                  const isCorrect =
                    progress.realLifeChecked && chosen === q.correctTarget;
                  const isIncorrect =
                    progress.realLifeChecked && chosen !== q.correctTarget;

                  return (
                    <div
                      key={q.id}
                      className={`p-4 rounded-xl border space-y-3 ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-300'
                          : isIncorrect
                            ? 'bg-rose-50 border-rose-300'
                            : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                          Scenario {idx + 1}: {q.scenario}
                        </p>
                        {progress.realLifeChecked && (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                              isCorrect ? 'text-emerald-800' : 'text-rose-800'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2
                                  className="w-4 h-4"
                                  aria-hidden="true"
                                />
                                Correct
                              </>
                            ) : (
                              <>
                                <XCircle
                                  className="w-4 h-4"
                                  aria-hidden="true"
                                />
                                Incorrect
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {activeSpec.wordBank.map((option) => {
                          const isSelected = chosen === option;
                          const isRightOption = option === q.correctTarget;
                          let btnClass =
                            'bg-slate-50 border-slate-300 text-slate-800 hover:bg-sky-50 hover:border-sky-600';
                          if (progress.realLifeChecked) {
                            if (isRightOption) {
                              btnClass =
                                'bg-emerald-100 border-emerald-600 text-emerald-950';
                            } else if (isSelected && !isRightOption) {
                              btnClass =
                                'bg-rose-100 border-rose-500 text-rose-950';
                            } else {
                              btnClass =
                                'bg-white border-slate-200 text-slate-400';
                            }
                          } else if (isSelected) {
                            btnClass =
                              'bg-sky-700 border-sky-700 text-white';
                          }

                          return (
                            <button
                              key={option}
                              type="button"
                              disabled={progress.realLifeChecked}
                              onClick={() =>
                                updateProgress((prev) => ({
                                  ...prev,
                                  realLifeChoices: {
                                    ...prev.realLifeChoices,
                                    [q.id]: option,
                                  },
                                }))
                              }
                              className={`px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors min-h-[42px] ${btnClass}`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>

                      {progress.realLifeChecked && (
                        <div className="pt-2 border-t border-slate-200/80 text-xs space-y-1">
                          {isIncorrect && (
                            <p className="font-semibold text-rose-900">
                              Correct answer: {q.correctTarget}
                            </p>
                          )}
                          <p className="text-slate-700 leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <div className="text-sm text-slate-700">
                  {progress.realLifeChecked ? (
                    <span className="font-semibold">
                      Real-Life Score:{' '}
                      <span className="font-mono tabular-nums text-slate-900">
                        {realLifeScore} / {realLifeTotal}
                      </span>
                    </span>
                  ) : (
                    <span>
                      Answered:{' '}
                      <span className="font-mono tabular-nums font-semibold">
                        {Object.keys(progress.realLifeChoices).length} /{' '}
                        {realLifeTotal}
                      </span>
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      updateProgress((prev) => ({
                        ...prev,
                        realLifeChoices: {},
                        realLifeChecked: false,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Retry Examples
                  </button>
                  {!progress.realLifeChecked && (
                    <button
                      type="button"
                      disabled={!allRealLifeAnswered}
                      onClick={() =>
                        updateProgress((prev) => ({
                          ...prev,
                          realLifeChecked: true,
                        }))
                      }
                      className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-45 disabled:cursor-not-allowed min-h-[42px]"
                    >
                      Check Answers
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
