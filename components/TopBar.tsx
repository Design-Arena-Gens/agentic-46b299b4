"use client";

import { useRef } from 'react';

type Props = {
  onRun: () => void;
  onStop: () => void;
  onClear: () => void;
  onDownload: () => void;
  onUpload: (file: File) => void;
  running: boolean;
};

export function TopBar({ onRun, onStop, onClear, onDownload, onUpload, running }: Props) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-electro-panel border-b border-white/10">
      <div className="text-lg font-semibold tracking-wide">
        <span className="text-electro-accent">Electro</span>
        <span className="text-electro-accent2">Fire</span>
        <span className="ml-2 text-white/60 text-sm">Block Editor</span>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onRun} disabled={running} className="px-3 py-1.5 rounded bg-green-500/90 hover:bg-green-500 disabled:opacity-50">Run</button>
        <button onClick={onStop} className="px-3 py-1.5 rounded bg-red-500/90 hover:bg-red-500">Stop</button>
        <button onClick={onClear} className="px-3 py-1.5 rounded bg-slate-600 hover:bg-slate-500">Clear</button>
        <div className="w-px h-6 bg-white/10 mx-1" />
        <button onClick={onDownload} className="px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500">Download</button>
        <input ref={fileRef} type="file" accept=".xml" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onUpload(f); if (fileRef.current) fileRef.current.value=''; }} />
        <button onClick={() => fileRef.current?.click()} className="px-3 py-1.5 rounded bg-purple-600 hover:bg-purple-500">Upload</button>
        <a href="https://scratch.mit.edu" target="_blank" rel="noreferrer" className="ml-2 text-white/50 hover:text-white/80 text-sm">Scratch</a>
      </div>
    </div>
  );
}
