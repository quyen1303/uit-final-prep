'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  BookCheck,
  Clock,
  Code2,
  Cpu,
  FileSpreadsheet,
  FileText,
  Flame,
  Sigma,
  Sparkles,
  Target,
  Youtube,
} from 'lucide-react';
import { SUBJECTS } from '@/data';
import { CPP_FOR_OOP_TOPICS } from '@/data/cppForOop';
import { useAppState } from '@/components/AppProvider';
import { SubjectId } from '@/types/course';

const SUBJECT_ICONS: Record<SubjectId, React.ElementType> = {
  oop: Cpu,
  'giai-tich': Sigma,
  'xac-suat-thong-ke': BarChart3,
};

export default function HomePage() {
  const { isCompleted, completionPercent, completedIds, totalTrackedItems } = useAppState();
  const cppDone = CPP_FOR_OOP_TOPICS.filter((t) => isCompleted(t.id)).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/20" />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-sky-300">
              <Flame className="h-3.5 w-3.5 text-orange-500" />
              <span>11 Nguyên Đề Thi Cuối Kỳ Thật UIT (2022–2026) + Giải Từng Li Từng Tí</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
              Mở thẳng <span className="text-blue-600 dark:text-sky-400">Nguyên Đề Cuối Kỳ</span> &amp; giải chi tiết từng bước:{' '}
              <span className="bg-gradient-to-r from-violet-600 via-emerald-600 to-amber-500 bg-clip-text text-transparent">
                OOP C++, Giải tích &amp; XSTK
              </span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Không lý thuyết suông! Mỗi môn đi thẳng vào <strong>2 đề thi cuối kỳ trọn vẹn chuẩn UIT (2021–2025)</strong>, phân tích từ lúc đọc đề gạch từ khóa → chọn công thức/cú pháp → biến đổi từng dòng không nhảy bước theo đúng phong cách{' '}
              <strong>UIT Knowledge</strong> &amp; <strong>Ban Học Tập CNPM - UIT</strong>. Kèm riêng cẩm nang <strong>C++ thực chiến để làm bài thi OOP</strong>!
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/cpp-cho-oop"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-violet-700"
              >
                <Code2 className="h-4 w-4" />
                Học C++ thực chiến để code OOP
              </Link>
              <Link
                href="/mon/oop"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <FileText className="h-4 w-4" />
                Giải Nguyên Đề Ngay
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/so-tay"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <FileSpreadsheet className="h-4 w-4 text-amber-600" />
                Sổ tay A4 in phòng thi
              </Link>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-slate-950/90 lg:col-span-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Tiến độ cày đề cuối kỳ
              </span>
              <span className="font-mono text-lg font-extrabold text-blue-600 dark:text-sky-400">
                {completionPercent}%
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-emerald-500 transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Đã nắm chắc <strong className="text-slate-800 dark:text-slate-200">{completedIds.length}/{totalTrackedItems}</strong> câu trong đề thi, kỹ năng C++ &amp; câu bắt bẫy.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white">11 đề</div>
                <div className="text-[11px] text-slate-500">Nguyên đề thật giải từng li</div>
              </div>
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white">6 kỹ năng</div>
                <div className="text-[11px] text-slate-500">C++ mổ xẻ riêng cho OOP</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Banner: C++ for OOP (NOT IT001) */}
      <section className="mt-7">
        <Link
          href="/cpp-cho-oop"
          className="group flex flex-col justify-between gap-4 rounded-2xl border-2 border-violet-200 bg-gradient-to-r from-violet-50 via-indigo-50/70 to-white p-5 shadow-sm transition hover:border-violet-400 hover:shadow-md dark:border-violet-900/60 dark:from-violet-950/40 dark:via-indigo-950/20 dark:to-slate-900 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-sm">
              <Code2 className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-violet-600 px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                  Bắt đầu từ đây nếu còn yếu C++
                </span>
                <span className="text-xs font-bold text-violet-700 dark:text-violet-300">
                  Đã hiểu {cppDone}/{CPP_FOR_OOP_TOPICS.length} kỹ năng
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">
                C++ Thực Chiến Để Làm Đề OOP (Giải thích từng ký tự &amp;, *, -&gt;, new/delete[], const, friend, virtual)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Giải phẫu rõ ràng tại sao phải viết <code className="font-mono font-bold">friend istream&amp; operator&gt;&gt;</code>, tại sao <code className="font-mono font-bold">ds[i]-&gt;TinhLuong()</code> dùng mũi tên, và so sánh Code Sai vs Code Đúng ăn điểm!
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white group-hover:bg-violet-700">
            Mở Cẩm nang C++
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </section>

      {/* 3 Core Final Exam Subjects */}
      <section className="mt-8 space-y-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            3 Môn Thi Cuối Kỳ — Chọn môn để mở ngay 2 Nguyên Đề &amp; Hướng Dẫn Giải Từng Li Từng Tí
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Mỗi môn đều có sẵn 2 đề cuối kỳ hoàn chỉnh (hiển thị như tờ đề thi UIT thật), đồng hồ 90 phút, giải từng bước nhỏ &amp; phòng Lab tương tác.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {SUBJECTS.map((s) => {
            const Icon = SUBJECT_ICONS[s.id];
            const total = s.exams.reduce((a, e) => a + e.questions.length, 0) + s.quizzes.length;
            const done =
              s.exams.reduce((a, e) => a + e.questions.filter((q) => isCompleted(q.id)).length, 0) +
              s.quizzes.filter((q) => isCompleted(q.id)).length;
            const pct = Math.round((done / Math.max(1, total)) * 100);

            return (
              <Link
                key={s.id}
                href={`/mon/${s.id}`}
                className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${s.accent.gradient}`} />

                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.accent.badgeBg} ${s.accent.badgeText}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          s.examMeta.openBook
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {s.examMeta.openBook ? 'Đề mở' : 'Đề đóng'}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <Clock className="h-3 w-3" />
                        {s.examMeta.duration}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-xs font-extrabold text-slate-500">{s.code}</div>
                    <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                      {s.name}
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.tagline}
                  </p>

                  {/* Preview the years available */}
                  <div className="space-y-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Chọn năm học bên trong môn này:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {s.yearSlots.map((slot) => (
                        <span
                          key={slot.folderKey}
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                            slot.examId
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                              : 'bg-slate-200/70 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                          }`}
                        >
                          {slot.year}
                        </span>
                      ))}
                    </div>
                    <div className="font-mono text-[10px] text-slate-400">
                      Folder dán PDF/Word: {s.uploadFolder}/
                    </div>
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Đã cày: {done}/{total} câu</span>
                    <span className="inline-flex items-center gap-1 font-bold text-blue-600 transition group-hover:translate-x-0.5 dark:text-sky-400">
                      Mở nguyên đề
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${s.accent.gradient}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Cross-Subject Exam DNA Comparison Matrix */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center gap-2">
          <Target className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Quy Luật Ra Đề Cuối Kỳ UIT (2021–2025) — Tóm Tắt Nhanh 3 Môn
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950">
                <th className="p-3 font-bold">Môn học</th>
                <th className="p-3 font-bold">Quy chế</th>
                <th className="p-3 font-bold">Khung đề bất biến</th>
                <th className="p-3 font-bold">Mỏ điểm dễ ăn nhất</th>
                <th className="p-3 font-bold">Bẫy chết người hay gặp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-bold text-violet-700 dark:text-violet-400">IT002 · OOP C++</td>
                <td className="p-3">90p · Đề đóng</td>
                <td className="p-3">Cố định 3 câu: Lý thuyết/Trace · Class từ <code className="font-mono">main()</code> · Kế thừa Đa hình</td>
                <td className="p-3">Đọc ngược <code className="font-mono">main()</code> Câu 2 + Khung <code className="font-mono">vector&lt;Base*&gt;</code> Câu 3</td>
                <td className="p-3 text-rose-600 dark:text-rose-400">Thiếu <code className="font-mono">virtual ~Base()</code>, Shallow copy mảng động, quên <code className="font-mono">const</code> ở <code className="font-mono">&lt;&lt;</code></td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">MA006 · Giải tích</td>
                <td className="p-3">90p · Đề đóng + Casio</td>
                <td className="p-3">Cố định 5 câu: Đổi cận (2đ) · Thể tích (2đ) · PTVP (3.5đ) · KKT (1.5đ) · Armijo (1đ)</td>
                <td className="p-3">PTVP (3.5đ) + Chứng minh lồi KKT (1.5đ) + Bấm Casio Armijo (1đ)</td>
                <td className="p-3 text-rose-600 dark:text-rose-400">Bẫy <code className="font-mono">x&apos;=dx/dy</code> Bernoulli, quên Jacobian <code className="font-mono">ρ²sinθ</code>, thiếu làm tròn 6 chữ số</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-700 dark:text-amber-400">MA005 · XSTK</td>
                <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">90p · ĐƯỢC MANG TÀI LIỆU</td>
                <td className="p-3">3 chương cuối: Vector (X,Y) · Ước lượng &amp; Cỡ mẫu · Kiểm định 5 bước · Hồi quy</td>
                <td className="p-3">Bấm Casio <code className="font-mono">MENU 6 → 2</code> ăn trọn Hồi quy + Bảng rời rạc</td>
                <td className="p-3 text-rose-600 dark:text-rose-400">Nhầm Z / Student t khi n &lt; 30, dùng f thay p₀, độ dài L = 2ε</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 2 Channel Styles */}
      <section className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/70 to-white p-6 dark:border-amber-900/50 dark:from-amber-950/25 dark:to-slate-900">
          <div className="mb-3 flex items-center gap-2 text-base font-extrabold text-amber-900 dark:text-amber-300">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <span>Phong cách UIT Knowledge (Phan Trọng Đĩnh)</span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>• <strong>Đọc đề trong 5 giây biết ngay dạng toán:</strong> Đánh dấu từ khóa, khẩu quyết nhớ nhanh không học vẹt.</li>
            <li>• <strong>Tận dụng tối đa Casio fx-580VN X:</strong> Bấm Hồi quy (<code className="font-mono">MENU 6 → 2</code>), kiểm tra tích phân &amp; hệ điểm dừng.</li>
            <li>• <strong>Chỉ thẳng bẫy hay rớt nhất</strong> ngay tại từng bước giải trong đề thi.</li>
          </ul>
          <a
            href="https://www.youtube.com/results?search_query=UIT+Knowledge"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:underline dark:text-amber-400"
          >
            <Youtube className="h-4 w-4 text-red-600" />
            Tìm video ôn thi trên UIT Knowledge →
          </a>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/70 to-white p-6 dark:border-blue-900/50 dark:from-blue-950/25 dark:to-slate-900">
          <div className="mb-3 flex items-center gap-2 text-base font-extrabold text-blue-900 dark:text-sky-300">
            <BookCheck className="h-5 w-5 text-blue-600" />
            <span>Phong cách Ban Học Tập Công Nghệ Phần Mềm - UIT</span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>• <strong>Trình bày chuẩn barem giảng viên UIT:</strong> Vẽ hình miền D Giải tích, 5 bước Kiểm định XSTK, sơ đồ lớp UML cho OOP.</li>
            <li>• <strong>Code C++ sạch &amp; an toàn bộ nhớ:</strong> Đủ Rule of Three, <code className="font-mono">virtual ~Base()</code>, <code className="font-mono">cin.ignore()</code> không rò rỉ RAM.</li>
            <li>• <strong>Chữa trọn vẹn nguyên đề thi các năm</strong> từ kho đề <code className="font-mono">bhtcnpm.com</code>.</li>
          </ul>
          <a
            href="https://www.youtube.com/@bhtcnpm"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline dark:text-sky-400"
          >
            <Youtube className="h-4 w-4 text-red-600" />
            Mở kênh Ban Học Tập CNPM - UIT (@bhtcnpm) →
          </a>
        </div>
      </section>
    </div>
  );
}
