import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/AppProvider';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'UIT Final Prep Hub — Giải Nguyên Đề Cuối Kỳ OOP (C++), Giải Tích & XSTK',
  description:
    'Nguyên đề thi cuối kỳ chuẩn UIT kèm hướng dẫn giải từng li từng tí cho 3 môn OOP C++ (IT002), Giải tích (MA006), Xác suất Thống kê (MA005) và Cẩm nang C++ thực chiến để làm OOP.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
        <AppProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-130px)]">{children}</main>
          <footer className="no-print mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <div className="mx-auto max-w-7xl px-4">
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                UIT Final Prep Hub · Nguyên đề cuối kỳ &amp; Giải từng li từng tí: OOP C++ (IT002) · Giải tích (MA006) · XSTK (MA005)
              </p>
              <p className="mt-1">
                Phong cách nhận dạng đề &amp; trình bày theo{' '}
                <strong className="text-slate-700 dark:text-slate-200">UIT Knowledge</strong> và{' '}
                <strong className="text-slate-700 dark:text-slate-200">Ban Học Tập Công Nghệ Phần Mềm - UIT</strong>.
              </p>
            </div>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
