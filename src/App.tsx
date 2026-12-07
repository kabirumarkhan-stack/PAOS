import { useMemo, useState } from 'react';
import {
  ArrowUp,
  Broadcast,
  Code,
  MagnifyingGlass,
  Terminal,
  X,
} from '@phosphor-icons/react';
import { PAOS_PROGRAMS, PROGRAM_CATEGORIES, findProgramByQuestionNumber } from './data/programs';
import type { ProgramCategory } from './types/program';
import { ProgramCard } from './components/ProgramCard';
import { PortForwardModal } from './components/PortForwardModal';

const ALL_QUESTIONS = Array.from({ length: 30 }, (_, i) => i + 1);

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProgramCategory>('All');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [showPortModal, setShowPortModal] = useState(false);

  const filteredPrograms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PAOS_PROGRAMS.filter((program) => {
      if (selectedCategory !== 'All' && program.category !== selectedCategory) {
        return false;
      }

      if (!query) return true;

      const qTokens = program.questionNumbers.map((n) => `q${n}`);
      const searchable = [
        program.questionLabel,
        ...qTokens,
        program.title,
        program.category,
        program.filename,
        program.problemStatement,
        program.language,
        program.code,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [searchQuery, selectedCategory]);

  function scrollToProgram(programId: string) {
    setHighlightedId(programId);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(programId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    window.setTimeout(() => {
      setHighlightedId((prev) => (prev === programId ? null : prev));
    }, 2200);
  }

  function handleJumpToQuestion(qNum: number) {
    const match = findProgramByQuestionNumber(qNum);
    if (!match) return;

    // Ensure the target card is currently visible in the filtered list
    setSearchQuery('');
    setSelectedCategory('All');

    window.setTimeout(() => {
      scrollToProgram(match.id);
    }, 40);
  }

  function clearFilters() {
    setSearchQuery('');
    setSelectedCategory('All');
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#f6f6f3] text-stone-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-9 w-9 rounded-lg bg-stone-900 text-white flex items-center justify-center shrink-0">
              <Terminal size={18} weight="bold" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-stone-900 truncate">
                PAOS Practical Hub
              </h1>
              <p className="text-[11px] sm:text-xs text-stone-500 truncate">
                Nov 2026 Exam Set &middot; Q1&ndash;Q30 (21 Programs)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowPortModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 bg-white text-xs font-medium text-stone-800 hover:bg-stone-100 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <Broadcast size={15} weight="bold" className="text-blue-700" aria-hidden="true" />
              <span className="hidden sm:inline">Port Forward Guide</span>
              <span className="sm:hidden">Deploy URL</span>
            </button>
          </div>
        </div>
      </header>

      {/* Search, Categories & Q1-Q30 Jump Strip */}
      <section className="border-b border-stone-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-stone-700 leading-relaxed max-w-2xl">
                Copy any <strong>problem statement</strong>, <strong>source code</strong>,{' '}
                <strong>AWK data file</strong>, or <strong>gcc/bash command</strong> in one click.
                Questions <strong>22&ndash;30</strong> repeat <strong>Q1&ndash;Q9</strong>.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80 lg:w-96 shrink-0">
              <label htmlFor="program-search" className="sr-only">
                Search problems and code
              </label>
              <MagnifyingGlass
                size={16}
                weight="bold"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="program-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Q#, algorithm, pthread, awk..."
                className="w-full pl-9 pr-8 py-2 text-sm rounded-lg border border-stone-300 bg-stone-50 text-stone-900 placeholder:text-stone-500 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-800 cursor-pointer"
                >
                  <X size={15} weight="bold" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {PROGRAM_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Quick Jump Q1-Q30 */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                Quick Jump (Q1 &ndash; Q30)
              </span>
              <span className="text-[11px] text-stone-500">
                Q22&ndash;Q30 share programs with Q1&ndash;Q9
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ALL_QUESTIONS.map((qNum) => {
                const target = findProgramByQuestionNumber(qNum);
                const isRepeat = qNum >= 22;
                const isActive = target && highlightedId === target.id;
                return (
                  <button
                    key={qNum}
                    type="button"
                    onClick={() => handleJumpToQuestion(qNum)}
                    title={
                      target
                        ? `Jump to ${target.questionLabel}: ${target.title}`
                        : `Question ${qNum}`
                    }
                    className={`px-2 py-1 rounded text-xs font-mono font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blue-700 text-white border-blue-700'
                        : isRepeat
                          ? 'bg-stone-100 text-stone-600 border-stone-200 hover:border-stone-400 hover:text-stone-900'
                          : 'bg-white text-stone-800 border-stone-300 hover:border-blue-600 hover:text-blue-700'
                    }`}
                  >
                    Q{qNum}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Desktop Sticky Index Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-24 rounded-xl border border-stone-200 bg-white overflow-hidden">
            <div className="px-4 py-3 border-b border-stone-200 bg-stone-50/80 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-600">
                Program Index
              </span>
              <span className="text-xs font-mono text-stone-500">{PAOS_PROGRAMS.length} files</span>
            </div>
            <nav
              aria-label="Program list"
              className="max-h-[calc(100dvh-11rem)] overflow-y-auto divide-y divide-stone-100"
            >
              {PAOS_PROGRAMS.map((program) => (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => {
                    clearFilters();
                    window.setTimeout(() => scrollToProgram(program.id), 30);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 hover:bg-stone-50 transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                    highlightedId === program.id ? 'bg-blue-50/80' : ''
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono font-semibold text-stone-900">
                        {program.questionLabel}
                      </span>
                      {program.requiresPthread && (
                        <span className="text-[10px] font-mono px-1 rounded bg-rose-50 text-rose-700 border border-rose-200">
                          pthread
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-600 truncate mt-0.5">{program.shortTitle}</p>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 shrink-0 mt-0.5">
                    {program.language}
                  </span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Program Cards Feed */}
          <div className="flex-1 min-w-0 w-full space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-600">
                <Code size={16} weight="bold" className="text-stone-500" aria-hidden="true" />
                <span>
                  Showing <strong className="text-stone-900">{filteredPrograms.length}</strong> of{' '}
                  {PAOS_PROGRAMS.length} programs
                </span>
              </div>

              {(searchQuery || selectedCategory !== 'All') && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-medium text-blue-700 hover:text-blue-800 underline underline-offset-2 cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>

            {filteredPrograms.length === 0 ? (
              <div className="rounded-xl border border-stone-200 bg-white p-10 text-center space-y-3">
                <p className="text-base font-semibold text-stone-900">
                  No programs matched &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-sm text-stone-600">
                  Try searching by question number (e.g. <code className="font-mono">Q14</code>),
                  algorithm (<code className="font-mono">Banker</code>,{' '}
                  <code className="font-mono">SRTF</code>, <code className="font-mono">LRU</code>),
                  or <code className="font-mono">awk</code>.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center px-4 py-2 rounded-md bg-stone-900 text-white text-xs font-medium hover:bg-stone-800 cursor-pointer"
                >
                  Show All Programs
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredPrograms.map((program) => (
                  <ProgramCard
                    key={program.id}
                    program={program}
                    isHighlighted={highlightedId === program.id}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white mt-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>
            PAOS Practical Exam Workshop Portal &middot; Compile threaded C programs with{' '}
            <code className="font-mono text-stone-800">-pthread</code>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            <ArrowUp size={13} weight="bold" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </footer>

      <PortForwardModal open={showPortModal} onClose={() => setShowPortModal(false)} />
    </div>
  );
}

export default App;
