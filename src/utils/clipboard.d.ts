export function copyTextToClipboard(text: string): Promise<boolean>;

export function formatProblemBundle(item: {
  questionLabel: string;
  title: string;
  problemStatement: string;
  filename: string;
  compileAndRun: string;
  code: string;
  dataFile?: { filename: string; content: string };
}): string;
