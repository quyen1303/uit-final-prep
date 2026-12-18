'use client';

import React from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { CPP_FOR_OOP_TOPICS } from '@/data/cppForOop';
import { CodeBlock } from '@/components/CodeBlock';
import { RichText } from '@/components/RichText';
import { useAppState } from '@/components/AppProvider';

export default function CppForOopPage() {
  const { isCompleted, toggleCompleted } = useAppState();
  const doneCount = CPP_FOR_OOP_TOPICS.filter((t) => isCompleted(t.id)).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-600 via-violet-600 to-indigo-600" />
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-2 lg:max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-800 dark:bg-violet-950/70 dark:text-violet-300">
              <Code2 className="h-3.5 w-3.5" />
              <span>C++ Thực Chiến Dành Riêng Cho Bài Thi OOP (IT002)</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Hiểu từng ký tự C++ để viết mượt mọi đề thi OOP
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Không học lan man nhập môn lập trình! Trang này mổ xẻ đúng <strong>6 kỹ thuật C++ cốt lõi</strong> xuất hiện 100% trong đề cuối kỳ OOP UIT: dấu <code className="font-mono font-bold text-blue-600 dark:text-sky-400">&amp;</code>, <code className="font-mono font-bold text-blue-600 dark:text-sky-400">*</code>, <code className="font-mono font-bold text-blue-600 dark:text-sky-400">-&gt;</code>, <code className="font-mono font-bold text-blue-600 dark:text-sky-400">new/delete[]</code>, <code className="font-mono font-bold text-blue-600 dark:text-sky-400">const</code>, <code className="font-mono font-bold text-blue-600 dark:text-sky-400">cin.ignore()</code>, <code className="font-mono font-bold text-blue-600 dark:text-sky-400">friend</code> và <code className="font-mono font-bold text-blue-600 dark:text-sky-400">virtual</code>.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center text-xs font-bold dark:border-slate-800 dark:bg-slate-950">
              Đã nắm vững: <span className="font-mono text-base text-emerald-600 dark:text-emerald-400">{doneCount}/{CPP_FOR_OOP_TOPICS.length}</span> kỹ năng
            </div>
            <Link
              href="/mon/oop"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-violet-700"
            >
              <Cpu className="h-4 w-4" />
              Vào giải nguyên đề OOP IT002
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 6 Deep-Dive Topics */}
      <div className="mt-8 space-y-6">
        {CPP_FOR_OOP_TOPICS.map((topic) => {
          const done = isCompleted(topic.id);
          return (
            <article
              key={topic.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-lg bg-slate-900 px-2.5 py-0.5 font-mono font-extrabold text-white dark:bg-violet-600">
                      Kỹ năng {topic.number}
                    </span>
                    <span className="font-semibold text-violet-700 dark:text-violet-300">
                      <RichText text={`Gặp ở: ${topic.whereInOopExam}`} />
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    <RichText text={topic.title} />
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCompleted(topic.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    done
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {done ? 'Đã hiểu kỹ' : 'Đánh dấu đã hiểu'}
                </button>
              </div>

              <div className="space-y-5 p-5">
                {/* Core idea */}
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-sm text-slate-800 dark:border-blue-900/50 dark:bg-blue-950/25 dark:text-slate-200">
                  <RichText text={topic.coreIdea} />
                </div>

                {/* Syntax Anatomy Table */}
                <div className="space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Giải phẫu từng ký tự C++ (Tại sao viết vậy?)
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    {topic.syntaxAnatomy.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                      >
                        <div className="mb-1.5 inline-block rounded bg-slate-900 px-2 py-1 font-mono text-[11px] font-bold text-sky-300">
                          {item.symbol}
                        </div>
                        <div className="mb-1 font-bold text-slate-900 dark:text-white">
                          <RichText text={item.meaning} />
                        </div>
                        <div className="text-slate-600 dark:text-slate-300">
                          <RichText text={item.whyNeeded} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wrong vs Right comparison */}
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-rose-700 dark:text-rose-300">
                      <XCircle className="h-4 w-4" />
                      <span>{topic.wrongVsRight.wrongTitle}</span>
                    </div>
                    <CodeBlock code={topic.wrongVsRight.wrongCode} title="Code SAI hay gặp" />
                    <div className="mt-2 text-xs text-rose-900 dark:text-rose-200">
                      <RichText text={`**Tại sao sai:** ${topic.wrongVsRight.wrongWhy}`} />
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{topic.wrongVsRight.rightTitle}</span>
                    </div>
                    <CodeBlock code={topic.wrongVsRight.rightCode} title="Code ĐÚNG chuẩn UIT" />
                    <div className="mt-2 text-xs text-emerald-900 dark:text-emerald-200">
                      <RichText text={`**Tại sao đúng:** ${topic.wrongVsRight.rightWhy}`} />
                    </div>
                  </div>
                </div>

                {/* Line-by-line exam example */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="mb-2 text-xs font-extrabold text-slate-900 dark:text-white">
                    <RichText text={`🔍 Áp dụng thực tế trong đề OOP: ${topic.realExamExample.context}`} />
                  </div>
                  <CodeBlock code={topic.realExamExample.code} title="Ví dụ chuẩn đề thi" />
                  <div className="mt-3 space-y-1.5">
                    {topic.realExamExample.lineByLine.map((lb, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-1 rounded-lg bg-white px-3 py-2 text-xs dark:bg-slate-900 sm:flex-row sm:items-start sm:gap-3"
                      >
                        <code className="shrink-0 rounded bg-slate-100 px-2 py-0.5 font-mono font-bold text-blue-700 dark:bg-slate-800 dark:text-sky-300">
                          {lb.line}
                        </code>
                        <div className="text-slate-600 dark:text-slate-300">
                          <RichText text={lb.explain} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Channel Tip */}
                <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3.5 text-xs text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <RichText text={topic.channelTip} />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 to-indigo-50 p-6 dark:border-violet-900/50 dark:from-violet-950/40 dark:to-indigo-950/40 sm:flex-row">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-extrabold text-violet-900 dark:text-violet-200">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <span>Đã nắm 6 kỹ thuật C++ trên? Thử áp dụng ngay vào 2 Nguyên Đề Cuối Kỳ OOP!</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Mỗi câu đều có nguyên đề chuẩn UIT và hướng dẫn giải thích từng dòng code C++ cực chi tiết.
          </p>
        </div>
        <Link
          href="/mon/oop"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-violet-700"
        >
          Mở 2 Nguyên Đề OOP IT002
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
