import { programsPart1 } from './programsPart1';
import { programsPart2 } from './programsPart2';
import type { PaosProgram, ProgramCategory } from '../types/program';

export const PAOS_PROGRAMS: PaosProgram[] = [...programsPart1, ...programsPart2];

export const PROGRAM_CATEGORIES: Array<'All' | ProgramCategory> = [
  'All',
  'Deadlock & Banker',
  'Page Replacement',
  'CPU Scheduling',
  'Synchronization',
  'AWK Scripts',
  'Shell Scripts',
];

/**
 * Resolves any exam question number from Q1 through Q30 to its matching program
 * (Q22-Q30 map to Q1-Q9 per the PAOS Practical Exam sheet).
 */
export function findProgramByQuestionNumber(qNum: number): PaosProgram | undefined {
  return PAOS_PROGRAMS.find((program) => program.questionNumbers.includes(qNum));
}
