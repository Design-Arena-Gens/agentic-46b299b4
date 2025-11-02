"use client";

import { memo, useEffect, useRef } from 'react';
import type { SpriteState } from '@/lib/runtime';

export const Stage = memo(function Stage({ state }: { state: SpriteState }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    // Draw background grid
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    for (let x = 0; x < width; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 0; y < height; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }
    ctx.restore();

    // Draw pen strokes
    ctx.save();
    ctx.strokeStyle = 'rgba(110,231,255,0.8)';
    ctx.lineWidth = 2;
    for (const s of state.penStrokes) {
      ctx.beginPath();
      ctx.moveTo(s.from.x + width/2, height/2 - s.from.y);
      ctx.lineTo(s.to.x + width/2, height/2 - s.to.y);
      ctx.stroke();
    }
    ctx.restore();

    // Draw sprite as triangle
    ctx.save();
    ctx.translate(state.x + width / 2, height / 2 - state.y);
    ctx.rotate((-state.direction + 90) * Math.PI / 180);
    ctx.fillStyle = '#a78bfa';
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(12, 12);
    ctx.lineTo(-12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Say bubble
    if (state.sayText) {
      ctx.save();
      const px = state.x + width/2 + 30;
      const py = height/2 - state.y - 30;
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 1;
      const text = state.sayText;
      ctx.font = '14px ui-sans-serif, system-ui, -apple-system, Segoe UI';
      const textW = ctx.measureText(text).width;
      const pad = 10;
      const bw = textW + pad * 2;
      const bh = 28;
      ctx.beginPath();
      ctx.roundRect(px, py, bw, bh, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'white';
      ctx.fillText(text, px + pad, py + 18);
      // Tail
      ctx.beginPath();
      ctx.moveTo(px + 8, py + bh);
      ctx.lineTo(px - 2, py + bh + 8);
      ctx.lineTo(px + 14, py + bh);
      ctx.closePath();
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fill();
      ctx.restore();
    }
  }, [state]);

  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="rounded-lg overflow-hidden ring-1 ring-white/10 shadow-xl" style={{ width: 640, height: 480 }}>
        <canvas ref={canvasRef} width={640} height={480} />
      </div>
    </div>
  );
});
