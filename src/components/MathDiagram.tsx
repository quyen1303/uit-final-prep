'use client';

import React from 'react';

export function MathDiagram({
  type,
}: {
  type: 'triangle-xy' | 'parabola-y-x2' | 'shifted-circle';
}) {
  if (type === 'triangle-xy') {
    return (
      <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">
          Minh họa miền D (0 ≤ x ≤ 1, x ≤ y ≤ 1) &amp; Mũi tên ngang đổi cận
        </div>
        <svg viewBox="0 0 260 220" className="h-48 w-full max-w-[260px]">
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#2563eb" />
            </marker>
            <marker id="axisArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L5,3 z" fill="#64748b" />
            </marker>
          </defs>
          {/* Axes */}
          <line x1="35" y1="185" x2="235" y2="185" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#axisArrow)" />
          <line x1="50" y1="200" x2="50" y2="18" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#axisArrow)" />
          <text x="230" y="200" fontSize="12" fill="#64748b" fontWeight="bold">x</text>
          <text x="36" y="24" fontSize="12" fill="#64748b" fontWeight="bold">y</text>

          {/* Shaded region D: (50,185) -> (50,55) -> (180,55) */}
          <polygon points="50,185 50,55 180,55" fill="rgba(16,185,129,0.22)" stroke="#059669" strokeWidth="2" />
          {/* Line y = 1 */}
          <line x1="50" y1="55" x2="205" y2="55" stroke="#059669" strokeDasharray="4 3" strokeWidth="1.2" />
          {/* Dashed x = 1 */}
          <line x1="180" y1="55" x2="180" y2="185" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.2" />

          {/* Horizontal arrow showing dxdy */}
          <line x1="52" y1="105" x2="128" y2="105" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#arrow)" />
          <text x="58" y="97" fontSize="10" fill="#2563eb" fontWeight="bold">x: 0 → y</text>

          {/* Labels */}
          <circle cx="50" cy="185" r="3" fill="#0f172a" />
          <text x="34" y="198" fontSize="11" fill="#64748b">O</text>
          <circle cx="50" cy="55" r="3" fill="#059669" />
          <text x="26" y="59" fontSize="11" fill="#059669" fontWeight="bold">1</text>
          <circle cx="180" cy="55" r="3" fill="#059669" />
          <text x="184" y="50" fontSize="11" fill="#059669" fontWeight="bold">B(1,1)</text>
          <text x="176" y="199" fontSize="11" fill="#64748b">1</text>
          <text x="128" y="145" fontSize="11" fill="#059669" fontWeight="bold">y = x</text>
          <text x="95" y="45" fontSize="11" fill="#059669" fontWeight="bold">y = 1</text>
        </svg>
      </div>
    );
  }

  if (type === 'parabola-y-x2') {
    return (
      <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">
          Minh họa miền D (0 ≤ x ≤ 2, x² ≤ y ≤ 4) &amp; Đổi cận x: 0 → √y
        </div>
        <svg viewBox="0 0 260 220" className="h-48 w-full max-w-[260px]">
          <defs>
            <marker id="arrowP" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#2563eb" />
            </marker>
          </defs>
          <line x1="35" y1="185" x2="235" y2="185" stroke="#64748b" strokeWidth="1.5" />
          <line x1="50" y1="200" x2="50" y2="18" stroke="#64748b" strokeWidth="1.5" />
          <text x="230" y="200" fontSize="12" fill="#64748b" fontWeight="bold">x</text>
          <text x="36" y="24" fontSize="12" fill="#64748b" fontWeight="bold">y</text>

          {/* Shaded parabola region: O(50,185) -> (50,45) -> (180,45) -> quadratic curve back to (50,185) */}
          <path
            d="M 50 185 L 50 45 L 180 45 Q 115 185 50 185 Z"
            fill="rgba(16,185,129,0.22)"
            stroke="#059669"
            strokeWidth="2"
          />
          <line x1="180" y1="45" x2="180" y2="185" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.2" />

          {/* Horizontal arrow */}
          <line x1="52" y1="100" x2="138" y2="100" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#arrowP)" />
          <text x="60" y="92" fontSize="10" fill="#2563eb" fontWeight="bold">x: 0 → √y</text>

          <text x="30" y="49" fontSize="11" fill="#059669" fontWeight="bold">4</text>
          <text x="176" y="199" fontSize="11" fill="#64748b">2</text>
          <text x="184" y="42" fontSize="11" fill="#059669" fontWeight="bold">(2, 4)</text>
          <text x="135" y="142" fontSize="11" fill="#059669" fontWeight="bold">y = x²</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">
        Nửa trên hình tròn lệch tâm (x − 1)² + y² ≤ 1, y ≥ 0 → 0 ≤ φ ≤ π/2
      </div>
      <svg viewBox="0 0 260 180" className="h-44 w-full max-w-[260px]">
        <line x1="25" y1="145" x2="240" y2="145" stroke="#64748b" strokeWidth="1.5" />
        <line x1="55" y1="165" x2="55" y2="15" stroke="#64748b" strokeWidth="1.5" />
        <text x="232" y="160" fontSize="12" fill="#64748b" fontWeight="bold">x</text>
        <text x="40" y="22" fontSize="12" fill="#64748b" fontWeight="bold">y</text>

        {/* Semicircle center (130, 145) radius 75 */}
        <path
          d="M 55 145 A 75 75 0 0 1 205 145 Z"
          fill="rgba(16,185,129,0.22)"
          stroke="#059669"
          strokeWidth="2"
        />
        {/* Ray at angle phi */}
        <line x1="55" y1="145" x2="178" y2="85" stroke="#2563eb" strokeWidth="2" />
        <text x="128" y="102" fontSize="10" fill="#2563eb" fontWeight="bold">r = 2cosφ</text>
        <text x="82" y="138" fontSize="11" fill="#2563eb" fontWeight="bold">φ</text>

        <circle cx="130" cy="145" r="3" fill="#059669" />
        <text x="126" y="160" fontSize="11" fill="#64748b">1</text>
        <text x="201" y="160" fontSize="11" fill="#059669" fontWeight="bold">2</text>
        <text x="41" y="160" fontSize="11" fill="#64748b">O</text>
      </svg>
    </div>
  );
}
