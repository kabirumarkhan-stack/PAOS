import { useState } from 'react';
import {
  CaretDown,
  CaretUp,
  DownloadSimple,
  FileCode,
  FileText,
  Lightbulb,
  Question,
  TerminalWindow,
} from '@phosphor-icons/react';
import type { PaosProgram } from '../types/program';
import { CopyButton } from './CopyButton';
import { formatProblemBundle } from '../utils/clipboard';

interface ProgramCardProps {
  program: PaosProgram;
  isHighlighted?: boolean;
}

const LANGUAGE_BADGE: Record<PaosProgram['language'], { label: string; classes: string }> = {
  c: {
    label: 'C',
    classes: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  awk: {
    label: 'AWK',
    classes: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  bash: {
    label: 'BASH',
    classes: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
};

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ProgramCard({ program, isHighlighted = false }: ProgramCardProps) {
  const [activePanel, setActivePanel] = useState<'none' | 'output' | 'theory' | 'viva'>('none');
  const [showLineNumbers, setShowLineNumbers] = useState(false);

  const langBadge = LANGUAGE_BADGE[program.language];
  const codeLines = program.code.split('\n');

  function togglePanel(panel: 'output' | 'theory' | 'viva') {
    setActivePanel((prev) => (prev === panel ? 'none' : panel));
  }

  return (
    <article
      id={program.id}
      className={`scroll-mt-28 rounded-xl bg-[#12161f] border transition-colors duration-200 ${
        isHighlighted
          ? 'border-blue-500 ring-2 ring-blue-500/20'
          : 'border-zinc-800 hover:border-zinc-700'
      }`}
    >
      {/* Card Header */}
      <div className="px-4 py-4 sm:px-6 border-b border-zinc-800 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-blue-600/20 text-blue-300 border border-blue-500/30 tracking-tight">
              {program.questionLabel}
            </span>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border ${langBadge.classes}`}
            >
              {langBadge.label}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-800/90 text-zinc-300 border border-zinc-700">
              {program.category}
            </span>
            {program.requiresPthread && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-mono font-medium bg-rose-500/15 text-rose-300 border border-rose-500/30">
                -pthread
              </span>
            )}
          </div>
          <h2 className="text-lg sm:text-xl font-semibold text-zinc-100 tracking-tight leading-snug">
            {program.title}
          </h2>
          <p className="mt-1 text-xs font-mono text-zinc-400 break-all">{program.filename}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <CopyButton
            text={formatProblemBundle(program)}
            label="Copy All"
            copiedLabel="Bundle Copied"
            variant="secondary"
          />
          <button
            type="button"
            onClick={() => downloadTextFile(program.filename, program.code)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-zinc-700 bg-zinc-800 text-zinc-100 hover:bg-zinc-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            title={`Download ${program.filename}`}
          >
            <DownloadSimple size={14} weight="regular" aria-hidden="true" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Problem Statement Box */}
      <div className="px-4 py-3.5 sm:px-6 bg-[#161b26] border-b border-zinc-800">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <FileText size={14} weight="bold" aria-hidden="true" />
              <span>Problem Statement</span>
            </div>
            <p className="text-sm text-zinc-200 leading-relaxed">{program.problemStatement}</p>
          </div>
          <div className="shrink-0 self-start">
            <CopyButton
              text={`${program.questionLabel}: ${program.title}\nQuestion: ${program.problemStatement}`}
              label="Copy Problem"
              copiedLabel="Problem Copied"
              variant="secondary"
            />
          </div>
        </div>
      </div>

      {/* Compile & Run Command */}
      <div className="px-4 py-3 sm:px-6 border-b border-zinc-800 bg-[#12161f] flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <TerminalWindow
            size={16}
            weight="bold"
            className="text-zinc-400 shrink-0 mt-0.5 sm:mt-0"
            aria-hidden="true"
          />
          <pre className="text-xs font-mono text-zinc-200 bg-[#0b0d12] border border-zinc-800 rounded-md px-2.5 py-1.5 overflow-x-auto max-w-full whitespace-pre-wrap break-all sm:whitespace-pre">
            {program.compileAndRun}
          </pre>
        </div>
        <div className="shrink-0 self-start sm:self-center">
          <CopyButton
            text={program.compileAndRun}
            label="Copy Run Cmd"
            copiedLabel="Cmd Copied"
            variant="secondary"
          />
        </div>
      </div>

      {/* Source Code Section */}
      <div className="p-4 sm:p-6 space-y-4">
        <div className="rounded-lg overflow-hidden border border-zinc-800 bg-[#090b10]">
          {/* Code Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#151a24] border-b border-zinc-800">
            <div className="flex items-center gap-2 min-w-0">
              <FileCode size={15} weight="bold" className="text-sky-400 shrink-0" aria-hidden="true" />
              <span className="text-xs font-mono text-zinc-200 truncate">{program.filename}</span>
              <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-400">
                ({codeLines.length} lines)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowLineNumbers((prev) => !prev)}
                className="px-2 py-1 text-[11px] font-mono rounded border border-zinc-700 text-zinc-300 hover:bg-zinc-700/70 transition-colors cursor-pointer"
              >
                {showLineNumbers ? 'Hide Lines' : 'Line #'}
              </button>
              <CopyButton
                text={program.code}
                label="Copy Code"
                copiedLabel="Code Copied"
                variant="primary"
              />
            </div>
          </div>

          {/* Code Body */}
          <div className="code-scroll overflow-x-auto max-h-[520px] overflow-y-auto p-3.5 sm:p-4 text-[12.5px] sm:text-[13px] leading-relaxed font-mono text-zinc-100">
            {showLineNumbers ? (
              <table className="w-full border-collapse">
                <tbody>
                  {codeLines.map((line, index) => (
                    <tr key={index} className="hover:bg-white/[0.03]">
                      <td className="select-none pr-4 text-right text-zinc-500 w-9 align-top">
                        {index + 1}
                      </td>
                      <td className="whitespace-pre text-zinc-100">{line || ' '}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <pre className="whitespace-pre m-0">{program.code}</pre>
            )}
          </div>
        </div>

        {/* Optional Data File for AWK Q14 / Q15 */}
        {program.dataFile && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-amber-950/40 border-b border-amber-500/25">
              <div className="flex items-center gap-2 min-w-0">
                <FileText size={15} weight="bold" className="text-amber-400 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold text-amber-200">Required Data File:</span>
                <code className="text-xs font-mono text-amber-100 truncate">
                  {program.dataFile.filename}
                </code>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(program.dataFile!.filename, program.dataFile!.content)
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border border-amber-500/40 bg-zinc-900 text-amber-200 hover:bg-zinc-800 cursor-pointer"
                >
                  <DownloadSimple size={13} weight="regular" aria-hidden="true" />
                  <span>Download .txt</span>
                </button>
                <CopyButton
                  text={program.dataFile.content}
                  label="Copy Data"
                  copiedLabel="Data Copied"
                  variant="secondary"
                />
              </div>
            </div>
            <pre className="p-3.5 text-xs font-mono text-amber-100/90 overflow-x-auto whitespace-pre leading-relaxed">
              {program.dataFile.content}
            </pre>
          </div>
        )}

        {/* Secondary Reference Toggles: Output, Key Notes, Viva */}
        <div className="pt-1 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => togglePanel('output')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              activePanel === 'output'
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:bg-zinc-800'
            }`}
          >
            <TerminalWindow size={14} weight="regular" aria-hidden="true" />
            <span>Sample Output</span>
            {activePanel === 'output' ? <CaretUp size={12} /> : <CaretDown size={12} />}
          </button>

          <button
            type="button"
            onClick={() => togglePanel('theory')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              activePanel === 'theory'
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:bg-zinc-800'
            }`}
          >
            <Lightbulb size={14} weight="regular" aria-hidden="true" />
            <span>Key Theory ({program.keyPoints.length})</span>
            {activePanel === 'theory' ? <CaretUp size={12} /> : <CaretDown size={12} />}
          </button>

          <button
            type="button"
            onClick={() => togglePanel('viva')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              activePanel === 'viva'
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:bg-zinc-800'
            }`}
          >
            <Question size={14} weight="regular" aria-hidden="true" />
            <span>Viva Q&amp;A ({program.vivaQuestions.length})</span>
            {activePanel === 'viva' ? <CaretUp size={12} /> : <CaretDown size={12} />}
          </button>
        </div>

        {/* Active Reference Drawer */}
        {activePanel === 'output' && (
          <div className="rounded-lg border border-zinc-800 bg-[#0b0d12] overflow-hidden">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-zinc-800 bg-[#151a24]">
              <span className="text-xs font-semibold text-zinc-300">Expected Sample Output</span>
              <CopyButton text={program.sampleOutput} label="Copy Output" copiedLabel="Output Copied" />
            </div>
            <pre className="p-3.5 text-xs font-mono text-zinc-200 overflow-x-auto whitespace-pre leading-relaxed">
              {program.sampleOutput}
            </pre>
          </div>
        )}

        {activePanel === 'theory' && (
          <div className="rounded-lg border border-zinc-800 bg-[#161b26] p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Key Concepts &amp; Exam Notes
            </h3>
            <ul className="space-y-1.5 text-sm text-zinc-300 list-disc pl-5">
              {program.keyPoints.map((point, idx) => (
                <li key={idx} className="leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activePanel === 'viva' && (
          <div className="rounded-lg border border-zinc-800 bg-[#161b26] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Viva Questions &amp; Answers
              </h3>
              <CopyButton
                text={program.vivaQuestions
                  .map((v) => `Q: ${v.question}\nA: ${v.answer}`)
                  .join('\n\n')}
                label="Copy Viva Q&A"
                copiedLabel="Viva Copied"
              />
            </div>
            <div className="divide-y divide-zinc-800">
              {program.vivaQuestions.map((qa, idx) => (
                <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-zinc-100">Q. {qa.question}</p>
                  <p className="mt-1 text-sm text-zinc-300 leading-relaxed">{qa.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
