"use client";

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Stage } from '@/components/Stage';
import { TopBar } from '@/components/TopBar';
import { ElectroFireRuntime, type SpriteState } from '@/lib/runtime';

const BlocklyEditor = dynamic(() => import('@/components/BlocklyEditor'), { ssr: false });

export default function HomePage() {
  const [spriteState, setSpriteState] = useState<SpriteState>({ x: 0, y: 0, direction: 90, sayText: '', penStrokes: [] });
  const runtimeRef = useRef<ElectroFireRuntime | null>(null);
  const [running, setRunning] = useState(false);
  const editorRef = useRef<{ getCode: () => Promise<string>; getXml: () => string; setXml: (xml: string) => void } | null>(null);

  useEffect(() => {
    runtimeRef.current = new ElectroFireRuntime((s) => setSpriteState({ ...s }));
    return () => {
      runtimeRef.current?.dispose();
      runtimeRef.current = null;
    };
  }, []);

  const handleRun = useCallback(async () => {
    if (!editorRef.current || !runtimeRef.current) return;
    const code = await editorRef.current.getCode();
    const EF = runtimeRef.current.getAPI();
    setRunning(true);
    try {
      const runner = new Function('EF', `"use strict"; return (async () => { ${code}\n })();`);
      await runner(EF);
    } catch (e) {
      console.error(e);
      alert('Runtime error: ' + (e as Error).message);
    } finally {
      setRunning(false);
    }
  }, []);

  const handleStop = useCallback(() => {
    runtimeRef.current?.stopAll();
    setRunning(false);
  }, []);

  const handleClear = useCallback(() => {
    runtimeRef.current?.clear();
  }, []);

  const handleDownload = useCallback(() => {
    if (!editorRef.current) return;
    const xml = editorRef.current.getXml();
    const blob = new Blob([xml], { type: 'text/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'electrofire-project.xml';
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const handleUpload = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const xml = String(reader.result || '');
      editorRef.current?.setXml(xml);
    };
    reader.readAsText(file);
  }, []);

  return (
    <div className="flex flex-col h-screen">
      <TopBar onRun={handleRun} onStop={handleStop} onClear={handleClear} onDownload={handleDownload} onUpload={handleUpload} running={running} />

      <div className="flex flex-1 overflow-hidden">
        <div className="w-2/3 min-w-[640px] bg-electro-panel border-r border-white/10">
          <BlocklyEditor ref={editorRef as any} />
        </div>
        <div className="flex-1 bg-electro-bg">
          <Stage state={spriteState} />
        </div>
      </div>
    </div>
  );
}
