import { ChapterId } from './simulation';

export type DashboardSectionId =
  | 'welcome'
  | 'chapters'
  | 'notes'
  | 'simulations'
  | 'examples'
  | 'dictionary'
  | 'diagrams'
  | 'mcqs'
  | 'blanks'
  | 'truefalse'
  | 'shortquestions'
  | 'exam'
  | 'progress';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface StudyNoteTopic {
  id: string;
  chapter: ChapterId;
  sectionRef: string;
  pageRef: string;
  title: string;
  learningObjectives: string[];
  simpleExplanation: string;
  textbookDefinition: string;
  conceptFlow: {
    concept: string;
    howItWorks: string;
    realLifeExample: string;
    whyItMatters: string;
  };
  differences?: {
    heading: string;
    leftTitle: string;
    rightTitle: string;
    rows: { aspect: string; left: string; right: string }[];
  };
  examPoints: string[];
  misconceptions: string[];
  revisionSummary: string;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  chapter: ChapterId;
  sectionRef: string;
  simpleDefinition: string;
  technicalExplanation: string;
  practicalExample: string;
  relatedTerm?: string;
}

export type ExampleContext = 'School' | 'Home' | 'Mobile Phones' | 'Computers' | 'Offices';

export interface RealLifeExampleItem {
  id: string;
  chapter: ChapterId;
  topic: string;
  context: ExampleContext;
  title: string;
  scenario: string;
  explanation: string;
  quickCheckPrompt: string;
  quickCheckOptions: string[];
  quickCheckAnswer: string;
}

export interface McqQuestion {
  id: string;
  chapter: ChapterId;
  topic: string;
  difficulty: DifficultyLevel;
  questionType: 'Factual' | 'Conceptual' | 'Application';
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface BlankQuestion {
  id: string;
  chapter: ChapterId;
  topic: string;
  difficulty: DifficultyLevel;
  promptBefore: string;
  promptAfter: string;
  answer: string;
  acceptedVariations: string[];
  explanation: string;
}

export interface TrueFalseQuestion {
  id: string;
  chapter: ChapterId;
  topic: string;
  difficulty: DifficultyLevel;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface ShortQuestionItem {
  id: string;
  chapter: ChapterId;
  topic: string;
  difficulty: DifficultyLevel;
  marks: number;
  question: string;
  modelAnswer: string;
  markingPoints: string[];
}

export interface ApplicationQuestionItem {
  id: string;
  chapter: ChapterId;
  topic: string;
  difficulty: DifficultyLevel;
  context: 'School Laboratory' | 'Everyday Situation' | 'Office & Home';
  scenario: string;
  problemQuestion: string;
  options: string[];
  correctOption: string;
  solutionExplanation: string;
}

export interface ExamAttemptRecord {
  id: string;
  scope: 'all' | ChapterId;
  label: string;
  score: number;
  total: number;
  percentage: number;
  timestamp: string;
}

export interface LabProgressState {
  notesReadIds: string[];
  simsExploredIds: string[];
  examplesReviewedIds: string[];
  dictionaryMatchedCount: number;
  diagramScores: Record<string, { earned: number; total: number }>;
  mcqResults: Record<string, boolean>;
  blankResults: Record<string, boolean>;
  tfResults: Record<string, boolean>;
  shortReviewedIds: string[];
  appResults: Record<string, boolean>;
  examHistory: ExamAttemptRecord[];
}
