import { ChapterId } from '../types/simulation';
import { LabProgressState } from '../types/learningLab';

const STORAGE_KEY = 'pre9th_cs_learning_lab_progress_v1';

export function createInitialProgress(): LabProgressState {
  return {
    notesReadIds: [],
    simsExploredIds: [],
    examplesReviewedIds: [],
    dictionaryMatchedCount: 0,
    diagramScores: {},
    mcqResults: {},
    blankResults: {},
    tfResults: {},
    shortReviewedIds: [],
    appResults: {},
    examHistory: [],
  };
}

export function loadProgress(): LabProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<LabProgressState>;
    return {
      ...createInitialProgress(),
      ...parsed,
      notesReadIds: Array.isArray(parsed.notesReadIds) ? parsed.notesReadIds : [],
      simsExploredIds: Array.isArray(parsed.simsExploredIds) ? parsed.simsExploredIds : [],
      examplesReviewedIds: Array.isArray(parsed.examplesReviewedIds) ? parsed.examplesReviewedIds : [],
      shortReviewedIds: Array.isArray(parsed.shortReviewedIds) ? parsed.shortReviewedIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      diagramScores: parsed.diagramScores ?? {},
      mcqResults: parsed.mcqResults ?? {},
      blankResults: parsed.blankResults ?? {},
      tfResults: parsed.tfResults ?? {},
      appResults: parsed.appResults ?? {},
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(state: LabProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): LabProgressState {
  const empty = createInitialProgress();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return empty;
}

export interface ChapterProgressSummary {
  completedUnits: number;
  totalUnits: number;
  percentage: number;
  notesRead: number;
  notesTotal: number;
  simsDone: number;
  simsTotal: number;
  questionsAnswered: number;
  questionsTotal: number;
  questionsCorrect: number;
}

export function computeChapterProgress(
  progress: LabProgressState,
  chapter: ChapterId,
  totals: {
    noteIds: string[];
    simIds: string[];
    diagramIds: string[];
    mcqIds: string[];
    blankIds: string[];
    tfIds: string[];
    shortIds: string[];
    appIds: string[];
  }
): ChapterProgressSummary {
  const notesRead = totals.noteIds.filter((id) => progress.notesReadIds.includes(id)).length;
  const simsDone = totals.simIds.filter((id) => progress.simsExploredIds.includes(id)).length;
  const diagramsDone = totals.diagramIds.filter(
    (id) => (progress.diagramScores[id]?.earned ?? 0) > 0
  ).length;

  const mcqAnswered = totals.mcqIds.filter((id) => id in progress.mcqResults).length;
  const mcqCorrect = totals.mcqIds.filter((id) => progress.mcqResults[id] === true).length;

  const blankAnswered = totals.blankIds.filter((id) => id in progress.blankResults).length;
  const blankCorrect = totals.blankIds.filter((id) => progress.blankResults[id] === true).length;

  const tfAnswered = totals.tfIds.filter((id) => id in progress.tfResults).length;
  const tfCorrect = totals.tfIds.filter((id) => progress.tfResults[id] === true).length;

  const shortDone = totals.shortIds.filter((id) => progress.shortReviewedIds.includes(id)).length;

  const appAnswered = totals.appIds.filter((id) => id in progress.appResults).length;
  const appCorrect = totals.appIds.filter((id) => progress.appResults[id] === true).length;

  const questionsTotal =
    totals.mcqIds.length +
    totals.blankIds.length +
    totals.tfIds.length +
    totals.shortIds.length +
    totals.appIds.length;
  const questionsAnswered = mcqAnswered + blankAnswered + tfAnswered + shortDone + appAnswered;
  const questionsCorrect = mcqCorrect + blankCorrect + tfCorrect + shortDone + appCorrect;

  const totalUnits =
    totals.noteIds.length + totals.simIds.length + totals.diagramIds.length + questionsTotal;
  const completedUnits = notesRead + simsDone + diagramsDone + questionsAnswered;
  const percentage = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;

  void chapter;
  return {
    completedUnits,
    totalUnits,
    percentage,
    notesRead,
    notesTotal: totals.noteIds.length,
    simsDone,
    simsTotal: totals.simIds.length,
    questionsAnswered,
    questionsTotal,
    questionsCorrect,
  };
}
