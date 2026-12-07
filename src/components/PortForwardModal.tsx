import { X, Broadcast, CheckCircle } from '@phosphor-icons/react';
import { CopyButton } from './CopyButton';

interface PortForwardModalProps {
  open: boolean;
  onClose: () => void;
}

export function PortForwardModal({ open, onClose }: PortForwardModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="port-forward-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-[#12161f] border border-zinc-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Broadcast size={18} weight="bold" className="text-blue-400" aria-hidden="true" />
            <h2 id="port-forward-title" className="text-base font-semibold text-zinc-100">
              VS Code Port Forwarding &amp; Deploy Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
            className="p-1.5 rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 cursor-pointer"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm text-zinc-300">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/35 p-3.5 flex items-start gap-2.5">
            <CheckCircle
              size={18}
              weight="fill"
              className="text-emerald-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
              This app is already configured with <code className="font-mono text-emerald-300">host: 0.0.0.0</code>{' '}
              and <code className="font-mono text-emerald-300">allowedHosts: true</code> in{' '}
              <code className="font-mono text-emerald-300">vite.config.ts</code>, so VS Code Dev Tunnels work
              without host-header blocks.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-zinc-100">
              Option A: Run Dev Server &amp; Forward Port 5173
            </p>
            <div className="flex items-center justify-between gap-2 rounded-md border border-zinc-800 bg-[#0b0d12] px-3 py-2">
              <code className="text-xs font-mono text-zinc-200">npm run dev</code>
              <CopyButton text="npm run dev" label="Copy" />
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-zinc-100">
              Option B: Production Build &amp; Preview on Port 4173 (Fastest for Workshop)
            </p>
            <div className="flex items-center justify-between gap-2 rounded-md border border-zinc-800 bg-[#0b0d12] px-3 py-2">
              <code className="text-xs font-mono text-zinc-200">
                npm run build &amp;&amp; npm run preview
              </code>
              <CopyButton text="npm run build && npm run preview" label="Copy" />
            </div>
          </div>

          <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <li>
              In VS Code, open the bottom panel and switch to the <strong className="text-zinc-100">Ports</strong> tab.
            </li>
            <li>
              Click <strong className="text-zinc-100">Forward a Port</strong> and enter <strong className="text-zinc-100">4173</strong> (preview) or{' '}
              <strong className="text-zinc-100">5173</strong> (dev).
            </li>
            <li>
              Right-click the port &rarr; <strong className="text-zinc-100">Port Visibility</strong> &rarr;{' '}
              <strong className="text-zinc-100">Public</strong> so anyone at your college workshop can open the forwarded URL
              without signing into GitHub/Microsoft.
            </li>
            <li>
              Copy the generated <code className="font-mono text-sky-300">https://...devtunnels.ms</code> URL
              and share it!
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
