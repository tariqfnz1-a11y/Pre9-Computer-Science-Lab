export type SimMode = 'guided' | 'practice';

export type ChapterId = 'ch1' | 'ch2';

export interface SimulationMeta {
  id: string;
  number: string;
  chapter: ChapterId;
  chapterLabel: string;
  sectionRef: string;
  pageRef: string;
  title: string;
  shortTitle: string;
  learningObjective: string;
  textbookConnection: string;
  interactionsSummary: string;
}

export interface FeedbackState {
  status: 'idle' | 'correct' | 'incorrect';
  title: string;
  message: string;
}
