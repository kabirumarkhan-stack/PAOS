import { useState } from 'react';
import { Check, Copy } from '@phosphor-icons/react';
import { copyTextToClipboard } from '../utils/clipboard';

interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel?: string;
  variant?: 'primary' | 'secondary' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

export function CopyButton({
  text,
  label,
  copiedLabel = 'Copied',
  variant = 'secondary',
  size = 'sm',
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  const sizeClasses =
    size === 'sm' ? 'px-2.5 py-1.5 text-xs gap-1.5' : 'px-3.5 py-2 text-xs sm:text-sm gap-2';

  const variantClasses = copied
    ? 'bg-emerald-600 text-white border-emerald-500'
    : variant === 'primary'
      ? 'bg-blue-600 text-white border-blue-500 hover:bg-blue-500'
      : variant === 'dark'
        ? 'bg-zinc-900 text-zinc-100 border-zinc-700 hover:bg-zinc-800'
        : 'bg-zinc-800 text-zinc-100 border-zinc-700 hover:bg-zinc-700';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
      className={`inline-flex items-center justify-center font-medium rounded-md border transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap select-none ${sizeClasses} ${variantClasses} ${className}`}
    >
      {copied ? (
        <Check size={14} weight="bold" aria-hidden="true" />
      ) : (
        <Copy size={14} weight="regular" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
