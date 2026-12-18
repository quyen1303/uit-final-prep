'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Flame,
  FolderOpen,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Upload,
  Wrench,
  Youtube,
} from 'lucide-react';
import { SubjectData } from '@/types/course';
import { RichText } from './RichText';
import { CodeBlock } from './CodeBlock';
import { MathDiagram } from './MathDiagram';
import { SubjectTools } from './SubjectTools';
import { useAppState } from './AppProvider';

type TabKey = 'exams' | 'patterns' | 'lab';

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
  const [activeTab, setActiveTab] = useState<TabKey>('exams');
  // null = show Year Picker Grid FIRST; string = user selected a specific year!
  const [selectedYearKey, setSelectedYearKey] = useState<string | null>(null);
  const [showAllSolutions, setShowAllSolutions] = useState(true);
  const [openQuestionIds, setOpenQuestionIds] = useState<Record<string, boolean>>({});
  const [openFullCodeIds, setOpenFullCodeIds] = useState<Record<string, boolean>>({});

  // 90-minute timer
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const { isCompleted, toggleCompleted } = useAppState();

  const selectedSlot = selectedYearKey
    ? subject.yearSlots.find((s) => s.folderKey === selectedYearKey) ?? null
    : null;
  const selectedExam = selectedSlot?.examId
    ? subject.exams.find((e) => e.id === selectedSlot.examId) ?? null
    : null;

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

  const isSolutionVisible = (qId: string) => {
    if (openQuestionIds[qId] !== undefined) return openQuestionIds[qId];
    return showAllSolutions;
  };

  const toggleAllSolutions = () => {
    const next = !showAllSolutions;
    setShowAllSolutions(next);
    setOpenQuestionIds({});
  };

  const handleChooseYear = (folderKey: string) => {
    setSelectedYearKey(folderKey);
    setOpenQuestionIds({});
    setShowAllSolutions(true);
    setTimerRunning(false);
    setSecondsLeft(90 * 60);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const totalQuestions = subject.exams.reduce((a, e) => a + e.questions.length, 0) + subject.quizzes.length;
  const doneQuestions =
    subject.exams.reduce((a, e) => a + e.questions.filter((q) => isCompleted(q.id)).length, 0) +
    subject.quizzes.filter((q) => isCompleted(q.id)).length;
  const pct = Math.round((doneQuestions / Math.max(1, totalQuestions)) * 100);

  const solvedYearCount = subject.yearSlots.filter((s) => Boolean(s.examId)).length;

  const handleSelectQuiz = (qId: string, optionIndex: number, correctIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
    if (optionIndex === correctIndex && !isCompleted(qId)) {
      toggleCompleted(qId);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Top breadcrumb */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay về Tổng quan 3 môn cuối kỳ
        </Link>
        <div className="flex items-center gap-3 text-xs">
          {subject.id === 'oop' && (
            <Link
              href="/cpp-cho-oop"
              className="inline-flex items-center gap-1 rounded-lg bg-violet-100 px-2.5 py-1 font-bold text-violet-700 hover:bg-violet-200 dark:bg-violet-950 dark:text-violet-300"
            >
              <Code2 className="h-3.5 w-3.5" />
              Cẩm nang C++ cho OOP
            </Link>
          )}
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            Tiến độ môn:{' '}
            <strong className="text-slate-900 dark:text-white">
              {doneQuestions}/{totalQuestions} ({pct}%)
            </strong>
          </span>
        </div>
      </div>

      {/* Subject Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${subject.accent.gradient}`} />
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-2 lg:max-w-3xl">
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
                {subject.examMeta.openBook ? 'ĐƯỢC MANG TÀI LIỆU GIẤY' : 'KHÔNG ĐƯỢC MANG TÀI LIỆU'}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {subject.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">{subject.tagline}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950 lg:w-80">
            <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
              <FolderOpen className="h-3.5 w-3.5 text-blue-600" />
              <span>Thư mục dán file đề gốc PDF/Word:</span>
            </div>
            <code className="mt-1.5 block rounded-lg bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-sky-300">
              {subject.uploadFolder}/
            </code>
          </div>
        </div>
      </div>

      {/* Main 3 Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('exams')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
            activeTab === 'exams'
              ? 'bg-slate-900 text-white shadow-sm dark:bg-blue-600'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <Calendar className="h-4 w-4" />
          <span>Kho Đề Theo Năm Học</span>
          <span className={`rounded-md px-1.5 py-0.5 text-[10px] ${activeTab === 'exams' ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800'}`}>
            {solvedYearCount}/{subject.yearSlots.length} năm đã có lời giải
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('patterns')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
            activeTab === 'patterns'
              ? 'bg-slate-900 text-white shadow-sm dark:bg-blue-600'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <Target className="h-4 w-4" />
          <span>Quy Luật Ra Đề (2021–2025)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('lab')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
            activeTab === 'lab'
              ? 'bg-slate-900 text-white shadow-sm dark:bg-blue-600'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <Wrench className="h-4 w-4" />
          <span>Công Cụ Lab · Bắt Bẫy · Kênh Video</span>
        </button>
      </div>

      {/* ==================== TAB 1: YEAR-FIRST EXAM DIRECTORY & DETAIL ==================== */}
      {activeTab === 'exams' && (
        <div className="mt-5">
          {/* STATE A: YEAR PICKER GRID (DEFAULT!) */}
          {!selectedYearKey && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900/50 dark:bg-blue-950/25 sm:flex-row sm:items-center">
                <div className="space-y-0.5">
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Chọn năm học để mở Đề bài &amp; Hướng dẫn giải từng li từng tí
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Bấm vào một năm học bên dưới để mở trọn vẹn đề thi cuối kỳ và cách giải từng bước của năm đó.
                  </p>
                </div>
                <span className="shrink-0 rounded-xl bg-white px-3 py-1.5 font-mono text-xs font-bold text-blue-700 shadow-xs dark:bg-slate-900 dark:text-sky-300">
                  {solvedYearCount}/{subject.yearSlots.length} đề đã có giải từng li
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {subject.yearSlots.map((slot) => {
                  const linkedExam = slot.examId
                    ? subject.exams.find((e) => e.id === slot.examId)
                    : null;
                  const isSolved = Boolean(linkedExam);
                  const examTotal = linkedExam ? linkedExam.questions.length : 0;
                  const examDone = linkedExam
                    ? linkedExam.questions.filter((q) => isCompleted(q.id)).length
                    : 0;

                  return (
                    <button
                      key={slot.folderKey}
                      type="button"
                      onClick={() => handleChooseYear(slot.folderKey)}
                      className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                        isSolved
                          ? 'border-slate-200 bg-white hover:border-blue-500 dark:border-slate-800 dark:bg-slate-900'
                          : 'border-dashed border-slate-300 bg-slate-50/70 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900/60'
                      }`}
                    >
                      {isSolved && (
                        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${subject.accent.gradient}`} />
                      )}

                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              Năm học · {slot.semester}
                            </div>
                            <div className="mt-0.5 font-mono text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                              {slot.year}
                            </div>
                          </div>

                          {isSolved ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                              <CheckCircle2 className="h-3 w-3" />
                              Đã có đề &amp; giải
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                              <Upload className="h-3 w-3" />
                              Chờ dán PDF/Word
                            </span>
                          )}
                        </div>

                        <p className="text-xs font-semibold leading-relaxed text-slate-700 dark:text-slate-200">
                          {slot.headline}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {slot.tags.map((t, i) => (
                            <span
                              key={i}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                        <div className="flex items-center justify-between text-xs">
                          {isSolved ? (
                            <>
                              <span className="font-semibold text-slate-500">
                                {examDone}/{examTotal} câu đã nắm
                              </span>
                              <span className="inline-flex items-center gap-1 font-bold text-blue-600 transition group-hover:translate-x-0.5 dark:text-sky-400">
                                Mở đề &amp; cách giải
                                <ArrowRight className="h-3.5 w-3.5" />
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="truncate font-mono text-[10px] text-slate-500">
                                {subject.uploadFolder}/{slot.folderKey}/
                              </span>
                              <span className="shrink-0 font-bold text-amber-600 dark:text-amber-400">
                                Xem hướng dẫn →
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STATE B: USER CLICKED A YEAR WITHOUT UPLOADED EXAM YET */}
          {selectedSlot && !selectedExam && (
            <div className="space-y-5">
              <button
                type="button"
                onClick={() => setSelectedYearKey(null)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" />
                Quay lại chọn năm học khác
              </button>

              <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/20 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-white">
                    <FolderOpen className="h-6 w-6" />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="rounded-md bg-amber-200/80 px-2 py-0.5 text-[11px] font-extrabold text-amber-900 dark:bg-amber-900 dark:text-amber-200">
                        {subject.code} · Năm học {selectedSlot.year} ({selectedSlot.semester})
                      </span>
                      <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 dark:text-white">
                        Sẵn sàng nhận file đề gốc PDF / Word cho năm {selectedSlot.year}
                      </h2>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      Bạn chỉ cần dán các file đề thi (<code>.pdf</code>, <code>.docx</code>, <code>.doc</code> hoặc ảnh chụp đề) của năm <strong>{selectedSlot.year}</strong> vào đúng thư mục trên máy tính:
                    </p>

                    <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-400">
                      {subject.uploadFolder}/{selectedSlot.folderKey}/
                    </div>

                    <div className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      <p>
                        <strong>Bước tiếp theo:</strong> Sau khi dán file xong, nhắn cho AI:{' '}
                        <em>&ldquo;Tôi đã dán đề {subject.shortName} năm {selectedSlot.year} vào thư mục rồi, giải từng li từng tí và cập nhật lên web giúp tôi!&rdquo;</em>
                      </p>
                      <p>
                        AI sẽ đọc đề gốc, gõ lại chuẩn KaTeX/Code C++, viết hướng dẫn từng bước chi tiết và tự động push lên trang web này!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STATE C: USER CLICKED A SOLVED YEAR -> SHOW FULL EXAM PAPER & MICRO-STEP SOLUTIONS */}
          {selectedSlot && selectedExam && (
            <div className="space-y-6">
              {/* Back to Year List + Quick Year Switcher + Timer */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedYearKey(null)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Chọn năm khác
                  </button>

                  <div className="flex flex-wrap gap-1.5">
                    {subject.yearSlots
                      .filter((s) => Boolean(s.examId))
                      .map((s) => (
                        <button
                          key={s.folderKey}
                          type="button"
                          onClick={() => handleChooseYear(s.folderKey)}
                          className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-bold transition ${
                            s.folderKey === selectedSlot.folderKey
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                          }`}
                        >
                          {s.year}
                        </button>
                      ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleAllSolutions}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    {showAllSolutions ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {showAllSolutions ? 'Ẩn lời giải để tự làm' : 'Hiện toàn bộ lời giải'}
                  </button>

                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-950">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span className="font-mono text-sm font-extrabold">{formatTime(secondsLeft)}</span>
                    <button
                      type="button"
                      onClick={() => setTimerRunning((r) => !r)}
                      className="rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-blue-700"
                    >
                      {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setSecondsLeft(selectedExam.durationMinutes * 60);
                      }}
                      className="rounded-lg p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                      title="Đặt lại 90 phút"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Authentic UIT Exam Paper Header */}
              <div className="rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <div className="flex flex-col items-center justify-between gap-4 border-b border-slate-200 pb-4 text-center dark:border-slate-800 sm:flex-row sm:text-left">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      ĐẠI HỌC QUỐC GIA TP. HỒ CHÍ MINH · TRƯỜNG ĐẠI HỌC CÔNG NGHỆ THÔNG TIN (UIT)
                    </div>
                    <h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                      Đề thi Cuối kỳ {subject.code} — Năm học {selectedSlot.year} ({selectedSlot.semester})
                    </h2>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{selectedExam.overviewNote}</p>
                  </div>
                  <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center text-xs dark:border-slate-800 dark:bg-slate-950">
                    <div className="font-extrabold text-slate-900 dark:text-white">
                      Thời gian: {selectedExam.durationMinutes} phút
                    </div>
                    <div
                      className={`mt-0.5 font-semibold ${
                        selectedExam.openBook
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {selectedExam.openBookText}
                    </div>
                  </div>
                </div>

                {/* Jump nav for questions inside this exam */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-slate-500">Đi nhanh tới câu:</span>
                  {selectedExam.questions.map((q) => (
                    <a
                      key={q.id}
                      href={`#${q.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                    >
                      <span>{q.number}</span>
                      <span className="text-[10px] text-slate-400">({q.points})</span>
                      {isCompleted(q.id) && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                    </a>
                  ))}
                </div>
              </div>

              {/* All Questions of this Full Exam Paper */}
              <div className="space-y-8">
                {selectedExam.questions.map((q) => {
                  const solOpen = isSolutionVisible(q.id);
                  const done = isCompleted(q.id);
                  const fullCodeOpen = !!openFullCodeIds[q.id];

                  return (
                    <section
                      key={q.id}
                      id={q.id}
                      className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                      {/* Question Header */}
                      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-slate-950/80 sm:flex-row sm:items-center">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-extrabold text-white dark:bg-blue-600">
                              {q.number} ({q.points})
                            </span>
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                              {q.frequencyBadge}
                            </span>
                          </div>
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                            <RichText text={q.topicTag} />
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCompleted(q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                              done
                                ? 'bg-emerald-600 text-white'
                                : 'border border-slate-300 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {done ? 'Đã nắm chắc' : 'Đánh dấu xong'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenQuestionIds((prev) => ({ ...prev, [q.id]: !solOpen }))
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
                          >
                            {solOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                            {solOpen ? 'Thu gọn hướng dẫn' : 'Mở giải từng li từng tí'}
                          </button>
                        </div>
                      </div>

                      {/* Full Exam Question Statement */}
                      <div className="border-b border-slate-100 p-5 dark:border-slate-800">
                        <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                          Đề bài gốc
                        </div>
                        <RichText text={q.statement} className="text-sm text-slate-800 dark:text-slate-100" />
                        {q.statementCode && <CodeBlock code={q.statementCode} title={`${q.number} — Mã nguồn đề bài cho sẵn`} />}

                        {q.tableData && (
                          <div className="my-4 overflow-x-auto">
                            {q.tableData.caption && (
                              <div className="mb-1.5 text-xs font-semibold text-slate-500">
                                {q.tableData.caption}
                              </div>
                            )}
                            <table className="w-full max-w-xl border-collapse overflow-hidden rounded-xl border border-slate-300 text-center text-xs dark:border-slate-700">
                              <thead>
                                <tr className="bg-slate-100 dark:bg-slate-800">
                                  {q.tableData.headers.map((h, i) => (
                                    <th key={i} className="border border-slate-300 px-3 py-2 font-bold text-slate-800 dark:border-slate-700 dark:text-slate-100">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {q.tableData.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className="bg-white dark:bg-slate-950">
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`border border-slate-300 px-3 py-2 font-mono dark:border-slate-700 ${
                                          cIdx === 0 ? 'bg-slate-50 font-bold text-slate-800 dark:bg-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-200'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {q.svgDiagram && <MathDiagram type={q.svgDiagram} />}
                      </div>

                      {/* Detailed Micro-Step Walkthrough */}
                      {solOpen && (
                        <div className="space-y-5 bg-slate-50/40 p-5 dark:bg-slate-950/30">
                          <div className="grid gap-3 lg:grid-cols-2">
                            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs dark:border-amber-900/50 dark:bg-amber-950/25">
                              <div className="mb-1.5 flex items-center gap-1.5 font-extrabold text-amber-900 dark:text-amber-300">
                                <Sparkles className="h-4 w-4 text-amber-500" />
                                <span>Nhìn đề nghĩ gì đầu tiên? (Phong cách UIT Knowledge)</span>
                              </div>
                              <div className="mb-2 flex flex-wrap gap-1.5">
                                {q.readProblemGuide.keywords.map((kw, i) => (
                                  <span
                                    key={i}
                                    className="rounded-md bg-amber-200/70 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-950 dark:bg-amber-900/60 dark:text-amber-200"
                                  >
                                    #{kw}
                                  </span>
                                ))}
                              </div>
                              <RichText text={q.readProblemGuide.firstThought} className="text-amber-950 dark:text-amber-100" />
                            </div>

                            <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs dark:border-blue-900/50 dark:bg-blue-950/25">
                              <div className="mb-1.5 flex items-center gap-1.5 font-extrabold text-blue-900 dark:text-sky-300">
                                <BookOpen className="h-4 w-4 text-blue-600" />
                                <span>Quy chuẩn trình bày ăn trọn điểm (Phong cách BHT CNPM)</span>
                              </div>
                              <RichText text={q.readProblemGuide.bhtPresentationRule} className="text-blue-950 dark:text-blue-100" />
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                              Hướng dẫn giải từng li từng tí ({q.steps.length} bước chi tiết)
                            </div>

                            {q.steps.map((step, sIdx) => (
                              <div
                                key={sIdx}
                                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                              >
                                <div className="mb-2.5 flex items-center gap-2.5">
                                  <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-extrabold text-white">
                                    {step.stepNumber}
                                  </span>
                                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                                    <RichText text={step.title} />
                                  </h4>
                                </div>

                                <div className="mb-3 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-300">
                                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                                  <div>
                                    <span className="font-bold text-slate-800 dark:text-slate-100">Tư duy: </span>
                                    <RichText text={step.thoughtProcess} className="inline" />
                                  </div>
                                </div>

                                <div className="text-sm text-slate-800 dark:text-slate-200">
                                  <RichText text={step.explanation} />
                                </div>

                                {step.code && <CodeBlock code={step.code} title={`${step.stepNumber} — Cài đặt C++`} />}

                                {step.codeLineBreakdown && step.codeLineBreakdown.length > 0 && (
                                  <div className="mt-3 space-y-1.5 rounded-xl border border-violet-200/80 bg-violet-50/40 p-3 dark:border-violet-900/50 dark:bg-violet-950/20">
                                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                                      Giải thích từng dòng / ký tự C++ ở bước này:
                                    </div>
                                    {step.codeLineBreakdown.map((item, k) => (
                                      <div key={k} className="flex flex-col gap-1 rounded-lg bg-white px-2.5 py-2 text-xs dark:bg-slate-900 sm:flex-row sm:items-start sm:gap-3">
                                        <code className="shrink-0 rounded bg-slate-100 px-2 py-0.5 font-mono font-bold text-violet-700 dark:bg-slate-800 dark:text-violet-300">
                                          {item.snippet}
                                        </code>
                                        <RichText text={item.meaning} className="text-slate-600 dark:text-slate-300" />
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {step.casioKeys && (
                                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200">
                                    <Calculator className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                    <div>
                                      <span className="font-bold">Bấm Casio fx-580VN X: </span>
                                      <RichText text={step.casioKeys} className="inline" />
                                    </div>
                                  </div>
                                )}

                                {step.warning && (
                                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-200">
                                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                                    <div>
                                      <span className="font-bold">Cảnh báo bẫy: </span>
                                      <RichText text={step.warning} className="inline" />
                                    </div>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>

                          <div className="rounded-xl border-2 border-emerald-400/70 bg-emerald-50 p-4 text-sm font-bold text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200">
                            <RichText text={`✅ Đáp số / Kết luận cuối cùng: ${q.finalAnswer}`} />
                          </div>

                          {q.fullCompleteCode && (
                            <div>
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenFullCodeIds((prev) => ({ ...prev, [q.id]: !fullCodeOpen }))
                                }
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                              >
                                <Code2 className="h-4 w-4 text-violet-600" />
                                {fullCodeOpen ? 'Ẩn code hoàn chỉnh nguyên file' : 'Xem & Copy code C++ hoàn chỉnh nguyên file'}
                              </button>
                              {fullCodeOpen && (
                                <CodeBlock code={q.fullCompleteCode} title={`${q.number} — Code C++ hoàn chỉnh chạy được ngay`} />
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: EXAM PATTERNS 2021-2025 ==================== */}
      {activeTab === 'patterns' && (
        <div className="mt-5 space-y-6">
          <div className="grid gap-5 lg:grid-cols-5">
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <Flame className="h-4 w-4 text-orange-500" />
                <span>Tổng hợp Quy luật Ra đề Cuối kỳ {subject.code} (2021–2025)</span>
              </div>
              <RichText text={subject.overallRuleSummary} className="text-sm text-slate-600 dark:text-slate-300" />
              <div className="space-y-2">
                {subject.oneNightStrategy.goldenRules.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-200">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <RichText text={rule} />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-50/80 to-white p-5 dark:border-blue-900/50 dark:from-blue-950/30 dark:to-slate-900 lg:col-span-2">
              <div className="text-sm font-extrabold text-blue-900 dark:text-sky-300">Chiến thuật phân bổ sức lực</div>
              <div className="rounded-xl border border-emerald-200 bg-white p-3.5 text-xs dark:border-emerald-900/50 dark:bg-slate-950">
                <div className="mb-1 font-bold text-emerald-700 dark:text-emerald-400">Mục tiêu Qua môn / 7.0đ</div>
                <RichText text={subject.oneNightStrategy.targetPass} className="text-slate-600 dark:text-slate-300" />
              </div>
              <div className="rounded-xl border border-violet-200 bg-white p-3.5 text-xs dark:border-violet-900/50 dark:bg-slate-950">
                <div className="mb-1 font-bold text-violet-700 dark:text-violet-400">Mục tiêu 8.5 – 10đ</div>
                <RichText text={subject.oneNightStrategy.targetHigh} className="text-slate-600 dark:text-slate-300" />
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {subject.patterns.map((p, idx) => {
              const pri = PRIORITY_META[p.priority];
              return (
                <div key={idx} className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-slate-800">
                        {p.slot}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${pri.cls}`}>
                        {pri.label}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      <RichText text={p.title} />
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div className={`h-full rounded-full bg-gradient-to-r ${subject.accent.gradient}`} style={{ width: `${p.frequency}%` }} />
                      </div>
                      <span className="font-mono text-xs font-bold">{p.frequency}% ra thi</span>
                    </div>
                    <RichText text={p.summary} className="text-xs text-slate-600 dark:text-slate-300" />
                    <div className="space-y-1 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950">
                      {p.recurringVariations.map((v, k) => (
                        <div key={k} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          <RichText text={v} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                    <div className="rounded-lg bg-amber-50 p-2.5 text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                      <strong>⚡ UIT Knowledge: </strong>
                      <RichText text={p.uitKnowledgeTip} className="inline" />
                    </div>
                    <div className="rounded-lg bg-blue-50 p-2.5 text-blue-950 dark:bg-blue-950/30 dark:text-blue-200">
                      <strong>📘 BHT CNPM - UIT: </strong>
                      <RichText text={p.bhtTip} className="inline" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: INTERACTIVE LAB + TRAP QUIZ + YOUTUBE ==================== */}
      {activeTab === 'lab' && (
        <div className="mt-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-3 text-lg font-extrabold text-slate-900 dark:text-white">
              Phòng Lab Tương Tác — {subject.shortName}
            </h2>
            <SubjectTools subjectId={subject.id} />
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Luyện Bắt Bẫy Kinh Điển — {subject.code}
            </h2>
            <div className="grid gap-4">
              {subject.quizzes.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                const answered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500">Câu {qIdx + 1} · {q.topic}</span>
                      <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                        {q.trapLabel}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      <RichText text={q.question} />
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        let cls = 'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200';
                        if (answered) {
                          if (optIdx === q.correctIndex) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold dark:bg-emerald-950/50 dark:text-emerald-200';
                          else if (optIdx === chosen) cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectQuiz(q.id, optIdx, q.correctIndex)}
                            className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                          >
                            <span className="mt-0.5 font-mono font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                            <RichText text={opt} />
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className={`mt-3 rounded-xl p-3 text-xs ${isCorrect ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200' : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'}`}>
                        <span className="font-bold">
                          {isCorrect ? '🎉 Chuẩn xác! ' : `💡 Chưa đúng (đáp án đúng là ${String.fromCharCode(65 + q.correctIndex)}): `}
                        </span>
                        <RichText text={q.explanation} className="inline" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <Youtube className="h-5 w-5 text-red-600" />
              <span>Video Ôn Tập &amp; Chữa Đề (UIT Knowledge &amp; BHT CNPM - UIT)</span>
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
                    Mở kênh / Tài liệu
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
