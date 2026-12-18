# Hướng dẫn dán file đề thi PDF / Word để cập nhật lên website

Bạn chỉ cần **copy / dán trực tiếp các file đề thi** (`.pdf`, `.docx`, `.doc`, `.png`, `.jpg`) vào đúng thư mục môn học và năm học tương ứng bên trong `de-thi-goc/`:

```text
de-thi-goc/
├── 01-oop-it002/                 ← Lập trình Hướng đối tượng (OOP - IT002)
│   ├── 2021-2022/
│   ├── 2022-2023/
│   ├── 2023-2024/
│   ├── 2024-2025/
│   └── 2025-2026/
├── 02-giai-tich-ma006/           ← Giải tích (MA006)
│   ├── 2021-2022/
│   ├── 2022-2023/
│   ├── 2023-2024/
│   ├── 2024-2025/
│   └── 2025-2026/
└── 03-xac-suat-thong-ke-ma005/   ← Xác suất Thống kê (MA005)
    ├── 2021-2022/
    ├── 2022-2023/
    ├── 2023-2024/
    ├── 2024-2025/
    └── 2025-2026/
```

## Cách cập nhật lên web sau khi dán file:
1. Dán các file đề thi (PDF / Word / ảnh chụp đề) vào đúng năm học.
2. Nhắn cho AI: **"tôi đã dán đề vào folder de-thi-goc rồi, đọc và giải từng li từng tí rồi update lên web giúp tôi"**.
3. AI sẽ tự đọc toàn bộ đề trong `de-thi-goc/`, gõ lại chuẩn xác đề bài (KaTeX + Code C++ + Bảng), viết hướng dẫn giải từng li từng tí theo phong cách **UIT Knowledge × BHT CNPM**, build và tự động push lên `https://quyen1303.github.io/uit-final-prep/`!
