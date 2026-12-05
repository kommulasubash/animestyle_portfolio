// ============================================================
// SUBASH UNIVERSITY — PERFORMANCE HUD
// src/game/performance/PerformanceHud.tsx
//
// Dev-only on-screen overlay. Renders only when the
// PerformanceMonitor is enabled. Shows FPS, frame time, draw
// calls, triangle count, geometry / texture usage, animation
// mixers, active physics bodies, light / shadow counts, current
// pixel ratio, and current quality level.
// ============================================================

'use client';

import { useEffect, useState } from 'react';
import { performanceMonitor } from './PerformanceMonitor';
import { qualityManager } from './QualityManager';
import { adaptivePixelRatio } from './AdaptivePixelRatio';
import type { PerformanceSnapshot } from './types';

function colorFor(fps: number, p95: number): string {
  if (p95 > 28) return '#ff6b6b';
  if (p95 > 20) return '#ffd166';
  if (fps > 55) return '#06d6a0';
  return '#f1f1f1';
}

export function PerformanceHud() {
  const [snap, setSnap] = useState<PerformanceSnapshot | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(performanceMonitor.isEnabled());
    if (!performanceMonitor.isEnabled()) return;
    const unsub = performanceMonitor.subscribe((s) => setSnap(s));
    return unsub;
  }, []);

  if (!visible) return null;

  const fps = snap?.fps ?? 0;
  const frame = snap?.frameTimeMs ?? 0;
  const p95 = snap?.p95FrameTimeMs ?? 0;
  const color = colorFor(fps, p95);

  return (
    <div
      data-testid="performance-hud"
      style={{
        position: 'fixed',
        bottom: 12,
        left: 12,
        zIndex: 9999,
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: 11,
        lineHeight: 1.4,
        color: '#e5e7eb',
        background: 'rgba(10, 12, 18, 0.78)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 8,
        padding: '8px 10px',
        minWidth: 220,
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <strong style={{ color, fontSize: 14 }}>
          {fps.toFixed(1)} FPS
        </strong>
        <span style={{ color: '#9ca3af' }}>{snap?.qualityLevel}</span>
      </div>
      <Row label="frame" value={`${frame.toFixed(1)} ms`} />
      <Row label="p95"   value={`${p95.toFixed(1)} ms`} />
      <Row label="draws" value={`${snap?.drawCalls ?? 0}`} />
      <Row label="tris"  value={`${(snap?.triangles ?? 0).toLocaleString()}`} />
      <Row label="geo"   value={`${snap?.geometries ?? 0}`} />
      <Row label="tex"   value={`${snap?.textures ?? 0} (${(snap?.textureMemoryMB ?? 0).toFixed(1)} MB)`} />
      <Row label="anim"  value={`${snap?.activeAnimations ?? 0}`} />
      <Row label="bodies" value={`${snap?.physicsBodies ?? 0}`} />
      <Row label="lights" value={`${snap?.lights ?? 0} (${snap?.shadowMaps ?? 0} shadow)`} />
      <Row label="dpr"   value={`${(snap?.pixelRatio ?? 1).toFixed(2)}`} />
      <Row label="vis"   value={`${snap?.visibleObjects ?? 0} / ${(snap?.visibleObjects ?? 0) + (snap?.culledObjects ?? 0)}`} />
      <Row label="limit" value={`${snap?.bottleneck ?? '—'}`} />
      <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
        <Btn
          onClick={() => {
            qualityManager.stepLevel('UP');
          }}
          label="▲"
        />
        <Btn
          onClick={() => {
            qualityManager.stepLevel('DOWN');
          }}
          label="▼"
        />
        <Btn
          onClick={() => {
            adaptivePixelRatio.setEnabled(!adaptivePixelRatio.getScale() || true);
          }}
          label="DPR"
        />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ color: '#9ca3af' }}>{label}</span>
      <span style={{ color: '#f3f4f6' }}>{value}</span>
    </div>
  );
}

function Btn({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        flex: 1,
        background: 'rgba(255,255,255,0.05)',
        color: '#e5e7eb',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 4,
        fontSize: 11,
        padding: '2px 4px',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  );
}
