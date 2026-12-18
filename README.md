# UIT Final Prep Hub — Ôn Thi Cuối Kỳ UIT (IT001, IT002, MA006, MA005)

Ứng dụng web học và ôn thi cuối kỳ 4 môn nền tảng tại **UIT (ĐHQG-HCM)**:
- **IT001 — Nhập môn Lập trình (C++)**
- **IT002 — Lập trình Hướng đối tượng (OOP C++)**
- **MA006 — Giải tích**
- **MA005 — Xác suất Thống kê**

Tổng hợp **quy luật ra đề cuối kỳ (2021–2025)** kết hợp phong cách giải đề từ kênh YouTube **UIT Knowledge** và **Ban Học Tập Công Nghệ Phần Mềm - UIT (`@bhtcnpm`)**.

## Tính năng nổi bật
- **Phân tích Quy luật Ra đề (2021–2025):** Ma trận từng câu hỏi, tần suất ra thi, bẫy thường gặp và chiến thuật ôn cấp tốc.
- **Kiến thức cốt lõi & Cách giải chi tiết:** Hiển thị công thức toán chuẩn **KaTeX**, mã nguồn C++ có tô màu cú pháp & nút Copy.
- **Đề thi thử cuối kỳ 90 phút:** Đồng hồ đếm ngược, gợi ý và lời giải từng bước.
- **Luyện bẫy nhanh (Quiz):** Trắc nghiệm bắt bẫy kinh điển, tự động lưu tiến độ trên trình duyệt.
- **4 Phòng Lab Tương tác:** Trace code C++ từng bước, Mô phỏng `virtual` OOP, Máy tính PTVP cấp 2 & Hessian, Cây quyết định $Z/t$ & Hồi quy Casio fx-580VN X.
- **Sổ tay A4 in mang vào phòng thi:** Lọc riêng MA005 (đề mở) để in A4 / lưu PDF.

## Chạy cục bộ (Local)
```bash
npm install
npm run dev
```

## Tự động Build & Deploy độc lập (GitHub Pages)
Dự án đã cấu hình sẵn Next.js Static Export (`output: 'export'`) và workflow `.github/workflows/deploy.yml`:
1. Vào **Settings → Pages → Build and deployment → Source** chọn **GitHub Actions**.
2. Mỗi lần push lên nhánh `main`, GitHub Actions sẽ tự động `npm ci`, `npm run build` và xuất bản website độc lập tại `https://quyen1303.github.io/<ten-repo>/`.
