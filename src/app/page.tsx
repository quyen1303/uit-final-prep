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
  Flame,
  Sigma,
  Sparkles,
  Target,
  Youtube,
} from 'lucide-react';
import { SUBJECTS } from '@/data';
import { useAppState } from '@/components/AppProvider';
import { SubjectId } from '@/types/course';

const SUBJECT_ICONS: Record<SubjectId, React.ElementType> = {
  it001: Code2,
  it002: Cpu,
  ma006: Sigma,
  ma005: BarChart3,
};

export default function HomePage() {
  const { isCompleted, completionPercent, completedIds, totalTrackedItems } = useAppState();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/20" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-sky-300">
              <Flame className="h-3.5 w-3.5 text-orange-500" />
              <span>Chuyên trang Ôn Thi Cuối Kỳ UIT · Phân tích Quy luật Đề 2021–2025</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
              Làm chủ 4 môn nền tảng UIT:{' '}
              <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-emerald-600 bg-clip-text text-transparent">
                C++, OOP, Giải tích & XSTK
              </span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Hệ thống hóa trọn bộ <strong>quy luật ra đề cuối kỳ</strong> từ các đề thi các năm trước, kết hợp tư duy giải nhanh cấp tốc của{' '}
              <strong>UIT Knowledge</strong> (mẹo nhận dạng 5 giây, bấm Casio 580VN X, bắt bẫy) và phong cách trình bày ăn trọn điểm barem của{' '}
              <strong>Ban Học Tập Công Nghệ Phần Mềm - UIT</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/mon/it001"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                Bắt đầu ôn ngay
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/so-tay"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <FileSpreadsheet className="h-4 w-4 text-amber-600" />
                Mở Sổ tay A4 & Checklist
              </Link>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-slate-950/90 lg:col-span-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Tiến độ ôn cuối kỳ của bạn
              </span>
              <span className="font-mono text-lg font-extrabold text-blue-600 dark:text-sky-400">
                {completionPercent}%
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Đã hoàn thành <strong className="text-slate-800 dark:text-slate-200">{completedIds.length}/{totalTrackedItems}</strong> chuyên đề & câu hỏi bắt bẫy (tự lưu trên trình duyệt).
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white">4</div>
                <div className="text-[11px] text-slate-500">Đề thi thử 90p chuẩn</div>
              </div>
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white">4</div>
                <div className="text-[11px] text-slate-500">Phòng Lab tương tác</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Subject Cards */}
      <section className="mt-8 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Chọn môn học để vào không gian ôn cuối kỳ
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Mỗi môn đều có đủ 5 tab: Quy luật ra đề · Kiến thức & Cách giải · Đề mẫu 90p · Luyện bẫy · Công cụ tương tác
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SUBJECTS.map((s) => {
            const Icon = SUBJECT_ICONS[s.id];
            const total = s.lessons.length + s.quizzes.length;
            const done =
              s.lessons.filter((l) => isCompleted(l.id)).length +
              s.quizzes.filter((q) => isCompleted(q.id)).length;
            const pct = Math.round((done / Math.max(1, total)) * 100);

            return (
              <Link
                key={s.id}
                href={`/mon/${s.id}`}
                className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.accent.gradient}`} />

                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.accent.badgeBg} ${s.accent.badgeText}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-extrabold text-slate-500">{s.code}</span>
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                              s.examMeta.openBook
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {s.examMeta.openBook ? 'Mở tài liệu' : 'Đề đóng'}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                          {s.name}
                        </h3>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <Clock className="h-3 w-3" />
                      {s.examMeta.duration}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.tagline}
                  </p>

                  {/* Top 2 recurring exam slots */}
                  <div className="space-y-1.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Trọng tâm 100% ra thi cuối kỳ:
                    </div>
                    {s.examPatterns.slice(0, 3).map((p) => (
                      <div key={p.id} className="flex items-center justify-between gap-2 text-xs">
                        <span className="truncate font-medium text-slate-700 dark:text-slate-300">
                          • {p.slot}: {p.title.replace(/\$[^$]+\$/g, '')}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] font-bold text-blue-600 dark:text-sky-400">
                          {p.frequency}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Tiến độ: {done}/{total} mục</span>
                    <span className="inline-flex items-center gap-1 font-bold text-blue-600 group-hover:translate-x-0.5 transition dark:text-sky-400">
                      Vào ôn môn này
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
            Bản đồ So sánh Quy luật Ra đề Cuối kỳ 4 môn UIT (2021–2025)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950">
                <th className="p-3 font-bold">Môn học</th>
                <th className="p-3 font-bold">Quy chế phòng thi</th>
                <th className="p-3 font-bold">Khung đề bất biến</th>
                <th className="p-3 font-bold">Mỏ điểm dễ ăn nhất</th>
                <th className="p-3 font-bold">Bẫy chết người hay gặp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-bold text-blue-700 dark:text-sky-400">IT001 · C++</td>
                <td className="p-3">90p · Đề đóng</td>
                <td className="p-3">50% Trace code (Câu 1–8) + 50% Viết hàm Mảng 2D/Struct</td>
                <td className="p-3">Kẻ bảng Trace + Ma trận vuông + Khung Struct chuẩn</td>
                <td className="p-3 text-rose-600 dark:text-rose-400">Ngắn mạch <code className="font-mono">||/&&</code>, <code className="font-mono">switch</code> thiếu <code className="font-mono">break</code>, <code className="font-mono">*p++</code></td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-violet-700 dark:text-violet-400">IT002 · OOP</td>
                <td className="p-3">90p · Đề đóng</td>
                <td className="p-3">Cố định 3 câu: Lý thuyết · Class từ <code className="font-mono">main()</code> · Kế thừa Đa hình</td>
                <td className="p-3">Đọc ngược <code className="font-mono">main()</code> Câu 2 + Khung <code className="font-mono">vector&lt;Base*&gt;</code> Câu 3</td>
                <td className="p-3 text-rose-600 dark:text-rose-400">Thiếu <code className="font-mono">virtual ~Base()</code>, Shallow copy con trỏ động</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">MA006 · Giải tích</td>
                <td className="p-3">90p · Đề đóng + Casio</td>
                <td className="p-3">4–5 câu: Tích phân kép · Green/Thể tích · Cực trị · PTVP</td>
                <td className="p-3">PTVP cấp 2 hệ số hằng + Cực trị tự do Hessian</td>
                <td className="p-3 text-rose-600 dark:text-rose-400">Quên Jacobian r, sai độ bội s, ngược chiều Green</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-700 dark:text-amber-400">MA005 · XSTK</td>
                <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">90p · ĐƯỢC MANG TÀI LIỆU</td>
                <td className="p-3">3 chương cuối: Vector (X,Y) · Ước lượng · Kiểm định · Hồi quy</td>
                <td className="p-3">Bấm Casio <code className="font-mono">MENU 6 → 2</code> ăn trọn Hồi quy + Bảng rời rạc</td>
                <td className="p-3 text-rose-600 dark:text-rose-400">Nhầm Z/Student t, dùng f thay p0, độ dài L = 2ε</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Teaching Style Methodology Section */}
      <section className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/70 to-white p-6 dark:border-amber-900/50 dark:from-amber-950/25 dark:to-slate-900">
          <div className="mb-3 flex items-center gap-2 text-base font-extrabold text-amber-900 dark:text-amber-300">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <span>Phong cách UIT Knowledge (Phan Trọng Đĩnh)</span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>• <strong>Tư duy "1 đêm qua môn / lấy lại gốc":</strong> Bỏ qua chứng minh dài dòng, đi thẳng vào dấu hiệu nhận diện dạng toán trong 5 giây.</li>
            <li>• <strong>Khai thác triệt để Casio fx-580VN X:</strong> Bấm Hồi quy (<code className="font-mono">MENU 6 → 2</code>), kiểm tra tích phân/hệ điểm dừng để triệt tiêu lỗi tính tay.</li>
            <li>• <strong>Chỉ thẳng bẫy hay rớt nhất:</strong> Nhớ mẹo ngắn gọn bằng khẩu quyết (VD: "Có virtual theo Con, không virtual theo Cha").</li>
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
            <li>• <strong>Chuẩn barem chấm điểm giảng viên UIT:</strong> Trình bày đủ bước (vẽ miền D Giải tích, 5 bước Kiểm định XSTK, sơ đồ lớp UML cho OOP).</li>
            <li>• <strong>Code sạch &amp; An toàn bộ nhớ:</strong> Tách hàm nhỏ rõ ràng, <code className="font-mono">cin.ignore()</code> chuẩn, Rule of Three &amp; <code className="font-mono">virtual ~Base()</code> không rò rỉ.</li>
            <li>• <strong>Luyện sát đề thi các học kỳ gần nhất:</strong> Bám sát bộ đề tổng hợp từ cộng đồng BHT CNPM (<code className="font-mono">bhtcnpm.com</code>).</li>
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
