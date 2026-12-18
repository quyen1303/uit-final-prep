import { SubjectData } from '@/types/course';

export const it001Data: SubjectData = {
  id: 'it001',
  code: 'IT001',
  name: 'Nhập môn Lập trình (C++)',
  shortName: 'C++ (IT001)',
  tagline: 'Trace code không dính bẫy · Làm chủ Mảng, Con trỏ, Struct & Đệ quy chuẩn đề UIT',
  accent: {
    primary: '#2563eb',
    badgeBg: 'bg-blue-100 dark:bg-blue-950/60',
    badgeText: 'text-blue-700 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-800/60',
    gradient: 'from-blue-600 to-indigo-600',
  },
  examMeta: {
    duration: '90 phút',
    openBook: false,
    openBookNote: 'KHÔNG sử dụng tài liệu — Thi viết trên giấy (đọc code + viết hàm/chương trình)',
    format: '12–16 câu (Trace code / Nhận định + Tự luận code tay C++)',
    finalWeight: '50% tổng điểm môn (Giữa kỳ 20% + Thực hành 30% + Cuối kỳ 50%)',
    focusScope: 'Toàn bộ chương trình, đặc biệt nặng nửa sau: Hàm, Đệ quy, Mảng 1D/2D, Chuỗi, Con trỏ & Struct',
  },
  overallRuleSummary:
    'Đề cuối kỳ IT001 của UIT qua các năm 2021–2025 giữ cấu trúc "2 nửa rõ rệt": Nửa đầu (Câu 1–8) cực kỳ thích gài bẫy ngữ nghĩa C++ (short-circuit `&&`/`||`, `switch` thiếu `break`, `++a`/`a++`, tham trị vs tham chiếu, đệ quy); Nửa sau (Câu 9–16 hoặc Tự luận) xoay quanh duyệt Ma trận (đường chéo/tam giác), Chuỗi `char[]`, Con trỏ trỏ mảng `*(a+i)` và quản lý mảng `struct`.',
  oneNightStrategy: {
    targetPass: 'Ăn trọn 100% các câu Trace cơ bản (Toán tử, If-else, Switch, Vòng lặp) + viết chuẩn khung Nhập/Xuất Mảng & Struct → chắc chắn >= 6.5 điểm.',
    targetHigh: 'Làm chủ bảng Trace đệ quy, không sai 1 bit nào ở phần Con trỏ + Mảng 2D, xử lý sạch ký tự xuống dòng `cin.ignore()` ở Chuỗi/Struct → 8.5–10 điểm.',
    goldenRules: [
      'Gặp đề Trace code: LUÔN kẻ bảng giá trị biến theo từng dòng (phong cách BHT CNPM - UIT), tuyệt đối không nhẩm trong đầu.',
      'Gặp `&&` hoặc `||`: Kiểm tra NGAY vế trái có làm ngắn mạch (short-circuit) khiến `x++` ở vế phải KHÔNG chạy hay không.',
      'Gặp `switch-case`: Quét mắt tìm chữ `break;` đầu tiên — thiếu `break` là chạy xuyên xuống (fall-through) tới hết.',
      'Gặp `struct` có nhập chuỗi sau nhập số: Phải có `cin.ignore();` trước `cin.getline(...)` hoặc `getline(cin, ...)`.',
    ],
  },
  examPatterns: [
    {
      id: 'it001-p1',
      slot: 'Nhóm 1 · Câu 1–4',
      title: 'Biểu thức, Toán tử, Ngắn mạch & Switch Fall-through',
      points: '2.0 – 2.5 điểm',
      frequency: 100,
      priority: 'high-trap',
      description:
        'Kiểm tra độ hiểu sâu về chia nguyên (`/`), chia dư (`%`), tiền/hậu tăng (`++a` vs `a++`), ngắn mạch logic (`&&`, `||`) và `switch` không có `break`.',
      subtypes: [
        'Biểu thức trộn `a++`, `++a` với toán tử 3 ngôi `?:`',
        'Điều kiện `if (!y || x++)` — vế trái đúng nên vế phải bị bỏ qua',
        'Switch-case cố tình bỏ `break` tạo hiệu ứng trôi lệnh',
        'Ép kiểu ngầm định giữa `int` và `double` (`5/2 = 2` vs `5.0/2 = 2.5`)',
      ],
      yearlyTrend: 'Xuất hiện 100% các kỳ HK1 2021–2025, luôn là 3–4 câu mở đầu đề thi.',
      uitKnowledgeTip:
        'UIT Knowledge nhắc: Gặp `a++` cứ khoanh tròn "xài trước rồi mới tăng sau dấu chấm phẩy"; gặp `||` mà vế trái đã khác 0 thì gạch bỏ luôn vế phải!',
      bhtTip:
        'BHT CNPM khuyên kẻ 4 cột `Dòng | a | b | c` ra giấy nháp; mỗi câu chỉ tốn 45 giây mà tỷ lệ đúng 100%.',
    },
    {
      id: 'it001-p2',
      slot: 'Nhóm 2 · Câu 5–8',
      title: 'Vòng lặp, Hàm (Tham trị / Tham chiếu) & Đệ quy',
      points: '2.0 – 2.5 điểm',
      frequency: 98,
      priority: 'must-have',
      description:
        'Trace vòng lặp lồng nhau (`for`/`while` có `break`, `continue`), phân biệt truyền tham trị (`int x`) và tham chiếu (`int &x`), biến `static`, và tính giá trị hàm đệ quy.',
      subtypes: [
        'Hàm truyền tham chiếu `&a` làm thay đổi biến ngoài `main()`',
        'Biến `static int cnt = 0;` giữ nguyên giá trị qua nhiều lần gọi hàm',
        'Đệ quy tính tổng, Fibonacci, UCLN hoặc in ngược chữ số',
        'Vòng lặp `for` có `continue` bỏ qua nửa sau thân vòng lặp',
      ],
      yearlyTrend: 'Luôn có 1 câu Tham trị/Tham chiếu và 1 câu Đệ quy trong mọi đề cuối kỳ IT001.',
      uitKnowledgeTip:
        'Vẽ cây gọi hàm đệ quy từ trên xuống (lưu ý vị trí lệnh `cout` nằm TRƯỚC hay SAU lời gọi đệ quy — trước là in xuôi, sau là in ngược!).',
      bhtTip:
        'Khi viết hàm đệ quy tự luận, luôn ghi rõ 2 dòng đầu là điều kiện dừng (Base case) để ăn điểm cấu trúc ngay cả khi biểu thức truy hồi còn thiếu sót.',
    },
    {
      id: 'it001-p3',
      slot: 'Nhóm 3 · Câu 9–12',
      title: 'Mảng 1 chiều, Ma trận 2 chiều & Chuỗi ký tự',
      points: '2.5 – 3.0 điểm',
      frequency: 100,
      priority: 'must-have',
      description:
        'Trọng tâm viết code tay: kiểm tra mảng đối xứng/nguyên tố, thêm/xóa phần tử, duyệt đường chéo chính/phụ/tam giác ma trận vuông, xử lý chuỗi C-string (`char s[]`) hoặc `std::string`.',
      subtypes: [
        'Đường chéo chính (`i == j`), đường chéo phụ (`i + j == n - 1`)',
        'Tam giác trên (`j >= i`), tam giác dưới (`j <= i`), biên ma trận',
        'Xóa phần tử tại vị trí `k` (dịch trái, giảm `n--`) và thêm phần tử',
        'Đếm từ, chuẩn hóa khoảng trắng, kiểm tra chuỗi đối xứng (Palindrome)',
      ],
      yearlyTrend: 'HK1 2022–2024 cực chuộng bài ma trận vuông (tìm max trên tam giác trên / kiểm tra ma trận đối xứng) và xử lý mảng không dùng thư viện lạ.',
      uitKnowledgeTip:
        'Nhớ câu thần chú ma trận vuông kích thước `n x n`: Chéo chính `i == j`, Chéo phụ `i + j == n - 1`. Vẽ nháp ma trận `3x3` đánh số `(0,0)..(2,2)` là không bao giờ nhầm dấu `<` hay `>`!',
      bhtTip:
        'BHT CNPM lưu ý: Tham số mảng 2D truyền vào hàm C++ BẮT BUỘC ghi rõ số cột, ví dụ `void Xuat(int a[][MAX], int n, int m)`. Thiếu `MAX` sẽ bị trừ điểm cú pháp!',
    },
    {
      id: 'it001-p4',
      slot: 'Nhóm 4 · Câu 13–16',
      title: 'Con trỏ (Pointer) & Kiểu Cấu trúc (Struct)',
      points: '2.5 – 3.0 điểm',
      frequency: 95,
      priority: 'differentiator',
      description:
        'Phần phân loại điểm 8–10: Đọc/sửa lỗi con trỏ (`*p`, `&x`, `p++`, `*(a+i)`, cấp phát động `new`/`delete`) và xây dựng `struct` quản lý danh sách (SinhVien, PhanSo, Diem, NhanVien).',
      subtypes: [
        'Trace con trỏ trỏ vào mảng: `int *p = a; *(p + 2)` và `*p++`',
        'Phát hiện lỗi con trỏ: con trỏ rác chưa khởi tạo, memory leak, delete nhầm',
        'Khai báo `struct`, nhập/xuất danh sách `struct`, tìm max/min theo tiêu chí',
        'Sắp xếp mảng `struct` (Interchange Sort / Bubble Sort) và rút gọn `PhanSo`',
      ],
      yearlyTrend: 'Từ 2023–2025, câu cuối luôn là 1 bài `struct` trọn vẹn (2–2.5 điểm) kết hợp mảng và hàm con.',
      uitKnowledgeTip:
        'Nhìn con trỏ hãy vẽ mũi tên chỉ vào ô nhớ! `p` là địa chỉ (mũi tên), `*p` là ruột bên trong ô nhớ đó. Không bao giờ lẫn lộn `p` và `*p`.',
      bhtTip:
        'Bài `struct` luôn tách thành từng hàm nhỏ: `Nhap1SV`, `NhapDS`, `XuatDS`, `TimMax` — đúng phong cách modular mà giảng viên Khoa KHMT/CNPM chấm điểm rất thoáng.',
    },
  ],
  pastExamHistory: [
    {
      year: '2021–2022',
      semester: 'HK1',
      highlights: [
        '10 câu trace code ngắn mạch + switch fall-through + con trỏ',
        'Viết hàm kiểm tra số nguyên tố & tổng tam giác trên ma trận vuông',
        'Struct PhanSo: nhập mảng phân số, tìm phân số lớn nhất',
      ],
      keyTakeaway: 'Bẫy tập trung mạnh vào `a++` kết hợp `||` và thiếu `break` trong `switch`.',
    },
    {
      year: '2022–2023',
      semester: 'HK1',
      highlights: [
        'Trace hàm có biến `static` và truyền tham chiếu `&`',
        'Đệ quy tính tổng căn lồng nhau và trace in ngược chuỗi',
        'Struct HocSinh: nhập danh sách (có `cin.ignore()`), lọc ĐTB >= 8.0',
      ],
      keyTakeaway: 'Bắt đầu tăng tỷ trọng câu đọc hiểu con trỏ mảng `*(p + i)`.',
    },
    {
      year: '2023–2024',
      semester: 'HK1',
      highlights: [
        '12 câu đọc code & sửa lỗi cú pháp/logic (có lỗi con trỏ chưa cấp phát)',
        'Mảng 2D: kiểm tra ma trận đối xứng qua đường chéo chính',
        'Struct MatHang / NhanVien: tính tổng tiền & sắp xếp giảm dần',
      ],
      keyTakeaway: 'Cấu trúc ổn định 50% đọc hiểu/trace – 50% code tay hàm trên mảng & struct.',
    },
    {
      year: '2024–2025',
      semester: 'HK1',
      highlights: [
        'Trace đệ quy phân nhánh + toán tử bit/chia dư',
        'Chuỗi ký tự chuẩn hóa & đếm tần suất xuất hiện ký tự',
        'Struct SinhVien kết hợp cấp phát động `new SinhVien[n]` và giải phóng `delete[]`',
      ],
      keyTakeaway: 'Xu hướng mới kết hợp `struct` với mảng động để làm cầu nối sang OOP (IT002).',
    },
  ],
  lessons: [
    {
      id: 'it001-l1',
      chapter: 'Chuyên đề 1 · Ăn chắc 2.5đ mở màn',
      title: 'Kỹ thuật Kẻ Bảng Trace Code: Ngắn mạch, ++a/a++ & Fall-through',
      examWeight: '2.0 – 2.5 điểm (100% ra thi)',
      difficulty: 'Cơ bản',
      styleTag: 'Kết hợp cả 2 kênh',
      summary:
        '3 loại bẫy kinh điển xuất hiện trong gần như mọi đề cuối kỳ IT001 UIT. Chỉ cần nắm đúng thứ tự thực thi của trình biên dịch C++ và kẻ bảng biến là bạn ăn trọn phần này.',
      keyFormulasOrSyntax: [
        {
          label: 'Tiền tăng (++a) vs Hậu tăng (a++)',
          code: 'int a = 3;\nint x = ++a; // a tang thanh 4 TRUOC, roi x = 4\nint y = a++; // y lay gia tri 4 TRUOC, roi a tang thanh 5',
          note: 'Nhớ nhanh: dấu `++` đứng trước → tăng trước; đứng sau → dùng xong mới tăng.',
        },
        {
          label: 'Đánh giá ngắn mạch (Short-circuit Evaluation)',
          code: '// A && B : Neu A == false (0) => KHONG chay B\n// A || B : Neu A == true (!=0) => KHONG chay B',
          note: 'Đây là bẫy số 1 của đề UIT khi vế B chứa `x++` hoặc lời gọi hàm!',
        },
        {
          label: 'Switch-case Fall-through',
          code: 'switch (k) {\n  case 1: x += 2; // KHONG co break -> chay tiep xuong case 2!\n  case 2: x *= 3; break;\n}',
          note: 'Sau khi khớp 1 `case`, chương trình bỏ qua mọi nhãn `case` phía dưới và chạy thẳng cho tới khi gặp `break;` hoặc `}`.',
        },
      ],
      methodSteps: [
        'Bước 1: Đọc lướt xem có `&&`, `||`, `++`, `--` hay `switch` thiếu `break` không — đánh dấu bút chì ngay.',
        'Bước 2: Kẻ bảng gồm cột `Bước` và các cột tên biến (`a`, `b`, `c`, `Output`).',
        'Bước 3: Chạy từng lệnh từ trên xuống dưới, cập nhật bảng ngay khi biến đổi giá trị.',
        'Bước 4: Kiểm tra định dạng `cout` có khoảng trắng (`" "`) hay xuống dòng (`endl`) hay in dính liền (`4512`).',
      ],
      workedExample: {
        problemTitle: 'Bài mẫu chuẩn Đề Cuối kỳ IT001 UIT (Tổng hợp 3 bẫy)',
        problemStatement: 'Cho đoạn mã C++ sau. Hãy cho biết kết quả chính xác in ra màn hình:',
        problemCode: `int a = 15 % 6;
int b = (a++) + 2;
int c = 0;
if (b == 5 || ++a > 10) {
    switch (a % 3) {
        case 1: c += a;
        case 2: c += 2;
        default: c++;
    }
}
cout << a << "-" << b << "-" << c;`,
        steps: [
          {
            title: 'Dòng 1–2: Chia dư & Hậu tăng',
            content: '`15 % 6 = 3` nên `a = 3`. Tiếp theo `b = (a++) + 2`: dùng `a = 3` để tính `b = 3 + 2 = 5`, sau đó `a` tăng lên `4`.',
          },
          {
            title: 'Dòng 4: Bẫy ngắn mạch `||`',
            content: 'Xét `b == 5 || ++a > 10`. Vì `b == 5` là `true`, toán tử `||` **dừng ngay lập tức**! Biểu thức `++a > 10` KHÔNG được thực thi → `a` vẫn giữ nguyên là `4` (rất nhiều bạn nhầm `a = 5`!).',
          },
          {
            title: 'Dòng 5–9: Bẫy Fall-through trong `switch`',
            content: 'Ta có `a % 3 = 4 % 3 = 1` → nhảy vào `case 1`. Do **không có `break`** ở cả `case 1` và `case 2`, chương trình chạy xuyên qua cả 3 nhánh: `c = 0 + 4 = 4` → `c = 4 + 2 = 6` → `c = 6 + 1 = 7`.',
          },
        ],
        finalAnswer: '4-5-7',
      },
      commonTraps: [
        'Quên ngắn mạch ở `||` nên lỡ tay cộng thêm `++a`.',
        'Trong `cout << a << b << c;`, không có dấu cách giữa các biến nên kết quả in liền (ví dụ `457` chứ không phải `4 5 7`).',
        'Nhầm phép gán `if (x = 0)` (gán 0 rồi trả về `false`) với phép so sánh `if (x == 0)`.',
      ],
      channelInsight: {
        uitKnowledge: 'Đọc câu nào thấy `||` hay `&&` kèm `++` ở vế phải là 99% thầy cô gài bẫy ngắn mạch! Cứ kiểm tra vế trái trước rồi mới quyết định có đụng tới vế phải hay không.',
        bhtCnpm: 'Trong các buổi Training IT001 của BHT CNPM, luôn khuyên sinh viên viết giá trị mới gạch ngang giá trị cũ ngay bên cạnh từng biến trong đề nháp.',
      },
    },
    {
      id: 'it001-l2',
      chapter: 'Chuyên đề 2 · Hàm, Con trỏ & Đệ quy',
      title: 'Tham trị vs Tham chiếu, Con trỏ Mảng & Đệ quy',
      examWeight: '2.5 – 3.0 điểm',
      difficulty: 'Trung bình',
      styleTag: 'BHT CNPM',
      summary:
        'Hiểu rõ cách bộ nhớ hoạt động khi truyền tham số vào hàm, thao tác địa chỉ với con trỏ và cách vẽ cây gọi đệ quy.',
      keyFormulasOrSyntax: [
        {
          label: 'Tham trị vs Tham chiếu vs Con trỏ',
          code: 'void f1(int x)  { x += 10; }   // Khong doi bien ngoai\nvoid f2(int &x) { x += 10; }   // DOI bien ngoai (bi danh)\nvoid f3(int *p) { *p += 10; }  // DOI bien ngoai (qua dia chi)',
          note: 'Gọi `f2(a)` truyền biến trực tiếp; gọi `f3(&a)` phải truyền địa chỉ `&a`.',
        },
        {
          label: 'Con trỏ và Mảng 1 chiều',
          code: 'int a[4] = {10, 20, 30, 40};\nint *p = a;      // p tro toi a[0]\n*(p + 2)         // tuong duong a[2] == 30\n*p++             // lay *p (10) roi tang con tro p sang a[1]',
          note: 'Ưu tiên toán tử: `++` hậu tố ưu tiên ngang `*` nhưng kết hợp từ PHẢI sang TRÁI nên `*p++` nghĩa là `*(p++)`!',
        },
      ],
      methodSteps: [
        'Bước 1 (Hàm): Kiểm tra chữ ký hàm có dấu `&` (tham chiếu) hay `*` (con trỏ) không; kiểm tra biến `static`.',
        'Bước 2 (Con trỏ): Vẽ dãy ô nhớ của mảng `a[0], a[1], ...` và vẽ mũi tên `p` dịch chuyển từng bước.',
        'Bước 3 (Đệ quy): Liệt kê lời gọi từ trên xuống (đẩy vào Stack), tới Base case thì rút ngược từ dưới lên để lấy kết quả.',
      ],
      workedExample: {
        problemTitle: 'Trace hàm kết hợp `static`, Tham chiếu & Con trỏ mảng',
        problemStatement: 'Cho biết màn hình in ra gì khi chạy chương trình sau:',
        problemCode: `void bienDoi(int a, int &b) {
    static int k = 1;
    a += k;
    b += k;
    k++;
}
int main() {
    int x = 2, y = 3;
    bienDoi(x, y);
    bienDoi(x, y);
    int arr[] = {5, 10, 15, 20};
    int *p = arr + 1;
    cout << x << " " << y << " " << *(p + 2);
}`,
        steps: [
          {
            title: 'Lần gọi `bienDoi(x, y)` thứ 1',
            content: '`k` khởi tạo lần đầu `= 1`. `a` là tham trị nên `x` ngoài `main` vẫn là `2`. `b` là tham chiếu tới `y` nên `y = 3 + 1 = 4`. Sau đó `k` tăng lên `2` và **giữ nguyên** nhờ từ khóa `static`.',
          },
          {
            title: 'Lần gọi `bienDoi(x, y)` thứ 2',
            content: '`k` lúc này bằng `2` (KHÔNG reset về 1). `x` vẫn là `2`. `y = 4 + 2 = 6`. `k` tăng lên `3`.',
          },
          {
            title: 'Con trỏ mảng `p = arr + 1`',
            content: '`arr` trỏ tới `arr[0] = 5` → `p = arr + 1` trỏ tới `arr[1] = 10` → `p + 2` trỏ tới `arr[3] = 20` → `*(p + 2) = 20`.',
          },
        ],
        finalAnswer: '2 6 20',
      },
      commonTraps: [
        'Nhầm biến `static` bị reset lại mỗi lần gọi hàm.',
        'Nhầm `(*p)++` (tăng GIÁ TRỊ tại ô nhớ) với `*p++` (lấy giá trị rồi dịch CON TRỎ sang ô kế tiếp).',
        'Quên điều kiện dừng đệ quy hoặc quên `delete[] p` sau khi dùng `new int[n]`.',
      ],
      channelInsight: {
        uitKnowledge: 'Nhớ phân biệt `(*p)++` có ngoặc là đụng vô ruột, còn `*p++` không ngoặc là dời mũi tên đi chỗ khác!',
        bhtCnpm: 'Trong đề tự luận con trỏ động, luôn viết thành cặp `int *a = new int[n];` ở đầu và `delete[] a;` ở cuối hàm `main()` để ăn trọn điểm quản lý bộ nhớ.',
      },
    },
    {
      id: 'it001-l3',
      chapter: 'Chuyên đề 3 · Tự luận Code Tay 5 điểm',
      title: 'Ma trận vuông 2D & Quản lý mảng Struct chuẩn UIT',
      examWeight: '4.0 – 5.0 điểm (Chắc chắn ra thi)',
      difficulty: 'Trung bình',
      styleTag: 'BHT CNPM',
      summary:
        'Hai dạng tự luận chiếm nửa số điểm đề cuối kỳ IT001. Chỉ cần thuộc lòng template chuẩn (chỉ số đường chéo, `cin.ignore()`, tìm Max, Interchange Sort) là viết mượt trên giấy không sợ thiếu ý.',
      keyFormulasOrSyntax: [
        {
          label: 'Bản đồ chỉ số Ma trận vuông `a[n][n]`',
          code: '// Duong cheo chinh : i == j\n// Duong cheo phu   : i + j == n - 1\n// Tam giac tren    : j >= i  (hoac j > i neu khong tinh cheo chinh)\n// Tam giac duoi    : j <= i\n// Bien ma tran     : i == 0 || i == n-1 || j == 0 || j == n-1',
        },
        {
          label: 'Template Struct + Mảng Struct chuẩn UIT',
          code: 'struct SinhVien {\n    string mssv, hoTen;\n    double dtb;\n};\nvoid nhap1SV(SinhVien &sv) {\n    cin >> sv.mssv;\n    cin.ignore();          // Xoa \\n con sot trong bo dem!\n    getline(cin, sv.hoTen);\n    cin >> sv.dtb;\n}',
          note: 'Thiếu `cin.ignore()` trước `getline` khiến `hoTen` bị trôi thành chuỗi rỗng!',
        },
      ],
      methodSteps: [
        'Bước 1: Khai báo hằng `const int MAX = 100;` và định nghĩa `struct` đúng đầy đủ các trường đề yêu cầu.',
        'Bước 2: Viết hàm nhập/xuất cho 1 phần tử trước, sau đó viết hàm nhập/xuất danh sách gọi lại hàm 1 phần tử.',
        'Bước 3: Với bài tìm Max/Min có điều kiện (ví dụ: SV nữ có ĐTB cao nhất), dùng cờ `int idx = -1;` — KHÔNG gán bừa `max = a[0]` vì `a[0]` có thể không thỏa điều kiện!',
        'Bước 4: Sắp xếp mảng `struct` dùng 2 vòng `for` (Interchange Sort) kết hợp `swap(ds[i], ds[j])`.',
      ],
      workedExample: {
        problemTitle: 'Câu tự luận kinh điển: Quản lý danh sách Sinh viên',
        problemStatement:
          'Định nghĩa `struct SinhVien` gồm `mssv` (string), `hoTen` (string), `dtb` (double). Viết hàm: (a) Nhập danh sách `n` sinh viên; (b) Tìm sinh viên có `dtb` cao nhất; (c) Sắp xếp danh sách giảm dần theo `dtb`.',
        steps: [
          {
            title: 'Khai báo Struct & Hàm nhập an toàn',
            content: 'Dùng `cin.ignore()` ngay sau khi nhập `n` hoặc `mssv` để xóa ký tự Enter trước khi gọi `getline`.',
            code: `struct SinhVien {
    string mssv;
    string hoTen;
    double dtb;
};

void nhapDS(SinhVien ds[], int &n) {
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> ds[i].mssv;
        cin.ignore();
        getline(cin, ds[i].hoTen);
        cin >> ds[i].dtb;
    }
}`,
          },
          {
            title: 'Tìm sinh viên có ĐTB cao nhất & Sắp xếp giảm dần',
            content: 'Trả về chỉ số `idxMax` (hoặc đối tượng `SinhVien`) và sắp xếp bằng Interchange Sort cực ngắn gọn, dễ nhớ khi viết tay.',
            code: `int timMaxDTB(SinhVien ds[], int n) {
    int idx = 0;
    for (int i = 1; i < n; i++) {
        if (ds[i].dtb > ds[idx].dtb) idx = i;
    }
    return idx;
}

void sapXepGiam(SinhVien ds[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = i + 1; j < n; j++) {
            if (ds[i].dtb < ds[j].dtb) {
                SinhVien tmp = ds[i];
                ds[i] = ds[j];
                ds[j] = tmp;
            }
        }
    }
}`,
          },
        ],
        finalAnswer: 'Đầy đủ 3 phần: khai báo struct, hàm nhập có `cin.ignore()`, hàm tìm Max và hàm sắp xếp giảm dần.',
      },
      commonTraps: [
        'Quên truyền tham chiếu `int &n` trong hàm `nhapDS(SinhVien ds[], int &n)` → ngoài `main()` biến `n` vẫn mang giá trị rác!',
        'Quên dấu chấm phẩy `;` sau dấu `}` kết thúc khai báo `struct`.',
        'Khi tìm Max có điều kiện (ví dụ: tìm số dương lớn nhất trong mảng) lại khởi tạo `max = a[0]` trong khi `a[0]` có thể là số âm.',
      ],
      channelInsight: {
        uitKnowledge: 'Ghi nhớ 3 thứ ăn điểm tự luận IT001: (1) Dấu `;` cuối `struct`, (2) Dấu `&` ở `int &n` trong hàm nhập, (3) `cin.ignore()` trước `getline`.',
        bhtCnpm: 'BHT CNPM luôn khuyên đặt biến `tmp` để hoán vị rõ ràng trên giấy thay vì chỉ gọi `swap` nếu quên `#include <algorithm>` — cực kỳ an toàn!',
      },
    },
  ],
  mockExam: {
    title: 'Đề Thi Thử Cuối Kỳ IT001 — Chuẩn Ma Trận UIT (2022–2025)',
    subtitle: 'Tổng hợp cấu trúc sát đề chính thức của Khoa KHMT / CNPM — UIT',
    durationMinutes: 90,
    rules: 'Thời gian 90 phút · Không sử dụng tài liệu · Thang điểm 10.0',
    questions: [
      {
        number: 'Câu 1',
        points: '2.0 điểm',
        topic: 'Trace Code — Ngắn mạch & Switch Fall-through',
        prompt: 'Cho biết kết quả in ra màn hình của 2 đoạn code sau (giải thích ngắn gọn từng bước):',
        code: `// (a) 1.0 diem
int x = 2, y = 0, z = 5;
if (y && ++x) z += x;
else if (z == 5 || y++) z -= x;
cout << x << " " << y << " " << z << endl;

// (b) 1.0 diem
int k = 11 % 4;
int s = 1;
switch (k) {
    case 1: s += 2;
    case 2: s *= 3;
    case 3: s += 4;
    default: s *= 2;
}
cout << s;`,
        hint: 'Chú ý cả `&&` (vế trái = 0 dừng luôn) lẫn `||` (vế trái = true dừng luôn), và `switch` không có `break`!',
        solutionSteps: [
          {
            title: 'Giải câu (a)',
            content:
              '1. `if (y && ++x)`: `y = 0` (`false`) → ngắn mạch, `++x` KHÔNG chạy → `x` vẫn `= 2`.\n2. Vào `else if (z == 5 || y++)`: `z == 5` là `true` → ngắn mạch, `y++` KHÔNG chạy → `y` vẫn `= 0`.\n3. Thực thi `z -= x` → `z = 5 - 2 = 3`.',
          },
          {
            title: 'Giải câu (b)',
            content:
              '1. `k = 11 % 4 = 3` → nhảy vào `case 3`.\n2. `case 3`: `s = 1 + 4 = 5`. Không có `break` → trôi xuống `default`.\n3. `default`: `s = 5 * 2 = 10`.',
          },
        ],
        finalAnswer: '(a) 2 0 3   |   (b) 10',
      },
      {
        number: 'Câu 2',
        points: '2.0 điểm',
        topic: 'Hàm Đệ quy & Con trỏ',
        prompt: 'Cho đoạn chương trình C++ sau. Hãy xác định kết quả in ra màn hình:',
        code: `int f(int n) {
    if (n <= 1) return 1;
    if (n % 2 == 0) return f(n / 2) + 2;
    return f(n - 1) + 1;
}
int main() {
    int a[] = {3, 6, 9, 12};
    int *p = a;
    *(p + 1) += *p;
    cout << f(5) << " " << a[1] << " " << *(p + 2);
}`,
        hint: 'Lần lượt tính `f(5) -> f(4) -> f(2) -> f(1)`. Với con trỏ, `p` trỏ `a[0] = 3` nên `*(p + 1)` chính là `a[1]`.',
        solutionSteps: [
          {
            title: 'Tính đệ quy `f(5)`',
            content: '`f(5) = f(4) + 1` → `f(4) = f(2) + 2` → `f(2) = f(1) + 2` → `f(1) = 1`. Rút ngược: `f(2) = 3`, `f(4) = 5`, `f(5) = 6`.',
          },
          {
            title: 'Trace con trỏ mảng',
            content: '`p = a` nên `*p = a[0] = 3` và `*(p + 1) = a[1] = 6`. Lệnh `*(p + 1) += *p` làm `a[1] = 6 + 3 = 9`. Còn `*(p + 2)` là `a[2] = 9`.',
          },
        ],
        finalAnswer: '6 9 9',
      },
      {
        number: 'Câu 3',
        points: '2.5 điểm',
        topic: 'Ma trận vuông 2 chiều',
        prompt:
          'Cho ma trận vuông `a` kích thước `n x n` (`n <= 100`) gồm các số nguyên. Viết hàm C++:\n(a) Kiểm tra ma trận `a` có đối xứng qua đường chéo chính hay không (`a[i][j] == a[j][i]`).\n(b) Tính tổng các số nguyên tố nằm trên tam giác trên (bao gồm đường chéo chính).',
        hint: 'Viết hàm phụ `bool laSNT(int x)` trước! Để kiểm tra đối xứng, chỉ cần duyệt `i` từ `0..n-1` và `j` từ `i+1..n-1`.',
        solutionSteps: [
          {
            title: 'Hàm kiểm tra số nguyên tố & đối xứng',
            content: 'Tách rõ hàm phụ `laSNT` giúp bài code sạch và ăn điểm cấu trúc tối đa.',
            code: `const int MAX = 100;

bool laSNT(int x) {
    if (x < 2) return false;
    for (int i = 2; i * i <= x; i++)
        if (x % i == 0) return false;
    return true;
}

bool laDoiXung(int a[][MAX], int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i][j] != a[j][i]) return false;
    return true;
}`,
          },
          {
            title: 'Hàm tính tổng SNT trên tam giác trên (gồm chéo chính)',
            content: 'Tam giác trên gồm đường chéo chính ứng với điều kiện `j >= i` (tức `for (int j = i; j < n; j++)`).',
            code: `int tongSNTTamGiacTren(int a[][MAX], int n) {
    int tong = 0;
    for (int i = 0; i < n; i++)
        for (int j = i; j < n; j++)
            if (laSNT(a[i][j])) tong += a[i][j];
    return tong;
}`,
          },
        ],
        finalAnswer: '3 hàm chuẩn: `laSNT`, `laDoiXung` (duyệt `j > i`) và `tongSNTTamGiacTren` (duyệt `j >= i`).',
      },
      {
        number: 'Câu 4',
        points: '3.5 điểm',
        topic: 'Struct & Mảng động (Cấu trúc tổng hợp)',
        prompt:
          'Xây dựng chương trình quản lý danh sách `n` mặt hàng bằng `struct MatHang` (gồm: mã hàng `string ma`, tên hàng `string ten`, đơn giá `long long gia`, số lượng `int sl`).\n(a) Khai báo `struct` và viết hàm nhập danh sách dùng mảng cấp phát động.\n(b) Viết hàm tính tổng thành tiền (`gia * sl`) của tất cả mặt hàng có số lượng lớn hơn 10.\n(c) Tìm mặt hàng có đơn giá cao nhất và giải phóng bộ nhớ hợp lệ trong `main()`.',
        hint: 'Dùng `MatHang *ds = new MatHang[n];`, nhớ `cin.ignore()` trước `getline`, và cuối `main()` gọi `delete[] ds;`.',
        solutionSteps: [
          {
            title: 'Khai báo Struct & Nhập danh sách',
            content: 'Nhập `n`, cấp phát động mảng `MatHang`, dùng `cin.ignore()` tránh trôi lệnh khi nhập `ten`.',
            code: `#include <iostream>
#include <string>
using namespace std;

struct MatHang {
    string ma, ten;
    long long gia;
    int sl;
};

void nhapDS(MatHang *ds, int n) {
    for (int i = 0; i < n; i++) {
        cin >> ds[i].ma;
        cin.ignore();
        getline(cin, ds[i].ten);
        cin >> ds[i].gia >> ds[i].sl;
    }
}`,
          },
          {
            title: 'Tính tổng tiền, Tìm đơn giá cao nhất & `main()`',
            content: 'Kiểm tra `ds[i].sl > 10` khi cộng tổng; dùng `long long` tránh tràn số; giải phóng `delete[] ds`.',
            code: `long long tongTienLonHon10(MatHang *ds, int n) {
    long long tong = 0;
    for (int i = 0; i < n; i++)
        if (ds[i].sl > 10)
            tong += ds[i].gia * ds[i].sl;
    return tong;
}

MatHang timGiaMax(MatHang *ds, int n) {
    MatHang best = ds[0];
    for (int i = 1; i < n; i++)
        if (ds[i].gia > best.gia) best = ds[i];
    return best;
}

int main() {
    int n;
    cin >> n;
    MatHang *ds = new MatHang[n];
    nhapDS(ds, n);
    cout << tongTienLonHon10(ds, n) << endl;
    MatHang m = timGiaMax(ds, n);
    cout << m.ten << " - " << m.gia << endl;
    delete[] ds;
    return 0;
}`,
          },
        ],
        finalAnswer: 'Đầy đủ `struct MatHang`, cấp phát động `new[]`, xử lý `long long`, tìm max và `delete[] ds`.',
      },
    ],
  },
  quizzes: [
    {
      id: 'it001-q1',
      topic: 'Ngắn mạch logic',
      trapLabel: 'Bẫy Short-circuit #1',
      question: 'Kết quả in ra màn hình của đoạn code sau là gì?',
      code: `int a = 3, b = 0;
if (b != 0 && ++a > 3)
    cout << "A";
cout << a;`,
      options: ['A4', '4', '3', 'A3'],
      correctIndex: 2,
      explanation: 'Vì `b != 0` sai (`false`), phép `&&` ngắn mạch ngay lập tức nên `++a` KHÔNG được thực thi. Do đó không in `"A"` và `a` vẫn bằng `3`.',
    },
    {
      id: 'it001-q2',
      topic: 'Switch-case',
      trapLabel: 'Bẫy Fall-through',
      question: 'Giá trị cuối cùng của `x` là bao nhiêu?',
      code: `int x = 2;
switch (x) {
    case 1: x += 10;
    case 2: x += 3;
    case 3: x *= 2;
    default: x -= 1;
}`,
      options: ['5', '9', '10', '19'],
      correctIndex: 1,
      explanation: 'Nhảy vào `case 2`: `x = 2 + 3 = 5`. Không có `break` nên chạy tiếp `case 3`: `x = 5 * 2 = 10`, rồi `default`: `x = 10 - 1 = 9`.',
    },
    {
      id: 'it001-q3',
      topic: 'Con trỏ',
      trapLabel: 'Bẫy `*p++` vs `(*p)++`',
      question: 'Đoạn code sau in ra gì?',
      code: `int a[3] = {10, 20, 30};
int *p = a;
int x = *p++;
cout << x << " " << *p;`,
      options: ['11 11', '10 20', '20 20', '10 11'],
      correctIndex: 1,
      explanation: '`*p++` tương đương `*(p++)`: lấy giá trị tại `p` hiện tại (`a[0] = 10`) gán cho `x`, sau đó tăng con trỏ `p` trỏ sang `a[1] = 20`. Vậy in `10 20`.',
    },
    {
      id: 'it001-q4',
      topic: 'Biến static & Tham chiếu',
      trapLabel: 'Bẫy Static trong Hàm',
      question: 'Chương trình sau in ra dãy số nào?',
      code: `int g(int &x) {
    static int s = 1;
    s += x;
    x++;
    return s;
}
int main() {
    int a = 2;
    cout << g(a) << " " << g(a);
}`,
      options: ['3 6', '3 5', '3 4', '4 7'],
      correctIndex: 0,
      explanation: 'Lần 1: `a = 2`, `s = 1 + 2 = 3`, `a` tăng lên `3`, trả về `3`. Lần 2: `s` vẫn là `3` (do `static`), `s = 3 + 3 = 6`, `a` tăng lên `4`, trả về `6`.',
    },
    {
      id: 'it001-q5',
      topic: 'Đệ quy',
      trapLabel: 'Vị trí lệnh in trong Đệ quy',
      question: 'Lời gọi `in(3)` sẽ in ra màn hình chuỗi nào?',
      code: `void in(int n) {
    if (n == 0) return;
    in(n - 1);
    cout << n;
}`,
      options: ['321', '123', '0123', '3210'],
      correctIndex: 1,
      explanation: 'Lệnh `cout << n` nằm SAU lời gọi đệ quy `in(n - 1)`, nên chương trình đi sâu xuống `in(0)` trước rồi mới in ngược từ đáy stack lên: `1`, `2`, `3` → `123`.',
    },
  ],
  cheatSheetBlocks: [
    {
      title: 'Quy tắc vàng Trace Code C++',
      items: [
        { label: 'Ngắn mạch', code: 'false && (KHONG CHAY)  |  true || (KHONG CHAY)' },
        { label: 'Chia nguyên', code: '7 / 2 == 3  |  7.0 / 2 == 3.5  |  7 % 2 == 1' },
        { label: 'Con trỏ mảng', code: 'a[i] == *(a + i)  |  *p++ (doi tro) != (*p)++ (tang gia tri)' },
      ],
    },
    {
      title: 'Ma trận vuông & Struct nhanh',
      items: [
        { label: 'Chỉ số ma trận n×n', code: 'Chính: i==j | Phụ: i+j==n-1 | Trên: j>=i | Dưới: j<=i' },
        { label: 'Chống trôi chuỗi', code: 'cin >> n; cin.ignore(); getline(cin, s);' },
        { label: 'Cấp phát động', code: 'int *a = new int[n]; ... delete[] a;' },
      ],
    },
  ],
  resources: [
    {
      title: 'Ban học tập Công nghệ Phần mềm - UIT (YouTube)',
      channel: 'BHT CNPM - UIT',
      url: 'https://www.youtube.com/@bhtcnpm/search?query=IT001',
      description: 'Video Training Ôn thi Cuối kỳ Nhập môn Lập trình (IT001) giải đề các năm trước cực chi tiết.',
    },
    {
      title: 'UIT Knowledge — Ôn tập C++ & Cơ sở ngành',
      channel: 'UIT Knowledge',
      url: 'https://www.youtube.com/results?search_query=UIT+Knowledge+nhap+mon+lap+trinh+C%2B%2B',
      description: 'Phong cách tóm tắt nhanh trọng tâm, chỉ thẳng bẫy đề thi giúp lấy gốc và qua môn cấp tốc.',
    },
    {
      title: 'Kho tài liệu & Đề thi BHT CNPM (bhtcnpm.com)',
      channel: 'Kho Đề UIT',
      url: 'https://www.bhtcnpm.com/',
      description: 'Tổng hợp slide bài giảng, code mẫu và ngân hàng đề thi các môn IT001, IT002, MA005, MA006.',
    },
  ],
};
