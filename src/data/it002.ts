import { SubjectData } from '@/types/course';

export const it002Data: SubjectData = {
  id: 'it002',
  code: 'IT002',
  name: 'Lập trình Hướng đối tượng (OOP)',
  shortName: 'OOP (IT002)',
  tagline: 'Đọc ngược hàm main() viết Class · Làm chủ Nạp chồng toán tử, Kế thừa & Đa hình chuẩn UIT',
  accent: {
    primary: '#7c3aed',
    badgeBg: 'bg-violet-100 dark:bg-violet-950/60',
    badgeText: 'text-violet-700 dark:text-violet-300',
    border: 'border-violet-200 dark:border-violet-800/60',
    gradient: 'from-violet-600 to-purple-600',
  },
  examMeta: {
    duration: '90 phút',
    openBook: false,
    openBookNote: 'KHÔNG sử dụng tài liệu — Viết code C++ OOP trên giấy',
    format: '3 Câu Lớn cố định: Câu 1 Lý thuyết · Câu 2 Class + Toán tử · Câu 3 Kế thừa & Đa hình',
    finalWeight: '50% tổng điểm môn (Giữa kỳ / Thực hành + Cuối kỳ)',
    focusScope: '4 tính chất OOP, Constructor/Destructor, Operator Overloading, Rule of Three, Kế thừa, Virtual & Abstract Class',
  },
  overallRuleSummary:
    'IT002 là môn có QUY LUẬT RA ĐỀ ỔN ĐỊNH NHẤT TẠI UIT! Suốt 2021–2025, đề cuối kỳ gần như bất biến với khung 3 câu: Câu 1 (1.5–2đ) Lý thuyết/Trace `virtual` & thứ tự Constructor/Destructor; Câu 2 (3–4đ) Cho sẵn hàm `main()` bắt viết Class + Nạp chồng toán tử (hay có con trỏ động phải nhớ Rule of Three); Câu 3 (3.5–4.5đ) Bài toán thực tế (Công ty, Nông trại, Hoàng tử, Hóa đơn, Cửa hàng...) bắt thiết kế cây Kế thừa + Đa hình dùng mảng con trỏ lớp Cha.',
  oneNightStrategy: {
    targetPass: 'Học thuộc khung chuẩn Câu 2 (`friend istream& >>`, `friend ostream& <<`, Constructor, Destructor) + khung xương Đa hình Câu 3 (`virtual Nhap/Xuat`, hàm thuần ảo `= 0`, mảng `Base* ds[100]`) → dễ dàng >= 7.0 điểm.',
    targetHigh: 'Nắm chắc Copy Constructor & `operator=` (deep copy tránh lỗi con trỏ), phân biệt tiền tố/hậu tố `operator++`, viết chuẩn `virtual ~Base()` và phân tích đủ ý Câu 1 → 9.0–10 điểm.',
    goldenRules: [
      'Câu 2 — Quy tắc UIT Knowledge: Đọc từng dòng trong hàm `main()` đề cho! Mỗi dòng `main()` tương ứng ĐÚNG 1 hàm/toán tử bạn phải viết (ví dụ thấy `cout << a + b;` → chắc chắn cần `operator+` và `friend operator<<`).',
      'Thấy class có thuộc tính con trỏ (`int *data;`) → BẮT BUỘC cài đủ Bộ Ba Quyền Lực (Rule of Three): Destructor, Copy Constructor và `operator=`.',
      'Câu 3 — Khung BHT CNPM: Lớp Cha luôn để thuộc tính chung là `protected`, có `virtual void Nhap()`, `virtual void Xuat()`, `virtual double TinhLuong() = 0` và `virtual ~Base() {}`.',
      'Thứ tự Constructor / Destructor khi kế thừa: Sinh Cha trước Con sau — Hủy Con trước Cha sau!',
    ],
  },
  examPatterns: [
    {
      id: 'it002-p1',
      slot: 'Câu 1 · Lý thuyết & Trace',
      title: '4 Tính chất OOP, Overload vs Override & Thứ tự tạo/hủy',
      points: '1.5 – 2.5 điểm',
      frequency: 100,
      priority: 'must-have',
      description:
        'Kiểm tra bản chất OOP qua câu hỏi ngắn hoặc đoạn code bẫy có/không có `virtual`, thứ tự gọi Constructor/Destructor trong cây kế thừa.',
      subtypes: [
        'Phân biệt Overloading (Nạp chồng - cùng class, khác tham số) vs Overriding (Ghi đè - kế thừa, `virtual`)',
        'Trace output của `Base *p = new Derived(); p->show(); delete p;` khi thiếu/có `virtual`',
        'Thứ tự gọi Constructor (Cha → Con) và Destructor (Con → Cha)',
        'Phân biệt lớp trừu tượng (Abstract class có `= 0`) và mức truy cập `private / protected / public`',
      ],
      yearlyTrend: '100% các đề HK2 2021–2025 đều mở đầu bằng 1 câu Lý thuyết/Trace khoảng 1.5–2.0 điểm.',
      uitKnowledgeTip:
        'Nhớ câu vần của UIT Knowledge: "Không `virtual` nhìn kiểu CON TRỎ (Cha); Có `virtual` nhìn ĐỐI TƯỢNG thật (Con)!"',
      bhtTip:
        'Khi so sánh Overload vs Override trên giấy, kẻ bảng 2 cột (Vị trí, Tham số, Thời điểm liên kết: Compile-time vs Run-time) để lấy trọn điểm tối đa.',
    },
    {
      id: 'it002-p2',
      slot: 'Câu 2 · Thiết kế 1 Class từ `main()`',
      title: 'Nạp chồng toán tử (Operator Overloading) & Cấp phát động',
      points: '3.0 – 4.0 điểm',
      frequency: 100,
      priority: 'high-trap',
      description:
        'Đề cho sẵn 1 hàm `main()` hoàn chỉnh (ví dụ với `IntArr`, `CDate`, `CTime`, `DaThuc`, `PhanSo`, `SoPhuc`, `Money`). Sinh viên phải viết trọn vẹn khai báo & định nghĩa Class sao cho `main()` chạy đúng.',
      subtypes: [
        'Toán tử nhập/xuất: `friend istream& operator>>(istream &in, ClassName &x)` & `friend ostream& operator<<(ostream &out, const ClassName &x)`',
        'Toán tử số học (`+`, `-`, `*`) và so sánh (`==`, `<`, `>`) — đặc biệt khi toán hạng trái là hằng số (`5 + a`) phải dùng `friend`!',
        'Toán tử `++a` (trả về `ClassName&`) vs `a++` (có tham số giả `int`, trả về bản sao cũ)',
        'Class chứa con trỏ động (`IntArr`, `CString`, `DaThuc`) cần Deep Copy trong Copy Constructor & `operator=`',
      ],
      yearlyTrend: 'HK2 2022 (`IntArr`), HK2 2023 (`ThoiGian`/`CDate`), HK2 2024 (`DaThuc`/`Money`) — 100% theo format "Cho `main()`, viết Class".',
      uitKnowledgeTip:
        'Gặp `cout << a << b;` hay `a = b + c;` nhớ: `operator<<` phải trả về `ostream&` và `operator>>` phải truyền tham chiếu `ClassName &x` (KHÔNG `const`)!',
      bhtTip:
        'BHT CNPM luôn kiểm tra 4 điều trong `operator=`: (1) `if (this == &other) return *this;` (2) `delete[]` vùng nhớ cũ (3) `new[]` và copy dữ liệu mới (4) `return *this;`.',
    },
    {
      id: 'it002-p3',
      slot: 'Câu 3 · Hệ thống Kế thừa & Đa hình',
      title: 'Mô hình hóa bài toán thực tế bằng Abstract Class & Con trỏ Cha',
      points: '3.5 – 4.5 điểm',
      frequency: 100,
      priority: 'differentiator',
      description:
        'Câu chiếm điểm lớn nhất! Cho mô tả nghiệp vụ gồm 1 đối tượng tổng quát và 2–4 loại đối tượng con khác nhau về cách tính tiền/lương/điểm/thông số. Yêu cầu thiết kế lớp và viết các hàm thống kê trên danh sách hỗn hợp.',
      subtypes: [
        'Quản lý Công ty: `NhanVien` → `NVVanPhong`, `NVSanXuat` (tính lương, tổng lương, NV lương cao nhất)',
        'Quản lý Cửa hàng / Hóa đơn / Ấn phẩm / Nhạc cụ / Gói cước mạng',
        'Bài toán game / mô phỏng: `HoangTu` qua 3 loại `Cong` (Giao thương, Học thuật, Sức mạnh); `NongTrai` (Bò, Cừu, Dê)',
        'Lớp Quản lý (`QuanLy`) giữ `vector<Base*>` hoặc `Base** ds` để gọi đa hình `ds[i]->Nhap()`, `ds[i]->TinhTien()`',
      ],
      yearlyTrend: 'Xuất hiện 100% các năm, thường kèm yêu cầu vẽ sơ đồ lớp (UML đơn giản) lấy 0.5–1.0 điểm dễ ăn.',
      uitKnowledgeTip:
        'Đừng bao giờ tạo 3 mảng riêng cho 3 lớp con! Bắt buộc dùng 1 mảng con trỏ lớp Cha (`Base* ds[100]` hoặc `vector<Base*>`) mới được chấm điểm Đa hình!',
      bhtTip:
        'Chia 3 phần rõ ràng trên bài làm: (1) Sơ đồ cây kế thừa, (2) Lớp Cha trừu tượng + các Lớp Con (nhớ gọi `Base::Nhap()` trong `Derived::Nhap()` để tái sử dụng), (3) Lớp Quản lý + `main()`.',
    },
  ],
  pastExamHistory: [
    {
      year: '2021–2022',
      semester: 'HK2',
      highlights: [
        'Câu 1: Phân biệt đa hình tĩnh & đa hình động, giải thích vai trò hàm ảo',
        'Câu 2: Xây dựng lớp `IntArr` (mảng động) có `concat`, `push`, `>>`, `<<`, Rule of Three',
        'Câu 3: Quản lý danh sách ca sĩ (Chưa nổi tiếng / Nổi tiếng) & tính lương',
      ],
      keyTakeaway: 'Đề `IntArr` trở thành đề kinh điển được BHT CNPM & UIT Knowledge chữa đi chữa lại mỗi mùa thi.',
    },
    {
      year: '2022–2023',
      semester: 'HK2',
      highlights: [
        'Câu 1: Trace code kế thừa có/không có `virtual` và thứ tự Destructor',
        'Câu 2: Lớp `CDate` / `CTime` nạp chồng `>>`, `<<`, `++`, `--`, `+` (cộng ngày/giây)',
        'Câu 3: Quản lý hệ thống phân tích tâm lý OCEAN (5 yếu tố tính cách)',
      ],
      keyTakeaway: 'Toán tử `++` tiền tố vs hậu tố xuất hiện rất đều ở Câu 2.',
    },
    {
      year: '2023–2024',
      semester: 'HK2',
      highlights: [
        'Câu 1: Trình bày đóng gói, kế thừa, đa hình và `virtual destructor`',
        'Câu 2: Lớp `DaThuc` hoặc `PhanSo` nạp chồng `+`, `==`, `>>`, `<<`',
        'Câu 3: Quản lý khách hàng phòng Gym / Gói dịch vụ (Basic, Premium, Non-member)',
      ],
      keyTakeaway: 'Câu 3 đổi bối cảnh thực tế nhưng khung xương code vẫn y hệt 100%: Cha trừu tượng + 3 Con + Mảng con trỏ Cha.',
    },
    {
      year: '2024–2025',
      semester: 'HK2',
      highlights: [
        'Câu 1: Trace code đa kế thừa / virtual function & câu hỏi lý thuyết đóng gói',
        'Câu 2: Lớp `Money` / `Vector` có chuyển kiểu và nạp chồng toán tử bạn (`friend`)',
        'Câu 3: Quản lý danh sách sản phẩm / ấn phẩm (Sách, Đĩa CD, Tranh ảnh) tính tổng doanh thu & tìm khách hàng mua nhiều nhất',
      ],
      keyTakeaway: 'Cần nắm chắc kỹ năng thiết kế quan hệ `HAS-A` (Hóa đơn chứa danh sách Sản phẩm) kết hợp `IS-A` (Kế thừa).',
    },
  ],
  lessons: [
    {
      id: 'it002-l1',
      chapter: 'Chuyên đề 1 · Chắc ăn Câu 1 (2.0đ)',
      title: 'Bản chất Virtual, Thứ tự Constructor/Destructor & Virtual Destructor',
      examWeight: '1.5 – 2.5 điểm (100% ra thi)',
      difficulty: 'Cơ bản',
      styleTag: 'UIT Knowledge',
      summary:
        'Hiểu rành mạch cơ chế liên kết sớm (Early Binding) vs liên kết muộn (Late Binding) để không bao giờ sai câu trace code Câu 1.',
      keyFormulasOrSyntax: [
        {
          label: 'Quy tắc vàng: Có `virtual` vs Không `virtual`',
          code: 'class Cha {\npublic:\n    void f1() { cout << "Cha1 "; }           // Early binding\n    virtual void f2() { cout << "Cha2 "; }   // Late binding\n    virtual ~Cha() { cout << "~Cha "; }      // Virtual destructor!\n};\nclass Con : public Cha {\npublic:\n    void f1() { cout << "Con1 "; }\n    void f2() override { cout << "Con2 "; }\n    ~Con() { cout << "~Con "; }\n};',
        },
        {
          label: 'Thứ tự tạo và hủy đối tượng kế thừa',
          code: '// Khi khoi tao `Con x;`:   Cha()  -->  Con()\n// Khi huy `Con x;`:        ~Con() -->  ~Cha()',
          note: 'Nếu dùng `Cha *p = new Con(); delete p;` mà `~Cha()` KHÔNG có `virtual` → chỉ gọi `~Cha()`, bỏ qua `~Con()` gây rò rỉ bộ nhớ (Memory Leak)!',
        },
      ],
      methodSteps: [
        'Bước 1: Khi thấy `Cha *p = new Con();`, tách làm 2 thông tin: Kiểu con trỏ là `Cha*`, Đối tượng thực tế là `Con`.',
        'Bước 2: Khi gọi `p->ham()`: kiểm tra ở lớp `Cha` hàm đó có từ khóa `virtual` không.',
        'Bước 3: Không có `virtual` → chạy hàm của `Cha`. Có `virtual` → chạy hàm override ở `Con`.',
        'Bước 4: Khi `delete p`: nếu `~Cha()` có `virtual` → gọi `~Con()` rồi `~Cha()`; nếu không → chỉ gọi `~Cha()`.',
      ],
      workedExample: {
        problemTitle: 'Câu 1 kinh điển — Trace Code Virtual & Destructor',
        problemStatement: 'Cho biết kết quả in ra màn hình của đoạn chương trình sau:',
        problemCode: `class A {
public:
    A() { cout << "A "; }
    void show() { cout << "ShowA "; }
    virtual void print() { cout << "PrintA "; }
    virtual ~A() { cout << "~A "; }
};
class B : public A {
public:
    B() { cout << "B "; }
    void show() { cout << "ShowB "; }
    void print() override { cout << "PrintB "; }
    ~B() { cout << "~B "; }
};
int main() {
    A *p = new B();
    p->show();
    p->print();
    delete p;
}`,
        steps: [
          { title: 'Khởi tạo `A *p = new B();`', content: 'Khởi tạo đối tượng `B` nên gọi Constructor Cha `A()` trước, rồi `B()` sau → in `A B `.' },
          { title: 'Gọi `p->show();`', content: '`show()` trong lớp `A` KHÔNG có `virtual` → liên kết sớm theo kiểu con trỏ `A*` → in `ShowA `.' },
          { title: 'Gọi `p->print();`', content: '`print()` trong lớp `A` CÓ `virtual` → liên kết muộn theo đối tượng thực `B` → in `PrintB `.' },
          { title: 'Gọi `delete p;`', content: 'Vì `~A()` là `virtual destructor` → gọi `~B()` trước rồi mới gọi `~A()` → in `~B ~A `.' },
        ],
        finalAnswer: 'A B ShowA PrintB ~B ~A',
      },
      commonTraps: [
        'Nhầm `p->show()` gọi hàm của `B` dù không có `virtual`.',
        'Quên viết `virtual ~Base() {}` ở lớp cha trong Câu 3 → mất 0.25–0.5đ điểm thiết kế.',
        'Nhầm lớp trừu tượng (Abstract class) có thể khởi tạo trực tiếp `Base b;` — SAI! Chỉ tạo được con trỏ/tham chiếu `Base *p;`.',
      ],
      channelInsight: {
        uitKnowledge: 'Đi thi cứ nhớ 2 câu: "Tạo Cha trước Con sau, Hủy Con trước Cha sau" và "Có `virtual` theo Con, không `virtual` theo Cha".',
        bhtCnpm: 'Nên ghi thêm từ khóa `override` ở lớp con để thầy cô thấy rõ bạn hiểu bản chất ghi đè đa hình.',
      },
    },
    {
      id: 'it002-l2',
      chapter: 'Chuyên đề 2 · Ăn trọn Câu 2 (3.5đ)',
      title: 'Kỹ thuật Đọc ngược `main()` — Nạp chồng Toán tử & Rule of Three',
      examWeight: '3.0 – 4.0 điểm (100% ra thi)',
      difficulty: 'Trung bình',
      styleTag: 'Kết hợp cả 2 kênh',
      summary:
        'Bí kíp xử lý Câu 2 đề cuối kỳ OOP UIT: dịch từng dòng trong `main()` thành đúng chữ ký hàm + thuộc nằm lòng mẫu `operator>>`, `operator<<`, `operator++`, `operator=` (Deep Copy).',
      keyFormulasOrSyntax: [
        {
          label: 'Toán tử Nhập / Xuất (Luôn dùng `friend`)',
          code: 'friend istream& operator>>(istream &in, PhanSo &p) {\n    in >> p.tu >> p.mau;\n    return in;\n}\nfriend ostream& operator<<(ostream &out, const PhanSo &p) {\n    out << p.tu << "/" << p.mau;\n    return out;\n}',
          note: '`operator>>` KHÔNG có `const` (vì phải sửa `p`); `operator<<` nên có `const` để in được giá trị tạm như `cout << a + b;`!',
        },
        {
          label: 'Toán tử Tăng Tiền tố (`++a`) vs Hậu tố (`a++`)',
          code: '// Tien to (++a): tang xong tra ve tham chieu\nPhanSo& operator++() { tu += mau; return *this; }\n// Hau to (a++): luu ban cu, tang, tra ve ban cu (tham so gia int)\nPhanSo operator++(int) { PhanSo tmp = *this; tu += mau; return tmp; }',
        },
        {
          label: 'Rule of Three cho Class có Con trỏ động (`IntArr`)',
          code: '~IntArr() { delete[] values; }\nIntArr(const IntArr &other);             // Copy Constructor (Deep copy)\nIntArr& operator=(const IntArr &other);  // Copy Assignment (check self-assign!)',
        },
      ],
      methodSteps: [
        'Bước 1: Đọc từng dòng trong `main()` để liệt kê danh sách Constructor cần có (`IntArr a;` → mặc định; `IntArr b(5, 1);` → 2 tham số; `IntArr c = b;` → copy constructor).',
        'Bước 2: Kiểm tra xem có biểu thức kiểu `5 + a` không → nếu có, viết `friend operator+` (và thêm constructor chuyển kiểu 1 tham số `PhanSo(int t = 0, int m = 1)`).',
        'Bước 3: Nếu class có `int *data`, kiểm tra kỹ đã cấp phát mới (`new int[count]`) trong Copy Constructor và `operator=` chưa (tuyệt đối không viết `data = other.data;` vì đó là Shallow Copy!).',
        'Bước 4: Kiểm tra mọi hàm `operator<<` đều có `const` ở tham số để `cout << a + b` không bị lỗi biên dịch.',
      ],
      workedExample: {
        problemTitle: 'Đề kinh điển IT002 UIT: Xây dựng lớp `IntArr` từ hàm `main()`',
        problemStatement: 'Cho hàm `main()` sau, hãy xây dựng lớp `IntArr` quản lý mảng số nguyên cấp phát động:',
        problemCode: `int main() {
    IntArr a;                  // mang rong (count = 0, values = nullptr)
    IntArr b(3, 5);            // mang 3 phan tu deu bang 5
    IntArr c = b;              // Copy constructor
    cin >> a;                  // Nhap so phan tu va cac gia tri
    IntArr d = a.concat(b);    // Noi mang b vao sau mang a
    d.push(99);                // Them 99 vao cuoi mang d
    cout << d;                 // In cac phan tu cach nhau khoang trang
    return 0;
}`,
        steps: [
          {
            title: 'Khai báo thuộc tính, Constructors & Destructor',
            content: 'Luôn dùng `int count; int *values;` và khởi tạo `nullptr` khi mảng rỗng.',
            code: `class IntArr {
private:
    int count;
    int *values;
public:
    IntArr() : count(0), values(nullptr) {}
    IntArr(int n, int val = 0) : count(n) {
        values = (n > 0) ? new int[n] : nullptr;
        for (int i = 0; i < n; i++) values[i] = val;
    }
    IntArr(const IntArr &other) : count(other.count) {
        values = (count > 0) ? new int[count] : nullptr;
        for (int i = 0; i < count; i++) values[i] = other.values[i];
    }
    ~IntArr() { delete[] values; }`,
          },
          {
            title: 'Cài đặt `operator=`, `concat`, `push`, `>>`, `<<`',
            content: 'Lưu ý tự cấp phát mảng mới kích thước `count + 1` trong `push()`, copy qua, rồi `delete[]` mảng cũ.',
            code: `    IntArr& operator=(const IntArr &other) {
        if (this == &other) return *this;
        delete[] values;
        count = other.count;
        values = (count > 0) ? new int[count] : nullptr;
        for (int i = 0; i < count; i++) values[i] = other.values[i];
        return *this;
    }
    IntArr concat(const IntArr &b) const {
        IntArr res(count + b.count);
        for (int i = 0; i < count; i++) res.values[i] = values[i];
        for (int i = 0; i < b.count; i++) res.values[count + i] = b.values[i];
        return res;
    }
    void push(int val) {
        int *tmp = new int[count + 1];
        for (int i = 0; i < count; i++) tmp[i] = values[i];
        tmp[count++] = val;
        delete[] values;
        values = tmp;
    }
    friend istream& operator>>(istream &in, IntArr &a) {
        delete[] a.values;
        in >> a.count;
        a.values = new int[a.count];
        for (int i = 0; i < a.count; i++) in >> a.values[i];
        return in;
    }
    friend ostream& operator<<(ostream &out, const IntArr &a) {
        for (int i = 0; i < a.count; i++) out << a.values[i] << " ";
        return out;
    }
};`,
          },
        ],
        finalAnswer: 'Đầy đủ Rule of Three (Destructor, Copy Constructor, `operator=`), `concat`, `push`, `>>` và `<<`.',
      },
      commonTraps: [
        'Quên `const` ở `ostream& operator<<(ostream &out, const IntArr &a)` khiến `cout << a + b;` báo lỗi.',
        'Trong `operator>>`, không `delete[] a.values` trước khi `new` lại → bị rò rỉ bộ nhớ.',
        'Viết sai Shallow Copy `values = other.values;` → khi kết thúc hàm, 2 đối tượng cùng gọi `delete[]` một vùng nhớ gây crash (Double Free)!',
      ],
      channelInsight: {
        uitKnowledge: 'Mẹo ăn điểm tuyệt đối Câu 2: Cứ thấy đề có cấp phát động là viết ngay 3 hàm: `~Class()`, Copy Constructor, và `operator=`. Đề không gọi trực tiếp cũng được cộng điểm tư duy OOP!',
        bhtCnpm: 'Khi cài `operator>>` cho mảng động, luôn nhớ giải phóng bộ nhớ cũ của đối tượng trước khi `new` mảng mới.',
      },
    },
    {
      id: 'it002-l3',
      chapter: 'Chuyên đề 3 · Ăn trọn Câu 3 (4.0đ)',
      title: 'Khung Xương 4 Bước Thiết Kế Hệ Thống Kế thừa & Đa hình',
      examWeight: '3.5 – 4.5 điểm (100% ra thi)',
      difficulty: 'Vận dụng cao',
      styleTag: 'BHT CNPM',
      summary:
        'Dù đề có đổi bối cảnh sang Công ty, Nông trại, Phòng Gym hay Cửa hàng Nhạc cụ, cấu trúc code Câu 3 vẫn tuân theo đúng 1 bộ khung xương bất biến.',
      keyFormulasOrSyntax: [
        {
          label: 'Khung Lớp Cha Trừu Tượng (Abstract Base Class)',
          code: 'class NhanVien {\nprotected:\n    string hoTen, ngaySinh;\npublic:\n    virtual void Nhap() { cin.ignore(); getline(cin, hoTen); getline(cin, ngaySinh); }\n    virtual void Xuat() const { cout << hoTen << " - " << TinhLuong() << endl; }\n    virtual double TinhLuong() const = 0;   // Ham thuan ao!\n    virtual int getLoai() const = 0;        // De phan biet loai khi loc\n    virtual ~NhanVien() {}\n};',
        },
        {
          label: 'Khung Lớp Quản Lý Đa Hình (`vector<Base*>`)',
          code: 'class CongTy {\n    vector<NhanVien*> ds;\npublic:\n    ~CongTy() { for (auto p : ds) delete p; }\n    void Nhap(); // switch(loai) -> ds.push_back(new NVVanPhong())...\n    double TongLuong() const {\n        double sum = 0;\n        for (auto p : ds) sum += p->TinhLuong();\n        return sum;\n    }\n};',
        },
      ],
      methodSteps: [
        'Bước 1 (Gom chung): Đọc đề, gạch chân các thuộc tính chung đưa vào `protected` của Lớp Cha; các thuộc tính riêng đưa vào `private` của từng Lớp Con.',
        'Bước 2 (Xác định Đa hình): Phương thức nào mỗi lớp con tính theo công thức khác nhau (VD: `TinhLuong()`, `TinhTien()`, `QuaCong()`) → đặt là hàm thuần ảo `= 0` ở Lớp Cha.',
        'Bước 3 (Tái sử dụng): Trong `Derived::Nhap()`, luôn gọi `Base::Nhap();` trước rồi mới nhập phần riêng.',
        'Bước 4 (Quản lý & Dọn dẹp): Lớp Quản lý chứa `vector<Base*> ds;` (hoặc `Base* ds[100]; int n;`), nhớ viết Destructor duyệt `delete` từng phần tử!',
      ],
      workedExample: {
        problemTitle: 'Bài toán chuẩn IT002: Quản lý Nhân viên Công ty (VP & SX)',
        problemStatement:
          'Công ty có 2 loại nhân viên: Nhân viên Văn phòng (lương = `soNgayLam * 100000`) và Nhân viên Sản xuất (lương = `luongCoBan + soSanPham * 5000`). Mỗi nhân viên đều có `hoTen`. Thiết kế hệ thống lớp tính tổng lương công ty và tìm nhân viên có lương cao nhất.',
        steps: [
          {
            title: 'Lớp Cha `NhanVien` & 2 Lớp Con `NVVanPhong`, `NVSanXuat`',
            content: 'Khai báo `TinhLuong()` là hàm thuần ảo (`= 0`) và có `virtual ~NhanVien()`.',
            code: `class NhanVien {
protected:
    string hoTen;
public:
    virtual void Nhap() {
        cin.ignore();
        getline(cin, hoTen);
    }
    virtual void Xuat() const {
        cout << hoTen << " | Luong: " << TinhLuong() << endl;
    }
    virtual double TinhLuong() const = 0;
    virtual ~NhanVien() {}
};

class NVVanPhong : public NhanVien {
private:
    int soNgay;
public:
    void Nhap() override {
        NhanVien::Nhap();
        cin >> soNgay;
    }
    double TinhLuong() const override { return soNgay * 100000.0; }
};

class NVSanXuat : public NhanVien {
private:
    double luongCB;
    int soSP;
public:
    void Nhap() override {
        NhanVien::Nhap();
        cin >> luongCB >> soSP;
    }
    double TinhLuong() const override { return luongCB + soSP * 5000.0; }
};`,
          },
          {
            title: 'Lớp Quản lý `CongTy` xử lý Đa hình',
            content: 'Dùng `vector<NhanVien*> ds` để lưu hỗn hợp mọi loại nhân viên và giải phóng ở Destructor.',
            code: `class CongTy {
private:
    vector<NhanVien*> ds;
public:
    ~CongTy() {
        for (NhanVien *p : ds) delete p;
    }
    void NhapDS() {
        int n, loai;
        cin >> n;
        for (int i = 0; i < n; i++) {
            cin >> loai; // 1: VP, 2: SX
            NhanVien *p = (loai == 1) ? (NhanVien*)new NVVanPhong() : new NVSanXuat();
            p->Nhap();
            ds.push_back(p);
        }
    }
    double TongLuong() const {
        double s = 0;
        for (NhanVien *p : ds) s += p->TinhLuong();
        return s;
    }
    NhanVien* TimLuongMax() const {
        if (ds.empty()) return nullptr;
        NhanVien *best = ds[0];
        for (NhanVien *p : ds)
            if (p->TinhLuong() > best->TinhLuong()) best = p;
        return best;
    }
};`,
          },
        ],
        finalAnswer: 'Hệ thống 4 lớp hoàn chỉnh: `NhanVien` (Abstract), `NVVanPhong`, `NVSanXuat` và `CongTy` quản lý đa hình.',
      },
      commonTraps: [
        'Tạo 2 mảng tách biệt `NVVanPhong a[100]; NVSanXuat b[100];` → KHÔNG áp dụng đa hình, mất ngay 50% điểm Câu 3!',
        'Khai báo mảng đối tượng `NhanVien ds[100];` thay vì mảng CON TRỎ `NhanVien* ds[100];` → lỗi biên dịch (không khởi tạo được Abstract class & bị Object Slicing).',
        'Quên từ khóa `public` khi kế thừa (`class Con : NhanVien` mặc định là `private` inheritance!).',
      ],
      channelInsight: {
        uitKnowledge: 'Nhìn Câu 3 dài cả nửa trang giấy đừng hoảng! Toàn chữ kể chuyện thôi — cứ gom thuộc tính chung lên Cha, công thức tính tiền gắn `= 0`, rồi nhét tất cả vào `vector<Cha*>` là lụm trọn điểm!',
        bhtCnpm: 'BHT CNPM luôn khuyên vẽ sơ đồ lớp UML (hộp tên lớp, mũi tên tam giác rỗng chỉ từ Con lên Cha) trước khi viết code — vừa rõ tư duy vừa ăn điểm thiết kế.',
      },
    },
  ],
  mockExam: {
    title: 'Đề Thi Thử Cuối Kỳ IT002 — Chuẩn Form 3 Câu UIT',
    subtitle: 'Bám sát đề thi các học kỳ HK2 2022–2025 của UIT',
    durationMinutes: 90,
    rules: 'Thời gian 90 phút · Không sử dụng tài liệu · Thang điểm 10.0',
    questions: [
      {
        number: 'Câu 1',
        points: '2.0 điểm',
        topic: 'Lý thuyết & Trace Đa hình',
        prompt:
          '(a) (1.0đ) Phân biệt Nạp chồng (Overloading) và Ghi đè (Overriding) trong C++.\n(b) (1.0đ) Cho biết kết quả xuất ra màn hình của đoạn chương trình sau:',
        code: `class Base {
public:
    Base() { cout << "1"; }
    virtual void f() { cout << "2"; }
    void g() { cout << "3"; }
    ~Base() { cout << "4"; }
};
class Sub : public Base {
public:
    Sub() { cout << "5"; }
    void f() override { cout << "6"; }
    void g() { cout << "7"; }
    ~Sub() { cout << "8"; }
};
int main() {
    Base *p = new Sub();
    p->f();
    p->g();
    delete p;
}`,
        hint: 'Chú ý kỹ: `~Base()` trong đề này KHÔNG có từ khóa `virtual`!',
        solutionSteps: [
          {
            title: 'Phần (a) — So sánh Overload vs Override',
            content:
              '- **Overloading (Nạp chồng):** Cùng tên hàm trong CÙNG 1 lớp, khác danh sách tham số (số lượng/kiểu), liên kết tĩnh (Compile-time).\n- **Overriding (Ghi đè):** Cùng tên, cùng tham số ở lớp Cha và lớp Con kế thừa, dùng `virtual`, liên kết động (Run-time).',
          },
          {
            title: 'Phần (b) — Trace từng dòng',
            content:
              '1. `new Sub()` gọi `Base()` rồi `Sub()` → `15`.\n2. `p->f()` có `virtual` → gọi `Sub::f()` → `6`.\n3. `p->g()` KHÔNG `virtual` → gọi `Base::g()` → `3`.\n4. `delete p`: vì `~Base()` **KHÔNG có `virtual`** nên CHỈ gọi `~Base()`, bỏ qua `~Sub()` → `4`!',
          },
        ],
        finalAnswer: '(b) 15634 (bẫy kinh điển: thiếu virtual destructor nên không in số 8!)',
      },
      {
        number: 'Câu 2',
        points: '3.5 điểm',
        topic: 'Xây dựng Class & Nạp chồng toán tử từ `main()`',
        prompt: 'Xây dựng lớp `CTime` biểu diễn thời gian (giờ, phút, giây chuẩn hóa `0 <= h < 24, 0 <= m,s < 60`) để hàm `main()` sau chạy đúng:',
        code: `int main() {
    CTime t1(23, 59, 58), t2;
    cin >> t2;
    CTime t3 = t1 + 5;   // cong them 5 giay -> 00:00:03
    ++t1;                // tang 1 giay
    cout << t1 << " | " << t3;
    if (t1 == t2) cout << " Bang nhau";
    return 0;
}`,
        hint: 'Quy đổi về tổng số giây (`total = (h*3600 + m*60 + s) % 86400`) khi cộng hoặc `++` giúp code ngắn bằng 1/3 và không bao giờ sai logic qua ngày mới!',
        solutionSteps: [
          {
            title: 'Cấu trúc lớp `CTime` với mẹo quy đổi giây chuẩn BHT CNPM',
            content: 'Viết hàm chuẩn hóa `chuanHoa()` theo modulo `86400` giây/ngày.',
            code: `class CTime {
private:
    int h, m, s;
    void chuanHoa() {
        long long total = (h * 3600LL + m * 60LL + s) % 86400;
        if (total < 0) total += 86400;
        h = total / 3600;
        m = (total % 3600) / 60;
        s = total % 60;
    }
public:
    CTime(int hh = 0, int mm = 0, int ss = 0) : h(hh), m(mm), s(ss) { chuanHoa(); }
    CTime operator+(int sec) const { return CTime(h, m, s + sec); }
    CTime& operator++() { s++; chuanHoa(); return *this; }
    bool operator==(const CTime &o) const { return h == o.h && m == o.m && s == o.s; }
    friend istream& operator>>(istream &in, CTime &t) {
        in >> t.h >> t.m >> t.s;
        t.chuanHoa();
        return in;
    }
    friend ostream& operator<<(ostream &out, const CTime &t) {
        out << t.h << ":" << t.m << ":" << t.s;
        return out;
    }
};`,
          },
        ],
        finalAnswer: 'Đầy đủ Constructor mặc định/tham số, `chuanHoa()`, `operator+`, `operator++`, `operator==`, `>>`, `<<`.',
      },
      {
        number: 'Câu 3',
        points: '4.5 điểm',
        topic: 'Thiết kế Hệ thống Kế thừa & Đa hình (Phòng Gym)',
        prompt:
          'Một trung tâm thể hình quản lý danh sách hội viên gồm 2 gói:\n- **Gói Basic:** Phí cơ bản 500k/tháng + `soLop * 100k`.\n- **Gói Premium:** Phí cơ bản 1000k/tháng (miễn phí lớp học, có dịch vụ xông hơi miễn phí).\nMỗi hội viên có `hoTen`, `cmnd`, `soThang`. Hãy:\n(a) Thiết kế sơ đồ lớp và cài đặt các lớp áp dụng Kế thừa + Đa hình.\n(b) Viết hàm nhập danh sách `n` hội viên, tính tổng doanh thu trung tâm và tìm hội viên chi tiêu nhiều nhất.',
        hint: 'Lớp Cha `HoiVien` chứa `hoTen`, `cmnd`, `soThang` (`protected`) và `virtual long long TinhPhi() const = 0;`. Tổng chi tiêu = `soThang * TinhPhi()`.',
        solutionSteps: [
          {
            title: 'Lớp Cha `HoiVien` & 2 Lớp Con `Basic`, `Premium`',
            content: 'Áp dụng đúng khung 4 bước: `protected`, `virtual Nhap/Xuat`, hàm thuần ảo `TinhPhi() = 0`, `virtual ~HoiVien()`.',
            code: `class HoiVien {
protected:
    string hoTen, cmnd;
    int soThang;
public:
    virtual void Nhap() {
        cin.ignore();
        getline(cin, hoTen);
        getline(cin, cmnd);
        cin >> soThang;
    }
    virtual long long TinhPhiThang() const = 0;
    long long TongChiTieu() const { return soThang * TinhPhiThang(); }
    virtual void Xuat() const {
        cout << hoTen << " (" << cmnd << ") - Tong: " << TongChiTieu() << endl;
    }
    virtual ~HoiVien() {}
};

class GoiBasic : public HoiVien {
private:
    int soLop;
public:
    void Nhap() override { HoiVien::Nhap(); cin >> soLop; }
    long long TinhPhiThang() const override { return 500000 + soLop * 100000LL; }
};

class GoiPremium : public HoiVien {
public:
    long long TinhPhiThang() const override { return 1000000; }
};`,
          },
          {
            title: 'Lớp Quản lý `TrungTamGym`',
            content: 'Quản lý qua `vector<HoiVien*> ds`, có Destructor giải phóng sạch bộ nhớ.',
            code: `class TrungTamGym {
private:
    vector<HoiVien*> ds;
public:
    ~TrungTamGym() { for (auto p : ds) delete p; }
    void Nhap() {
        int n, loai; cin >> n;
        for (int i = 0; i < n; i++) {
            cin >> loai; // 1: Basic, 2: Premium
            HoiVien *p = (loai == 1) ? (HoiVien*)new GoiBasic() : new GoiPremium();
            p->Nhap();
            ds.push_back(p);
        }
    }
    long long TongDoanhThu() const {
        long long sum = 0;
        for (auto p : ds) sum += p->TongChiTieu();
        return sum;
    }
    HoiVien* TimChiTieuMax() const {
        if (ds.empty()) return nullptr;
        HoiVien *best = ds[0];
        for (auto p : ds)
            if (p->TongChiTieu() > best->TongChiTieu()) best = p;
        return best;
    }
};`,
          },
        ],
        finalAnswer: 'Đầy đủ sơ đồ kế thừa `HoiVien` ← (`GoiBasic`, `GoiPremium`) và lớp `TrungTamGym` dùng đa hình `vector<HoiVien*>`.',
      },
    ],
  },
  quizzes: [
    {
      id: 'it002-q1',
      topic: 'Virtual Destructor',
      trapLabel: 'Bẫy Memory Leak',
      question: 'Điều gì xảy ra khi thực thi `Base *p = new Derived(); delete p;` nếu `~Base()` KHÔNG có từ khóa `virtual`?',
      options: [
        'Gọi `~Derived()` rồi gọi `~Base()` bình thường',
        'Chỉ gọi `~Base()`, bỏ qua `~Derived()` → có nguy cơ rò rỉ bộ nhớ',
        'Lỗi biên dịch (Compile Error)',
        'Chỉ gọi `~Derived()`, bỏ qua `~Base()`',
      ],
      correctIndex: 1,
      explanation: 'Khi không có `virtual`, `delete p` liên kết tĩnh theo kiểu con trỏ `Base*` nên chỉ gọi `~Base()`, bỏ qua phần dọn dẹp của lớp con `Derived`.',
    },
    {
      id: 'it002-q2',
      topic: 'Operator Overloading',
      trapLabel: 'Toán tử `<<` và `>>`',
      question: 'Tại sao toán tử xuất `operator<<` thường phải khai báo là hàm bạn (`friend`) thay vì phương thức thành viên của lớp `PhanSo`?',
      options: [
        'Vì C++ cấm nạp chồng toán tử bằng phương thức thành viên',
        'Vì toán hạng bên trái là `ostream` (`cout`), không phải đối tượng `PhanSo`',
        'Vì hàm bạn chạy nhanh hơn phương thức thành viên',
        'Vì `operator<<` không được phép trả về tham chiếu',
      ],
      correctIndex: 1,
      explanation: 'Trong `cout << p`, toán hạng bên trái là `cout` (kiểu `ostream`). Ta không thể sửa thư viện chuẩn `ostream` để thêm phương thức vào đó, nên phải dùng hàm ngoài (`friend`).',
    },
    {
      id: 'it002-q3',
      topic: 'Abstract Class',
      trapLabel: 'Lớp trừu tượng',
      question: 'Cho `class Shape { public: virtual double area() = 0; };`. Câu lệnh nào sau đây HỢP LỆ trong C++?',
      options: [
        'Shape s;',
        'Shape arr[10];',
        'Shape *p = nullptr;',
        'Shape *p = new Shape();',
      ],
      correctIndex: 2,
      explanation: '`Shape` là Abstract Class (chứa hàm thuần ảo `= 0`) nên KHÔNG thể tạo đối tượng trực tiếp hay mảng đối tượng, nhưng CÓ THỂ khai báo con trỏ `Shape *p` để trỏ tới lớp con!',
    },
    {
      id: 'it002-q4',
      topic: 'Toán tử tăng',
      trapLabel: 'Tiền tố vs Hậu tố',
      question: 'Chữ ký nào sau đây định nghĩa đúng toán tử tăng HẬU TỐ (`a++`) cho lớp `Counter`?',
      options: [
        'Counter& operator++();',
        'Counter operator++(int);',
        'void operator++(Counter &c);',
        'Counter& operator++(double);',
      ],
      correctIndex: 1,
      explanation: 'Trong C++, toán tử tăng hậu tố `a++` bắt buộc có một tham số giả kiểu `int` và trả về giá trị bản sao cũ (không trả về tham chiếu tới biến cục bộ).',
    },
    {
      id: 'it002-q5',
      topic: 'Rule of Three',
      trapLabel: 'Shallow Copy vs Deep Copy',
      question: 'Trong lớp `IntArr` có thuộc tính con trỏ `int *a;`, câu lệnh đầu tiên BẮT BUỘC phải kiểm tra trong `operator=` là gì?',
      options: [
        'if (a == nullptr) return *this;',
        'if (this == &other) return *this;',
        'delete[] other.a;',
        'this = &other;',
      ],
      correctIndex: 1,
      explanation: 'Kiểm tra tự gán (`if (this == &other) return *this;`) để tránh trường hợp `x = x` tự xóa mất mảng của chính mình trước khi copy!',
    },
  ],
  cheatSheetBlocks: [
    {
      title: 'Mẫu nạp chồng toán tử chuẩn IT002',
      items: [
        { label: 'Nhập / Xuất', code: 'friend istream& operator>>(istream &in, T &x);\nfriend ostream& operator<<(ostream &out, const T &x);' },
        { label: '++a vs a++', code: 'T& operator++();       // tien to\nT operator++(int);     // hau to' },
        { label: 'Rule of Three', code: '~T(); | T(const T &o); | T& operator=(const T &o);' },
      ],
    },
    {
      title: 'Khung xương Đa hình Câu 3',
      items: [
        { label: 'Lớp Cha', code: 'virtual void Nhap(); virtual double Tinh() = 0; virtual ~Base() {}' },
        { label: 'Lớp Quản Lý', code: 'vector<Base*> ds; // Destructor: for (auto p : ds) delete p;' },
      ],
    },
  ],
  resources: [
    {
      title: 'Ban học tập Công nghệ Phần mềm - UIT (OOP IT002)',
      channel: 'BHT CNPM - UIT',
      url: 'https://www.youtube.com/@bhtcnpm/search?query=IT002',
      description: 'Chuỗi video Training Cuối kỳ OOP IT002 chữa đề `IntArr`, `CDate`, Quản lý Công ty/Phòng Gym cực sát đề.',
    },
    {
      title: 'UIT Knowledge — Ôn thi Cuối kỳ OOP (C++)',
      channel: 'UIT Knowledge',
      url: 'https://www.youtube.com/results?search_query=UIT+Knowledge+OOP+C%2B%2B',
      description: 'Tóm tắt 4 tính chất OOP, nạp chồng toán tử, con trỏ đa hình và cách đọc ngược `main()` nhanh gọn.',
    },
    {
      title: 'Kho đề & Sổ tay OOP — BHT CNPM',
      channel: 'Kho Đề UIT',
      url: 'https://www.bhtcnpm.com/',
      description: 'Tải đề thi cuối kỳ IT002 các năm 2021–2025 kèm code mẫu chuẩn phân tách `.h`/`.cpp`.',
    },
  ],
};
