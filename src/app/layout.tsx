import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/AppProvider';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'UIT Final Prep Hub — Ôn Thi Cuối Kỳ C++, OOP, Giải Tích & XSTK',
  description:
    'Nền tảng ôn thi cuối kỳ chuẩn UIT cho 4 môn IT001, IT002, MA006, MA005 theo phong cách UIT Knowledge & Ban Học Tập Công Nghệ Phần Mềm - UIT, kèm phân tích quy luật ra đề 2021–2025.',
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
                UIT Final Prep Hub · Tổng ôn cuối kỳ IT001 (C++), IT002 (OOP), MA006 (Giải tích), MA005 (XSTK)
              </p>
              <p className="mt-1">
                Tham khảo phong cách giải đề &amp; tư duy ôn thi từ kênh YouTube{' '}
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
