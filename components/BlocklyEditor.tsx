"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type * as BlocklyNS from 'blockly';
import { registerElectroFireBlocks, toolboxXml } from '@/lib/blockly/blocks';
import { attachGenerators } from '@/lib/blockly/generators';

const BlocklyEditor = forwardRef(function BlocklyEditor(_props, ref) {
  const divRef = useRef<HTMLDivElement | null>(null);
  const workspaceRef = useRef<BlocklyNS.WorkspaceSvg | null>(null);
  const BlocklyRef = useRef<typeof BlocklyNS | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const Blockly = (await import('blockly')).default ?? (await import('blockly')) as any;
      if (!mounted) return;
      BlocklyRef.current = Blockly as any;
      registerElectroFireBlocks(Blockly as any);
      attachGenerators(Blockly as any);
      const workspace = (Blockly as any).inject(divRef.current!, {
        toolbox: toolboxXml,
        theme: (Blockly as any).Themes.Dark,
        scrollbars: true,
        trashcan: true,
        zoom: { controls: true, wheel: true },
      });
      workspaceRef.current = workspace;

      const saved = localStorage.getItem('ef_workspace_xml');
      if (saved) {
        try {
          const dom = (Blockly as any).Xml.textToDom(saved);
          (Blockly as any).Xml.domToWorkspace(dom, workspace);
        } catch {}
      }

      const onChange = () => {
        if (!BlocklyRef.current || !workspaceRef.current) return;
        const dom = (BlocklyRef.current as any).Xml.workspaceToDom(workspaceRef.current);
        const xml = (BlocklyRef.current as any).Xml.domToText(dom);
        localStorage.setItem('ef_workspace_xml', xml);
      };
      workspace.addChangeListener(onChange);
    })();

    return () => {
      mounted = false;
      try { workspaceRef.current?.dispose(); } catch {}
      workspaceRef.current = null;
    };
  }, []);

  useImperativeHandle(ref, () => ({
    getXml: () => {
      const Blockly = BlocklyRef.current!;
      const ws = workspaceRef.current!;
      const dom = (Blockly as any).Xml.workspaceToDom(ws);
      return (Blockly as any).Xml.domToPrettyText(dom);
    },
    setXml: (xml: string) => {
      const Blockly = BlocklyRef.current!;
      const ws = workspaceRef.current!;
      ws.clear();
      const dom = (Blockly as any).Xml.textToDom(xml);
      (Blockly as any).Xml.domToWorkspace(dom, ws);
    },
    getCode: async () => {
      const Blockly = BlocklyRef.current!;
      const ws = workspaceRef.current!;
      const code = (Blockly as any).JavaScript.workspaceToCode(ws);
      return code;
    },
  }), []);

  return (
    <div className="w-full h-full">
      <div ref={divRef} className="w-full h-full" />
    </div>
  );
});

export default BlocklyEditor;
