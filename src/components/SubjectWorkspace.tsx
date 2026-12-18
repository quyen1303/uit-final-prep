'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Flame,
  HelpCircle,
  Layers,
  Lightbulb,
  Play,
  Pause,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  Youtube,
} from 'lucide-react';
import { SubjectData } from '@/types/course';
import { MathFormula, RichText } from './RichText';
import { CodeBlock } from './CodeBlock';
import { SubjectTools } from './SubjectTools';
import { useAppState } from './AppProvider';

type TabKey = 'patterns' | 'lessons' | 'mock' | 'quiz' | 'tools';

const PRIORITY_META = {
  'must-have': {
    label: 'Bắt buộc ăn trọn điểm',
    cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
  },
  'high-trap': {
    label: 'Cực kỳ hay gài bẫy',
    cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
  },
  differentiator: {
    label: 'Câu phân loại 8–10đ',
    cls: 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300',
  },
};

export function SubjectWorkspace({ subject }: { subject: SubjectData }) {
  const [activeTab, setActiveTab] = useState<TabKey>('patterns');
  const { isCompleted, toggleCompleted } = useAppState();

  // Collapsible states for lesson examples and mock exam
  const [openExamples, setOpenExamples] = useState<Record<string, boolean>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  // 90-minute exam timer state
  const [secondsLeft, setSecondsLeft] = useState(subject.mockExam.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Quiz answers state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const subjectTrackedTotal = subject.lessons.length + subject.quizzes.length;
  const subjectCompletedCount =
    subject.lessons.filter((l) => isCompleted(l.id)).length +
    subject.quizzes.filter((q) => isCompleted(q.id)).length;
  const subjectPercent = Math.round((subjectCompletedCount / Math.max(1, subjectTrackedTotal)) * 100);

  const tabs: { key: TabKey; label: string; icon: React.ElementType; count?: string }[] = [
    { key: 'patterns', label: 'Quy luật ra đề', icon: Target, count: `${subject.examPatterns.length}` },
    { key: 'lessons', label: 'Kiến thức & Cách giải', icon: BookOpen, count: `${subject.lessons.length}` },
    { key: 'mock', label: 'Đề thi mẫu 90p', icon: Layers, count: `${subject.mockExam.questions.length} câu` },
    { key: 'quiz', label: 'Luyện bẫy nhanh', icon: HelpCircle, count: `${subject.quizzes.length}` },
    { key: 'tools', label: 'Công cụ & Video', icon: Wrench },
  ];

  const handleSelectQuiz = (qId: string, optionIndex: number, correctIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
    if (optionIndex === correctIndex && !isCompleted(qId)) {
      toggleCompleted(qId);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay về Tổng quan 4 môn UIT
        </Link>
        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Hoàn thành môn này:{' '}
          <span className="font-bold text-slate-900 dark:text-white">
            {subjectCompletedCount}/{subjectTrackedTotal} ({subjectPercent}%)
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${subject.accent.gradient}`} />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2.5 lg:max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${subject.accent.badgeBg} ${subject.accent.badgeText}`}>
                {subject.code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Clock className="h-3.5 w-3.5" />
                {subject.examMeta.duration}
              </span>
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  subject.examMeta.openBook
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                }`}
              >
                {subject.examMeta.openBook ? 'ĐƯỢC MANG TÀI LIỆU' : 'KHÔNG ĐƯỢC MANG TÀI LIỆU'}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {subject.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">{subject.tagline}</p>
          </div>

          <div className="grid shrink-0 grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950 sm:w-80">
            <div>
              <span className="font-semibold text-slate-500">Hình thức: </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{subject.examMeta.format}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-500">Trọng tâm: </span>
              <span className="text-slate-700 dark:text-slate-300">{subject.examMeta.focusScope}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-1.5 overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                active
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-blue-600'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              {tab.count && (
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: EXAM PATTERNS */}
      {activeTab === 'patterns' && (
        <div className="mt-4 space-y-6">
          {/* Overall Rule + 1-Night Strategy */}
          <div className="grid gap-5 lg:grid-cols-5">
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <Flame className="h-4 w-4 text-orange-500" />
                <span>Giải mã Quy luật Ra đề Cuối kỳ {subject.code} (2021–2025)</span>
              </div>
              <RichText text={subject.overallRuleSummary} className="text-sm text-slate-600 dark:text-slate-300" />
              <div className="space-y-2 pt-1">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  4 Nguyên tắc vàng phòng thi (UIT Knowledge × BHT CNPM)
                </div>
                {subject.oneNightStrategy.goldenRules.map((rule, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <RichText text={rule} />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-50/90 to-white p-5 dark:border-blue-900/50 dark:from-blue-950/30 dark:to-slate-900 lg:col-span-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-blue-900 dark:text-sky-300">
                <Sparkles className="h-4 w-4" />
                <span>Chiến thuật Ôn thi Cấp tốc</span>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-white p-3.5 dark:border-emerald-900/50 dark:bg-slate-950">
                <div className="mb-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Mục tiêu Qua môn / 6.5–7.5đ (Ôn 1–2 đêm)
                </div>
                <RichText text={subject.oneNightStrategy.targetPass} className="text-xs text-slate-600 dark:text-slate-300" />
              </div>
              <div className="rounded-xl border border-violet-200 bg-white p-3.5 dark:border-violet-900/50 dark:bg-slate-950">
                <div className="mb-1 text-xs font-bold text-violet-700 dark:text-violet-400">
                  Mục tiêu 8.5–10đ (Học bổng / Giỏi)
                </div>
                <RichText text={subject.oneNightStrategy.targetHigh} className="text-xs text-slate-600 dark:text-slate-300" />
              </div>
              <div className="rounded-xl bg-slate-100 p-3 text-[11px] text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                <strong>Quy chế:</strong> {subject.examMeta.openBookNote}
              </div>
            </div>
          </div>

          {/* Question-by-Question Blueprint */}
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Ma trận từng câu hỏi & Tần suất xuất hiện qua các năm
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {subject.examPatterns.map((pattern) => {
                const pri = PRIORITY_META[pattern.priority];
                return (
                  <div
                    key={pattern.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-slate-800">
                          {pattern.slot}
                        </span>
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${pri.cls}`}>
                          {pri.label}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          <RichText text={pattern.title} />
                        </h3>
                        <div className="mt-2 flex items-center gap-3">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${subject.accent.gradient}`}
                              style={{ width: `${pattern.frequency}%` }}
                            />
                          </div>
                          <span className="shrink-0 font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                            {pattern.frequency}% ra thi · {pattern.points}
                          </span>
                        </div>
                      </div>

                      <RichText text={pattern.description} className="text-xs text-slate-600 dark:text-slate-300" />

                      <div className="space-y-1.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Các biến thể hay ra nhất
                        </div>
                        {pattern.subtypes.map((st, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                            <RichText text={st} />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                      <div className="rounded-lg bg-amber-50/80 p-2.5 text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                        <span className="font-bold">⚡ UIT Knowledge: </span>
                        <RichText text={pattern.uitKnowledgeTip} className="inline" />
                      </div>
                      <div className="rounded-lg bg-blue-50/80 p-2.5 text-blue-950 dark:bg-blue-950/30 dark:text-blue-200">
                        <span className="font-bold">📘 BHT CNPM - UIT: </span>
                        <RichText text={pattern.bhtTip} className="inline" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Past Exam History Timeline 2021-2025 */}
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Thống kê Đề thi Cuối kỳ các năm gần đây (2021–2025)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {subject.pastExamHistory.map((item) => (
                <div
                  key={item.year}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                        {item.year}
                      </span>
                      <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${subject.accent.badgeBg} ${subject.accent.badgeText}`}>
                        {item.semester}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                          <RichText text={h} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-600 dark:bg-slate-950 dark:text-slate-300">
                    <span className="font-bold text-slate-800 dark:text-slate-200">Rút ra: </span>
                    <RichText text={item.keyTakeaway} className="inline" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CORE LESSONS & SOLVING STYLE */}
      {activeTab === 'lessons' && (
        <div className="mt-4 space-y-6">
          {subject.lessons.map((lesson) => {
            const done = isCompleted(lesson.id);
            const exampleOpen = openExamples[lesson.id] ?? true;

            return (
              <article
                key={lesson.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-blue-600 dark:text-sky-400">{lesson.chapter}</span>
                      <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {lesson.examWeight}
                      </span>
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        Phong cách: {lesson.styleTag}
                      </span>
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      <RichText text={lesson.title} />
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCompleted(lesson.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      done
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'border border-slate-300 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {done ? 'Đã ôn xong' : 'Đánh dấu đã ôn'}
                  </button>
                </div>

                <div className="space-y-5 p-5">
                  <RichText text={lesson.summary} className="text-sm text-slate-600 dark:text-slate-300" />

                  {/* Key formulas / syntax */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Công thức / Khung cú pháp cốt lõi cần thuộc
                    </div>
                    <div className="grid gap-3">
                      {lesson.keyFormulasOrSyntax.map((block, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/70"
                        >
                          <div className="mb-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                            <RichText text={block.label} />
                          </div>
                          {block.math && <MathFormula math={block.math} display />}
                          {block.code && <CodeBlock code={block.code} title={block.label} />}
                          {block.note && (
                            <div className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                              <RichText text={`💡 ${block.note}`} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step-by-step recipe */}
                  <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
                    <div className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-blue-800 dark:text-sky-300">
                      Quy trình giải từng bước (Không sót điểm trình bày)
                    </div>
                    <div className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
                      {lesson.methodSteps.map((st, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-600 text-[11px] font-bold text-white">
                            {idx + 1}
                          </span>
                          <RichText text={st} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Worked Example */}
                  <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenExamples((prev) => ({ ...prev, [lesson.id]: !exampleOpen }))
                      }
                      className="flex w-full items-center justify-between bg-slate-100/80 px-4 py-3 text-left text-xs font-extrabold text-slate-900 dark:bg-slate-800/80 dark:text-white"
                    >
                      <span>📝 Ví dụ mẫu sát đề UIT: {lesson.workedExample.problemTitle}</span>
                      {exampleOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>

                    {exampleOpen && (
                      <div className="space-y-4 p-4">
                        <div className="rounded-lg bg-slate-50 p-3.5 text-sm text-slate-800 dark:bg-slate-950 dark:text-slate-200">
                          <RichText text={lesson.workedExample.problemStatement} />
                          {lesson.workedExample.problemCode && (
                            <CodeBlock code={lesson.workedExample.problemCode} title="Đề bài" />
                          )}
                        </div>

                        <div className="space-y-3">
                          {lesson.workedExample.steps.map((s, idx) => (
                            <div
                              key={idx}
                              className="rounded-lg border border-slate-200/80 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900"
                            >
                              <div className="mb-1.5 font-bold text-blue-700 dark:text-sky-400">
                                <RichText text={s.title} />
                              </div>
                              <RichText text={s.content} className="text-slate-700 dark:text-slate-200" />
                              {s.code && <CodeBlock code={s.code} title={s.title} />}
                            </div>
                          ))}
                        </div>

                        <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                          <RichText text={`✅ Đáp số / Kết luận: ${lesson.workedExample.finalAnswer}`} />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Common traps + Channel insights */}
                  <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-xs dark:border-rose-900/50 dark:bg-rose-950/25">
                      <div className="mb-2 flex items-center gap-1.5 font-extrabold text-rose-700 dark:text-rose-300">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Bẫy hay mất điểm nhất ở chuyên đề này</span>
                      </div>
                      <ul className="space-y-1.5 text-rose-950 dark:text-rose-100">
                        {lesson.commonTraps.map((t, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                            <RichText text={t} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950">
                      <div className="font-extrabold text-slate-900 dark:text-white">
                        Góc nhìn giải đề 2 kênh UIT
                      </div>
                      <div className="rounded-lg bg-amber-100/70 p-2.5 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200">
                        <strong>⚡ UIT Knowledge: </strong>
                        <RichText text={lesson.channelInsight.uitKnowledge} className="inline" />
                      </div>
                      <div className="rounded-lg bg-blue-100/70 p-2.5 text-blue-950 dark:bg-blue-950/40 dark:text-blue-200">
                        <strong>📘 BHT CNPM - UIT: </strong>
                        <RichText text={lesson.channelInsight.bhtCnpm} className="inline" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 3: FULL 90-MINUTE MOCK EXAM */}
      {activeTab === 'mock' && (
        <div className="mt-4 space-y-5">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {subject.mockExam.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{subject.mockExam.subtitle}</p>
              <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-sky-400">{subject.mockExam.rules}</p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950">
              <Clock className="h-4 w-4 text-blue-600" />
              <span className="font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                {formatTime(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="ml-2 inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerRunning ? 'Tạm dừng' : 'Bấm giờ'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(subject.mockExam.durationMinutes * 60);
                }}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-200 dark:border-slate-700 dark:text-slate-300"
                title="Đặt lại 90 phút"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {subject.mockExam.questions.map((q) => {
              const hintVisible = !!openHints[q.number];
              const solVisible = !!openSolutions[q.number];
              return (
                <div
                  key={q.number}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-extrabold text-white dark:bg-blue-600">
                        {q.number}
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{q.topic}</span>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {q.points}
                    </span>
                  </div>

                  <RichText text={q.prompt} className="text-sm text-slate-700 dark:text-slate-200" />
                  {q.code && <CodeBlock code={q.code} title={`${q.number} — Mã nguồn`} />}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setOpenHints((p) => ({ ...p, [q.number]: !hintVisible }))}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      {hintVisible ? 'Ẩn gợi ý' : 'Xem gợi ý hướng giải'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenSolutions((p) => ({ ...p, [q.number]: !solVisible }))}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {solVisible ? 'Ẩn lời giải chi tiết' : 'Xem lời giải chi tiết & Đáp án'}
                    </button>
                  </div>

                  {hintVisible && (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                      <strong>Gợi ý nhanh: </strong>
                      <RichText text={q.hint} className="inline" />
                    </div>
                  )}

                  {solVisible && (
                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                      {q.solutionSteps.map((s, idx) => (
                        <div key={idx} className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950">
                          <div className="mb-1 font-bold text-blue-700 dark:text-sky-400">
                            <RichText text={s.title} />
                          </div>
                          <RichText text={s.content} className="text-slate-700 dark:text-slate-200" />
                          {s.code && <CodeBlock code={s.code} title={s.title} />}
                        </div>
                      ))}
                      <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-bold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                        <RichText text={`✅ Đáp án chuẩn: ${q.finalAnswer}`} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: TRAP TRAINER QUIZ */}
      {activeTab === 'quiz' && (
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Luyện Bắt Bẫy Phòng Thi — {subject.code}
              </h2>
              <p className="text-xs text-slate-500">
                Chọn đáp án để xem giải thích ngay lập tức. Trả lời đúng sẽ tự động cập nhật tiến độ ôn thi của bạn!
              </p>
            </div>
            <div className="font-mono text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
              {subject.quizzes.filter((q) => isCompleted(q.id)).length}/{subject.quizzes.length} đúng
            </div>
          </div>

          <div className="grid gap-4">
            {subject.quizzes.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const answered = chosen !== undefined;
              const isCorrect = chosen === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500">
                      Câu {qIdx + 1} · {q.topic}
                    </span>
                    <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                      {q.trapLabel}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    <RichText text={q.question} />
                  </div>
                  {q.code && <CodeBlock code={q.code} title={`Snippet #${qIdx + 1}`} />}

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200';
                      if (answered) {
                        if (optIdx === q.correctIndex) {
                          cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold dark:bg-emerald-950/50 dark:text-emerald-200';
                        } else if (optIdx === chosen) {
                          cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectQuiz(q.id, optIdx, q.correctIndex)}
                          className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                        >
                          <span className="mt-0.5 font-mono font-bold">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <RichText text={opt} />
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div
                      className={`mt-3 rounded-xl p-3 text-xs ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                      }`}
                    >
                      <span className="font-bold">
                        {isCorrect ? '🎉 Chuẩn xác! ' : '💡 Chưa đúng (đáp án đúng là ' + String.fromCharCode(65 + q.correctIndex) + '): '}
                      </span>
                      <RichText text={q.explanation} className="inline" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: INTERACTIVE TOOLS & YOUTUBE RESOURCES */}
      {activeTab === 'tools' && (
        <div className="mt-4 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-3 text-lg font-extrabold text-slate-900 dark:text-white">
              Phòng Lab Ôn Thi Tương Tác — {subject.shortName}
            </h2>
            <SubjectTools subjectId={subject.id} />
          </div>

          <div className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <Youtube className="h-5 w-5 text-red-600" />
              <span>Kênh Video & Kho Đề Chữa Chi Tiết (UIT Knowledge & BHT CNPM - UIT)</span>
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {subject.resources.map((res, i) => (
                <a
                  key={i}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded-md bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                      {res.channel}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                      {res.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{res.description}</p>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-sky-400">
                    Mở tài liệu / YouTube
                    <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
