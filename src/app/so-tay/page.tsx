'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, FileSpreadsheet, Printer } from 'lucide-react';
import { SUBJECTS } from '@/data';
import { SubjectId } from '@/types/course';
import { MathFormula, RichText } from '@/components/RichText';
import { useAppState } from '@/components/AppProvider';

export default function CheatSheetPage() {
  const [filter, setFilter] = useState<'all' | SubjectId>('all');
  const { isCompleted, toggleCompleted, completionPercent } = useAppState();

  const visibleSubjects =
    filter === 'all' ? SUBJECTS : SUBJECTS.filter((s) => s.id === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="no-print mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-amber-600" />
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Sổ Tay Công Thức A4 & Checklist Tiến Độ Cuối Kỳ
            </h1>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Lọc riêng môn <strong>MA005 (XSTK)</strong> để in ra giấy A4 mang vào phòng thi (đề mở), hoặc xem tổng hợp cả 4 môn để ôn cấp tốc!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            <Printer className="h-4 w-4" />
            In Sổ Tay A4 / Lưu PDF
          </button>
        </div>
      </div>

      {/* Filter pills */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Tất cả 4 môn
          </button>
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setFilter(s.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                filter === s.id
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {s.shortName}
            </button>
          ))}
        </div>
        <div className="text-xs font-semibold text-slate-500">
          Tổng tiến độ 4 môn: <strong className="text-emerald-600 dark:text-emerald-400">{completionPercent}%</strong>
        </div>
      </div>

      {/* Printable Cheat Sheet Grid */}
      <div className="space-y-6">
        {visibleSubjects.map((s) => (
          <section
            key={s.id}
            className="print-break-inside-avoid rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${s.accent.badgeBg} ${s.accent.badgeText}`}>
                  {s.code}
                </span>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {s.name}
                </h2>
                <span className="text-xs text-slate-500">
                  ({s.examMeta.openBook ? 'Được mang tài liệu' : 'Không tài liệu'})
                </span>
              </div>
              <Link
                href={`/mon/${s.id}`}
                className="no-print text-xs font-bold text-blue-600 hover:underline dark:text-sky-400"
              >
                Mở chi tiết môn →
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {s.cheatSheetBlocks.map((block, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <h3 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {block.title}
                  </h3>
                  <div className="space-y-2.5">
                    {block.items.map((item, j) => (
                      <div
                        key={j}
                        className="rounded-lg bg-white p-2.5 text-xs shadow-xs dark:bg-slate-900"
                      >
                        <div className="mb-1 font-bold text-slate-800 dark:text-slate-200">
                          <RichText text={item.label} />
                        </div>
                        {item.math && (
                          <div className="overflow-x-auto py-0.5">
                            <MathFormula math={item.math} />
                          </div>
                        )}
                        {item.code && (
                          <pre className="mt-1 overflow-x-auto rounded bg-slate-900 p-2 font-mono text-[11px] text-sky-300">
                            {item.code}
                          </pre>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive study checklist per subject (hidden in print) */}
            <div className="no-print mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="mb-2 text-xs font-bold text-slate-500">
                Checklist chuyên đề {s.code} (bấm để đánh dấu đã nắm vững):
              </div>
              <div className="flex flex-wrap gap-2">
                {s.lessons.map((lesson) => {
                  const done = isCompleted(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => toggleCompleted(lesson.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        done
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className={`h-3.5 w-3.5 ${done ? 'text-emerald-600' : 'text-slate-400'}`} />
                      <RichText text={lesson.title} />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
