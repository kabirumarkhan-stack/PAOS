export type ProgramCategory =
  | 'Deadlock & Banker'
  | 'Page Replacement'
  | 'CPU Scheduling'
  | 'Synchronization'
  | 'AWK Scripts'
  | 'Shell Scripts'
  | 'Stacks'
  | 'Queues'
  | 'Linked Lists'
  | 'Trees'
  | 'AVL Trees'
  | 'Graphs';

export type CodeLanguage = 'c' | 'awk' | 'bash';

export interface VivaQA {
  question: string;
  answer: string;
}

export interface DataFile {
  filename: string;
  content: string;
}

export interface PaosProgram {
  id: string;
  questionNumbers: number[];
  questionLabel: string;
  title: string;
  shortTitle: string;
  category: ProgramCategory;
  language: CodeLanguage;
  filename: string;
  requiresPthread?: boolean;
  problemStatement: string;
  compileAndRun: string;
  code: string;
  dataFile?: DataFile;
  sampleOutput: string;
  keyPoints: string[];
  vivaQuestions: VivaQA[];
}
