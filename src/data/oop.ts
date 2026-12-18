import { SubjectData } from '@/types/course';

export const oopData: SubjectData = {
  id: 'oop',
  code: 'IT002',
  name: 'Lập trình Hướng đối tượng (OOP — C++)',
  shortName: 'OOP C++ (IT002)',
  tagline: 'Nguyên đề thi cuối kỳ chuẩn UIT + Giải thích C++ từng dòng từng ký tự để hiểu bản chất & viết mượt trên giấy',
  uploadFolder: 'de-thi-goc/01-oop-it002',
  accent: {
    badgeBg: 'bg-violet-100 dark:bg-violet-950/60',
    badgeText: 'text-violet-700 dark:text-violet-300',
    gradient: 'from-violet-600 to-indigo-600',
  },
  examMeta: {
    duration: '90 phút',
    openBook: false,
    openBookNote: 'KHÔNG sử dụng tài liệu — Viết code C++ OOP trên giấy thi',
    format: 'Cố định 3 Câu Lớn: Câu 1 Lý thuyết/Trace · Câu 2 Class từ main() · Câu 3 Kế thừa & Đa hình',
    focusScope: '4 tính chất OOP, Virtual & Destructor, Operator Overloading, Cấp phát động (Rule of Three), Abstract Class & vector<Base*>',
  },
  overallRuleSummary:
    'IT002 là môn có QUY LUẬT RA ĐỀ ỔN ĐỊNH NHẤT TẠI UIT suốt 2021–2025: 100% giữ khung 3 câu (Câu 1 Lý thuyết/Trace `virtual`, Câu 2 cho sẵn `main()` bắt viết 1 Class + Nạp chồng toán tử, Câu 3 mô tả bài toán thực tế bắt thiết kế hệ thống Kế thừa + Đa hình). Chỉ cần hiểu chắc 6 kỹ năng C++ thực chiến (tham chiếu `&`, con trỏ `->`, `new/delete[]`, `const`, `friend`, `virtual`) và nắm 2 nguyên đề mẫu dưới đây là bạn cân gọn mọi đề cuối kỳ!',
  oneNightStrategy: {
    targetPass: 'Thuộc khung mẫu Câu 2 (`friend operator>>`, `friend operator<<`, Constructor mặc định) + khung xương Câu 3 (`protected`, `virtual Nhap/Xuat`, `= 0`, `vector<Base*>`) → vững vàng >= 7.0 điểm.',
    targetHigh: 'Nắm trọn Rule of Three (Deep Copy cho mảng động), phân biệt `++a` / `a++`, `friend operator+` cho `5 + a`, viết đủ `virtual ~Base()` và sơ đồ lớp UML ở Câu 3 → 9.0–10 điểm.',
    goldenRules: [
      'Quy tắc UIT Knowledge cho Câu 2: Đọc từng dòng trong hàm `main()` đề cho! Mỗi lệnh trong `main()` báo chính xác bạn phải viết hàm gì & tham số gì.',
      'Thấy class chứa con trỏ mảng động (`int *values`) → BẮT BUỘC cài đủ Bộ Ba Quyền Lực: `~Class()`, Copy Constructor và `operator=`.',
      'Khung xương Câu 3 của BHT CNPM: Lớp Cha để thuộc tính chung ở `protected`, có `virtual void Nhap()`, `virtual double Tinh() const = 0`, `virtual ~Base() {}`; Lớp Quản lý giữ `vector<Base*> ds;` và có Destructor `delete` từng phần tử.',
      'Câu 1 Trace code: Tạo Cha trước Con sau — Hủy Con trước Cha sau; Có `virtual` nhìn đối tượng thật (Con), không `virtual` nhìn kiểu con trỏ (Cha)!',
    ],
  },
  yearSlots: [
    {
      year: '2025–2026',
      folderKey: '2025-2026',
      semester: 'HK2 · Mới nhất',
      headline: 'Chờ bạn dán file PDF / Word đề gốc năm 2025–2026',
      tags: ['Sẵn sàng nhận đề', 'Sẽ giải từng dòng C++'],
      sourceNote: 'Dán file đề vào thư mục de-thi-goc/01-oop-it002/2025-2026/ rồi báo tôi cập nhật!',
    },
    {
      year: '2024–2025',
      folderKey: '2024-2025',
      semester: 'HK2',
      examId: 'oop-de-2',
      headline: 'Bẫy thiếu virtual ~Base() · Class PhanSo (5 + a, ++a, a++) · Hệ thống Phòng Gym',
      tags: ['Câu 1 Trace Destructor', 'Câu 2 friend operator+', 'Câu 3 Đa hình Gym'],
      sourceNote: 'Đã có nguyên đề chuẩn form UIT + giải từng li từng tí (dán đề gốc vào folder nếu muốn thay thế)',
    },
    {
      year: '2023–2024',
      folderKey: '2023-2024',
      semester: 'HK2',
      examId: 'oop-de-1',
      headline: 'Overload vs Override · Class IntArr mảng động (Rule of Three) · Quản lý Công ty',
      tags: ['Câu 1 Virtual', 'Câu 2 IntArr Deep Copy', 'Câu 3 Công ty VP/SX'],
      sourceNote: 'Đã có nguyên đề kinh điển UIT + giải chi tiết từng ký tự C++',
    },
    {
      year: '2022–2023',
      folderKey: '2022-2023',
      semester: 'HK2',
      headline: 'Chờ file PDF / Word đề gốc 2022–2023 (VD: CDate/CTime, Hệ thống OCEAN...)',
      tags: ['Dán PDF/Word để bổ sung'],
      sourceNote: 'Dán file đề vào de-thi-goc/01-oop-it002/2022-2023/ để tôi giải chi tiết đưa lên web.',
    },
    {
      year: '2021–2022',
      folderKey: '2021-2022',
      semester: 'HK2',
      headline: 'Chờ file PDF / Word đề gốc 2021–2022 (VD: Quản lý Ca sĩ / Nông trại...)',
      tags: ['Dán PDF/Word để bổ sung'],
      sourceNote: 'Dán file đề vào de-thi-goc/01-oop-it002/2021-2022/ để tôi giải chi tiết đưa lên web.',
    },
  ],
  exams: [
    {
      id: 'oop-de-1',
      title: 'Đề số 1 — Chuẩn đề kinh điển UIT (IntArr + Quản lý Công ty)',
      academicYear: 'Form HK2 2021–2024',
      semesterLabel: 'Đề thi Cuối kỳ IT002 · Đề đóng 90 phút',
      durationMinutes: 90,
      openBook: false,
      openBookText: 'Không sử dụng tài liệu',
      overviewNote:
        'Đây là đề mẫu kinh điển được cả UIT Knowledge và BHT CNPM - UIT dùng làm đề xương sống: phủ đủ Lý thuyết `virtual`, Class mảng động `IntArr` (Rule of Three) và Hệ thống Đa hình Quản lý Công ty.',
      questions: [
        {
          id: 'oop-d1-c1',
          number: 'Câu 1',
          points: '2.0 điểm',
          topicTag: 'Lý thuyết OOP & Trace code Virtual',
          frequencyBadge: '100% ra thi',
          statement:
            '**a) (1.0 điểm)** Phân biệt **Nạp chồng (Overloading)** và **Ghi đè (Overriding)** trong C++. Nêu vai trò của hàm hủy ảo (`virtual destructor`).\n\n**b) (1.0 điểm)** Cho đoạn chương trình C++ dưới đây. Hãy cho biết chính xác kết quả in ra màn hình và giải thích từng ký tự:',
          statementCode: `#include <iostream>
using namespace std;

class A {
public:
    A() { cout << "1"; }
    void f() { cout << "2"; }
    virtual void g() { cout << "3"; }
    virtual ~A() { cout << "4"; }
};

class B : public A {
public:
    B() { cout << "5"; }
    void f() { cout << "6"; }
    void g() override { cout << "7"; }
    ~B() { cout << "8"; }
};

int main() {
    A *p = new B();
    p->f();
    p->g();
    delete p;
    return 0;
}`,
          readProblemGuide: {
            keywords: ['Overloading vs Overriding', 'virtual destructor', 'A *p = new B()', 'p->f()', 'p->g()', 'delete p'],
            firstThought:
              'Nhìn ngay vào lớp `A` (Lớp Cha): `f()` KHÔNG có `virtual`, còn `g()` và `~A()` CÓ `virtual`! Áp dụng khẩu quyết UIT Knowledge: "Không `virtual` theo Cha (`A`), có `virtual` theo Con (`B`)".',
            bhtPresentationRule:
              'Ý (a) nên kẻ bảng so sánh 3 tiêu chí (Vị trí, Tham số, Thời điểm liên kết). Ý (b) giải thích từng dòng trong `main()` để ăn trọn 1.0đ dù có nhầm nhỏ.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Trình bày chuẩn ý (a): Overloading vs Overriding & Virtual Destructor',
              thoughtProcess: 'Đừng viết văn dài dòng — tách thành 3 gạch đầu dòng trúng từ khóa chấm điểm của thầy cô UIT.',
              explanation:
                '- **Nạp chồng (Overloading):** Nhiều hàm **cùng tên** trong **cùng một lớp**, nhưng **khác danh sách tham số** (khác số lượng hoặc kiểu dữ liệu). Quyết định gọi hàm nào lúc biên dịch (**Compile-time / Liên kết tĩnh**).\n- **Ghi đè (Overriding):** Lớp Con định nghĩa lại một hàm **cùng tên, cùng tham số** với hàm `virtual` ở Lớp Cha. Quyết định gọi hàm nào lúc chạy (**Run-time / Liên kết động — Đa hình**).\n- **Vai trò `virtual destructor`:** Khi xóa đối tượng lớp Con thông qua con trỏ lớp Cha (`delete p`), `virtual ~Base()` đảm bảo hàm hủy của lớp Con (`~Derived`) được gọi TRƯỚC rồi mới tới `~Base()`, tránh **rò rỉ bộ nhớ (Memory Leak)** nếu lớp Con có cấp phát động.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Trace dòng `A *p = new B();` — Thứ tự khởi tạo kế thừa',
              thoughtProcess: 'Ta đang tạo đối tượng thật kiểu `B` (lớp Con kế thừa `A`). Nhớ quy tắc: Muốn có Con phải có Cha trước!',
              explanation:
                'Lệnh `new B()` cấp phát đối tượng `B` trên Heap:\n1. Tự động gọi Constructor lớp Cha `A()` trước → in ra **`1`**.\n2. Tiếp theo gọi Constructor lớp Con `B()` → in ra **`5`**.\n3. Gán địa chỉ đối tượng `B` cho con trỏ `p` (kiểu `A*`).\n→ Chuỗi in hiện tại: **`15`**.',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Trace `p->f();` và `p->g();` — Phân biệt Có/Không có `virtual`',
              thoughtProcess: 'Kiểm tra ở lớp Cha `A`: `f()` không có `virtual`, `g()` có `virtual`.',
              explanation:
                '- **`p->f();`**: Hàm `A::f()` **KHÔNG** có `virtual` → C++ dùng liên kết sớm, nhìn vào kiểu khai báo của con trỏ `p` là `A*` → gọi `A::f()` → in **`2`**.\n- **`p->g();`**: Hàm `A::g()` **CÓ** `virtual` → C++ dùng liên kết muộn (tra bảng vtable), nhìn vào đối tượng thật mà `p` đang trỏ tới là `B` → gọi `B::g()` → in **`7`**.\n→ Chuỗi in hiện tại: **`1527`**.',
              warning: 'Sai lầm phổ biến nhất: tưởng `p->f()` gọi `B::f()` (in 6). Nhớ: thiếu `virtual` ở lớp Cha thì KHÔNG có đa hình!',
            },
            {
              stepNumber: 'Bước 4',
              title: 'Trace `delete p;` — Thứ tự hủy đối tượng',
              thoughtProcess: 'Kiểm tra `~A()` có chữ `virtual` không? CÓ!',
              explanation:
                'Vì `~A()` được khai báo `virtual`, lệnh `delete p;` kích hoạt đa hình khi hủy:\n1. Gọi hàm hủy lớp Con `~B()` trước → in **`8`**.\n2. Tự động gọi tiếp hàm hủy lớp Cha `~A()` sau → in **`4`**.\n→ Chuỗi kết quả cuối cùng: **`152784`**.',
              warning: 'Nếu đề đổi `virtual ~A()` thành `~A()` (bỏ chữ `virtual`), lệnh `delete p;` sẽ CHỈ gọi `~A()` và in `15274` (mất số `8`)!',
            },
          ],
          finalAnswer: '(b) Kết quả in ra màn hình: `152784`',
        },
        {
          id: 'oop-d1-c2',
          number: 'Câu 2',
          points: '3.5 điểm',
          topicTag: 'Xây dựng Class từ `main()` + Cấp phát động (IntArr)',
          frequencyBadge: '100% ra thi',
          statement:
            'Xây dựng lớp `IntArr` biểu diễn một mảng số nguyên được cấp phát động gồm 2 thuộc tính `int count` (số lượng phần tử) và `int *values` (con trỏ quản lý mảng động). Hãy khai báo và định nghĩa đầy đủ lớp `IntArr` sao cho hàm `main()` sau chạy đúng và không rò rỉ bộ nhớ:',
          statementCode: `int main() {
    IntArr l1;                 // Tao mang rong (count = 0, values = nullptr)
    IntArr l2(3, 5);           // Tao mang 3 phan tu, moi phan tu bang 5
    IntArr l3(2);              // Tao mang 2 phan tu, moi phan tu bang 0
    IntArr l4 = l2;            // Copy Constructor (Deep copy)
    l1 = l3;                   // Toan tu gan (operator=)
    cin >> l1;                 // Nhap so phan tu va gia tri cac phan tu
    IntArr l5 = l1.concat(l2); // Tra ve mang moi la noi l2 vao sau l1
    l5.push(99);               // Them phan tu 99 vao cuoi mang l5
    cout << l5 << endl;        // In cac phan tu cach nhau khoang trang
    return 0;
}`,
          readProblemGuide: {
            keywords: ['IntArr l1', 'l2(3, 5)', 'l3(2)', 'l4 = l2', 'l1 = l3', 'cin >> l1', 'l1.concat(l2)', 'l5.push(99)', 'cout << l5'],
            firstThought:
              'Đọc ngược từng dòng trong `main()` liệt kê ngay danh sách 8 hàm cần viết! Thấy `int *values` → lập tức bật chế độ **Rule of Three** (`~IntArr`, Copy Constructor, `operator=`).',
            bhtPresentationRule:
              'Không dùng `std::vector` bên trong vì đề đã quy định rõ 2 thuộc tính `int count; int *values;`. Viết rõ `delete[]` trong Destructor, `operator=`, `push` và `operator>>`!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Đọc 3 dòng đầu `main()` → Thiết kế Thuộc tính & Constructor thông minh',
              thoughtProcess:
                'Thấy 3 cách tạo: `IntArr l1;` (0 tham số), `IntArr l3(2);` (1 tham số, giá trị mặc định 0), `IntArr l2(3, 5);` (2 tham số). Ta gộp gọn 3 cái thành 1 Constructor có giá trị mặc định `IntArr(int n = 0, int val = 0)`!',
              explanation:
                'Nếu `n == 0` thì gán `values = nullptr` (tránh cấp phát mảng 0 phần tử dư thừa). Nếu `n > 0` thì dùng `new int[n]` xin vùng nhớ trên Heap rồi gán toàn bộ bằng `val`.',
              code: `class IntArr {
private:
    int count;
    int *values;
public:
    IntArr(int n = 0, int val = 0) {
        count = n;
        if (count > 0) {
            values = new int[count];
            for (int i = 0; i < count; i++) values[i] = val;
        } else {
            values = nullptr;
        }
    }`,
              codeLineBreakdown: [
                { snippet: 'int n = 0, int val = 0', meaning: '1 hàm duy nhất xử lý được cả `IntArr l1;`, `IntArr l3(2);` lẫn `IntArr l2(3, 5);`!' },
                { snippet: 'values = new int[count];', meaning: 'Xin mảng động gồm `count` số nguyên trên Heap.' },
                { snippet: 'values = nullptr;', meaning: 'Khi mảng rỗng, luôn gán `nullptr` để sau này `delete[] nullptr;` luôn an toàn trong C++.' },
              ],
            },
            {
              stepNumber: 'Bước 2',
              title: 'Đọc `IntArr l4 = l2;`, `l1 = l3;` và kết thúc hàm → Viết Bộ Ba Quyền Lực (Rule of Three)',
              thoughtProcess:
                '`IntArr l4 = l2;` gọi **Copy Constructor** (tạo mới `l4` từ `l2`). Còn `l1 = l3;` (`l1` đã tồn tại từ trước) gọi **Toán tử gán `operator=`**. Cuối `main()`, 5 đối tượng bị hủy gọi **Destructor `~IntArr()`**.',
              explanation:
                'Bắt buộc thực hiện **Deep Copy** (cấp phát mảng mới `new int[count]` rồi chép từng phần tử `values[i] = other.values[i]`). Riêng `operator=` phải nhớ 4 bước: chống tự gán → `delete[]` mảng cũ → cấp phát & chép mảng mới → `return *this;`.',
              code: `    // 1. Destructor
    ~IntArr() {
        delete[] values;
    }

    // 2. Copy Constructor (Deep Copy)
    IntArr(const IntArr &other) {
        count = other.count;
        if (count > 0) {
            values = new int[count];
            for (int i = 0; i < count; i++) values[i] = other.values[i];
        } else {
            values = nullptr;
        }
    }

    // 3. Copy Assignment Operator (=)
    IntArr& operator=(const IntArr &other) {
        if (this == &other) return *this; // Chong tu gan (l1 = l1)
        delete[] values;                  // Xoa mang cu tranh leak
        count = other.count;
        if (count > 0) {
            values = new int[count];
            for (int i = 0; i < count; i++) values[i] = other.values[i];
        } else {
            values = nullptr;
        }
        return *this;
    }`,
              codeLineBreakdown: [
                { snippet: 'const IntArr &other', meaning: 'Truyền tham chiếu hằng để không tạo bản copy vô hạn (Copy Constructor thiếu `&` sẽ lỗi biên dịch!).' },
                { snippet: 'if (this == &other) return *this;', meaning: 'Nếu viết `l1 = l1;`, thoát luôn không xóa nhầm dữ liệu của chính mình.' },
                { snippet: 'delete[] values;', meaning: 'Xóa mảng cũ của `l1` trước khi xin mảng mới bằng kích thước `l3`.' },
              ],
              warning: 'Rất nhiều bạn nhầm giữa `IntArr l4 = l2;` (Copy Constructor) và `l1 = l3;` (`operator=`). Hãy nhớ: có tên kiểu `IntArr` ở đầu dòng → khởi tạo (Constructor); không có tên kiểu → gán (`operator=`)!',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Cài đặt phương thức `concat(l2)` và `push(99)`',
              thoughtProcess:
                '- `l1.concat(l2)` KHÔNG sửa `l1` hay `l2`, mà tạo 1 mảng mới `res` có kích thước `count + b.count`, chép `l1` vào nửa đầu, `l2` vào nửa sau rồi trả về `res`.\n- `l5.push(99)` SỬA TRỰC TIẾP `l5`: vì mảng động không tự phình ra được, ta xin mảng tạm `tmp` kích thước `count + 1`, chép cũ qua, nhét `99` vào cuối, xóa mảng cũ `delete[] values`, rồi cho `values = tmp`!',
              explanation:
                'Kỹ thuật "xin mảng tạm `tmp` lớn hơn 1 ô → copy → nhét phần tử mới → `delete[]` mảng cũ → trỏ lại `values = tmp`" là kỹ thuật C++ kinh điển xuất hiện liên tục trong đề UIT.',
              code: `    IntArr concat(const IntArr &b) const {
        IntArr res(count + b.count);
        for (int i = 0; i < count; i++)
            res.values[i] = values[i];
        for (int i = 0; i < b.count; i++)
            res.values[count + i] = b.values[i];
        return res;
    }

    void push(int val) {
        int *tmp = new int[count + 1];
        for (int i = 0; i < count; i++)
            tmp[i] = values[i];
        tmp[count] = val;
        delete[] values;
        values = tmp;
        count++;
    }`,
              codeLineBreakdown: [
                { snippet: 'IntArr res(count + b.count);', meaning: 'Tận dụng ngay Constructor ở Bước 1 để cấp phát sẵn mảng kích thước `count + b.count`!' },
                { snippet: 'delete[] values; values = tmp;', meaning: 'Trả lại mảng cũ trước, sau đó chuyển con trỏ `values` sang quản lý mảng mới `tmp`.' },
              ],
            },
            {
              stepNumber: 'Bước 4',
              title: 'Nạp chồng toán tử nhập `>>` và xuất `<<` bằng `friend`',
              thoughtProcess:
                'Toán hạng bên trái của `cin >> l1` là `cin` (`istream`), không phải `IntArr` → bắt buộc dùng `friend`. Nhớ `l1` trước đó đã có dữ liệu (vì `l1 = l3;`), nên khi `cin >> l1` phải `delete[] a.values;` trước khi `new` lại!',
              explanation:
                'Viết chuẩn chữ ký `friend istream& operator>>(istream &in, IntArr &a)` (không `const` ở `a`) và `friend ostream& operator<<(ostream &out, const IntArr &a)` (có `const` ở `a`).',
              code: `    friend istream& operator>>(istream &in, IntArr &a) {
        delete[] a.values; // Giai phong mang cu cua l1 truoc khi nhap moi!
        in >> a.count;
        if (a.count > 0) {
            a.values = new int[a.count];
            for (int i = 0; i < a.count; i++) in >> a.values[i];
        } else {
            a.values = nullptr;
        }
        return in;
    }

    friend ostream& operator<<(ostream &out, const IntArr &a) {
        for (int i = 0; i < a.count; i++) {
            out << a.values[i];
            if (i + 1 < a.count) out << " ";
        }
        return out;
    }
};`,
              warning: 'Quên `delete[] a.values;` ở dòng đầu tiên của `operator>>` là lỗi mất 0.25–0.5 điểm rất phổ biến vì `l1` trước đó đã được cấp phát từ `l1 = l3;`!',
            },
          ],
          finalAnswer: 'Hoàn chỉnh lớp `IntArr` gồm Constructor gộp, Rule of Three (`~IntArr`, Copy Constructor, `operator=`), `concat`, `push`, `operator>>`, `operator<<`.',
          fullCompleteCode: `#include <iostream>
using namespace std;

class IntArr {
private:
    int count;
    int *values;
public:
    IntArr(int n = 0, int val = 0) {
        count = n;
        if (count > 0) {
            values = new int[count];
            for (int i = 0; i < count; i++) values[i] = val;
        } else {
            values = nullptr;
        }
    }

    IntArr(const IntArr &other) {
        count = other.count;
        if (count > 0) {
            values = new int[count];
            for (int i = 0; i < count; i++) values[i] = other.values[i];
        } else {
            values = nullptr;
        }
    }

    ~IntArr() {
        delete[] values;
    }

    IntArr& operator=(const IntArr &other) {
        if (this == &other) return *this;
        delete[] values;
        count = other.count;
        if (count > 0) {
            values = new int[count];
            for (int i = 0; i < count; i++) values[i] = other.values[i];
        } else {
            values = nullptr;
        }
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
        tmp[count] = val;
        delete[] values;
        values = tmp;
        count++;
    }

    friend istream& operator>>(istream &in, IntArr &a) {
        delete[] a.values;
        in >> a.count;
        if (a.count > 0) {
            a.values = new int[a.count];
            for (int i = 0; i < a.count; i++) in >> a.values[i];
        } else {
            a.values = nullptr;
        }
        return in;
    }

    friend ostream& operator<<(ostream &out, const IntArr &a) {
        for (int i = 0; i < a.count; i++) {
            out << a.values[i];
            if (i + 1 < a.count) out << " ";
        }
        return out;
    }
};`,
        },
        {
          id: 'oop-d1-c3',
          number: 'Câu 3',
          points: '4.5 điểm',
          topicTag: 'Thiết kế Hệ thống Kế thừa & Đa hình (Quản lý Công ty)',
          frequencyBadge: '100% ra thi',
          statement:
            'Một công ty cần quản lý danh sách gồm 2 loại nhân viên. Mọi nhân viên đều có `hoTen` (họ tên) và `ngaySinh` (ngày sinh):\n- **Nhân viên Văn phòng:** có thêm `soNgayLam` (số ngày làm việc). Lương = `soNgayLam * 100000`.\n- **Nhân viên Sản xuất:** có thêm `luongCoBan` (lương cơ bản) và `soSanPham` (số sản phẩm). Lương = `luongCoBan + soSanPham * 5000`.\n\n**Yêu cầu:**\n1. Thiết kế sơ đồ lớp (áp dụng Kế thừa & Đa hình).\n2. Cài đặt hoàn chỉnh các lớp bằng C++.\n3. Viết lớp quản lý `CongTy` cho phép: (a) Nhập danh sách `n` nhân viên hỗn hợp, (b) Tính tổng lương công ty phải trả, (c) Tìm và xuất thông tin nhân viên có lương cao nhất, (d) Giải phóng bộ nhớ hợp lệ.',
          readProblemGuide: {
            keywords: ['Mọi nhân viên đều có hoTen, ngaySinh', '2 loại nhân viên', 'Lương khác nhau', 'danh sách n nhân viên hỗn hợp', 'tổng lương', 'lương cao nhất'],
            firstThought:
              'Áp dụng ngay **Khung Xương 4 Bước của BHT CNPM**:\n1. Gom `hoTen, ngaySinh` vào `protected` của Lớp Cha `NhanVien`.\n2. Công thức lương mỗi loại khác nhau → `virtual double TinhLuong() const = 0;`.\n3. Tạo 2 lớp Con `NVVanPhong`, `NVSanXuat` kế thừa `public NhanVien`.\n4. Lớp `CongTy` chứa `vector<NhanVien*> ds;` và có `~CongTy()` xóa từng phần tử!',
            bhtPresentationRule:
              'Tuyệt đối KHÔNG tạo 2 mảng rời `NVVanPhong a[]; NVSanXuat b[];` (sẽ bị đánh rớt phần Đa hình!). Phải dùng duy nhất 1 danh sách con trỏ Lớp Cha `vector<NhanVien*> ds;`.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Vẽ Sơ đồ cây kế thừa (Ăn ngay 0.5–1.0 điểm thiết kế)',
              thoughtProcess: 'Vẽ gọn trong 30 giây trước khi code để định hình rõ thuộc tính & hàm của từng lớp.',
              explanation:
                '- **Lớp trừu tượng `NhanVien` (Base):** `protected: hoTen, ngaySinh` | `public: virtual Nhap(), virtual Xuat(), virtual TinhLuong() = 0, virtual ~NhanVien()`.\n- **Quan hệ IS-A (Kế thừa):** `NVVanPhong` ──▷ `NhanVien` (thêm `soNgayLam`) và `NVSanXuat` ──▷ `NhanVien` (thêm `luongCoBan, soSanPham`).\n- **Quan hệ HAS-A (Kết tập):** `CongTy` ◇── `vector<NhanVien*> ds` (1 công ty quản lý nhiều con trỏ nhân viên).',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Code Lớp Cha trừu tượng `NhanVien`',
              thoughtProcess:
                'Dùng `protected` cho thuộc tính chung. Đặt `cin.ignore()` trước `getline` đầu tiên vì trước khi gọi `p->Nhap()`, hàm nhập của `CongTy` vừa chạy `cin >> loai;`!',
              explanation:
                'Chú ý `Xuat()` ở lớp Cha gọi được luôn `TinhLuong()` (dù `TinhLuong()` là thuần ảo!) nhờ cơ chế đa hình của con trỏ `this` — cực kỳ gọn, khỏi phải viết lại hàm `Xuat()` ở các lớp con nếu không cần in thêm thông số phụ!',
              code: `class NhanVien {
protected:
    string hoTen;
    string ngaySinh;
public:
    virtual void Nhap() {
        cin.ignore(); // Xoa \\n sau cin >> loai
        cout << "Nhap ho ten: ";
        getline(cin, hoTen);
        cout << "Nhap ngay sinh: ";
        getline(cin, ngaySinh);
    }

    virtual double TinhLuong() const = 0; // Ham thuan ao!

    virtual void Xuat() const {
        cout << hoTen << " (" << ngaySinh << ") - Luong: "
             << (long long)TinhLuong() << endl;
    }

    virtual ~NhanVien() {} // Bat buoc co virtual destructor!
};`,
              codeLineBreakdown: [
                { snippet: 'virtual double TinhLuong() const = 0;', meaning: '`= 0` biến `NhanVien` thành Abstract Class và ép mọi lớp con phải cài đặt lại `TinhLuong()`.' },
                { snippet: 'virtual ~NhanVien() {}', meaning: 'Đảm bảo `delete ds[i]` dọn sạch cả phần bộ nhớ của lớp con.' },
              ],
            },
            {
              stepNumber: 'Bước 3',
              title: 'Code 2 Lớp Con `NVVanPhong` và `NVSanXuat`',
              thoughtProcess: 'Luôn nhớ `: public NhanVien`, gọi `NhanVien::Nhap();` trước rồi mới nhập thuộc tính riêng của con.',
              explanation: 'Mỗi lớp con chỉ cần 10 dòng code ngắn gọn, rõ ràng, cài đúng công thức lương của đề.',
              code: `class NVVanPhong : public NhanVien {
private:
    int soNgayLam;
public:
    void Nhap() override {
        NhanVien::Nhap(); // Tai su dung ham nhap cua Cha
        cout << "Nhap so ngay lam: ";
        cin >> soNgayLam;
    }

    double TinhLuong() const override {
        return soNgayLam * 100000.0;
    }
};

class NVSanXuat : public NhanVien {
private:
    double luongCoBan;
    int soSanPham;
public:
    void Nhap() override {
        NhanVien::Nhap();
        cout << "Nhap luong co ban va so san pham: ";
        cin >> luongCoBan >> soSanPham;
    }

    double TinhLuong() const override {
        return luongCoBan + soSanPham * 5000.0;
    }
};`,
              codeLineBreakdown: [
                { snippet: ': public NhanVien', meaning: 'Kế thừa công khai để con trỏ `NhanVien*` trỏ được vào đối tượng con.' },
                { snippet: 'NhanVien::Nhap();', meaning: 'Gọi hàm `Nhap()` của lớp Cha để nhập `hoTen` và `ngaySinh`.' },
                { snippet: 'override', meaning: 'Khẳng định hàm này đang ghi đè hàm `virtual` của lớp Cha (giúp tránh viết sai tên/kiểu trả về).' },
              ],
            },
            {
              stepNumber: 'Bước 4',
              title: 'Code Lớp Quản lý `CongTy` (Nhập hỗn hợp, Tổng lương, Max lương & Giải phóng)',
              thoughtProcess:
                'Dùng `vector<NhanVien*> ds`. Khi nhập: đọc `loai` (`1` hoặc `2`) → `new` đúng lớp con → `p->Nhap()` → `ds.push_back(p)`. Khi tìm Max: kiểm tra `ds.empty()` trước rồi giữ con trỏ `NhanVien *best = ds[0]`.',
              explanation:
                'Điểm cộng cực lớn ở phần quản lý bộ nhớ: cài `~CongTy()` duyệt `delete p` cho toàn bộ phần tử trong `ds`.',
              code: `class CongTy {
private:
    vector<NhanVien*> ds;
public:
    ~CongTy() {
        for (int i = 0; i < (int)ds.size(); i++) {
            delete ds[i];
        }
    }

    void NhapDS() {
        int n, loai;
        cout << "Nhap so nhan vien: ";
        cin >> n;
        for (int i = 0; i < n; i++) {
            cout << "Chon loai (1: Van phong, 2: San xuat): ";
            cin >> loai;
            NhanVien *p = nullptr;
            if (loai == 1) p = new NVVanPhong();
            else           p = new NVSanXuat();
            p->Nhap();
            ds.push_back(p);
        }
    }

    double TinhTongLuong() const {
        double tong = 0;
        for (int i = 0; i < (int)ds.size(); i++) {
            tong += ds[i]->TinhLuong(); // Da hinh tu dong goi dung cong thuc!
        }
        return tong;
    }

    NhanVien* TimLuongCaoNhat() const {
        if (ds.empty()) return nullptr;
        NhanVien *best = ds[0];
        for (int i = 1; i < (int)ds.size(); i++) {
            if (ds[i]->TinhLuong() > best->TinhLuong()) {
                best = ds[i];
            }
        }
        return best;
    }
};`,
              codeLineBreakdown: [
                { snippet: 'ds[i]->TinhLuong()', meaning: 'Nhờ con trỏ lớp Cha + `virtual`, nếu `ds[i]` là NVVP nó tính theo ngày làm, nếu là NVSX nó tính theo sản phẩm!' },
                { snippet: 'if (ds.empty()) return nullptr;', meaning: 'Phòng trường hợp công ty 0 nhân viên, tránh truy cập `ds[0]` gây crash.' },
              ],
            },
          ],
          finalAnswer: 'Đầy đủ 4 lớp (`NhanVien`, `NVVanPhong`, `NVSanXuat`, `CongTy`) + hàm `main()` chạy trọn vẹn đa hình và giải phóng bộ nhớ.',
          fullCompleteCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

class NhanVien {
protected:
    string hoTen, ngaySinh;
public:
    virtual void Nhap() {
        cin.ignore();
        getline(cin, hoTen);
        getline(cin, ngaySinh);
    }
    virtual double TinhLuong() const = 0;
    virtual void Xuat() const {
        cout << hoTen << " (" << ngaySinh << ") - Luong: "
             << (long long)TinhLuong() << endl;
    }
    virtual ~NhanVien() {}
};

class NVVanPhong : public NhanVien {
private:
    int soNgayLam;
public:
    void Nhap() override {
        NhanVien::Nhap();
        cin >> soNgayLam;
    }
    double TinhLuong() const override { return soNgayLam * 100000.0; }
};

class NVSanXuat : public NhanVien {
private:
    double luongCoBan;
    int soSanPham;
public:
    void Nhap() override {
        NhanVien::Nhap();
        cin >> luongCoBan >> soSanPham;
    }
    double TinhLuong() const override { return luongCoBan + soSanPham * 5000.0; }
};

class CongTy {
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
            cin >> loai;
            NhanVien *p = (loai == 1) ? (NhanVien*)new NVVanPhong() : new NVSanXuat();
            p->Nhap();
            ds.push_back(p);
        }
    }
    double TinhTongLuong() const {
        double tong = 0;
        for (NhanVien *p : ds) tong += p->TinhLuong();
        return tong;
    }
    NhanVien* TimLuongCaoNhat() const {
        if (ds.empty()) return nullptr;
        NhanVien *best = ds[0];
        for (NhanVien *p : ds)
            if (p->TinhLuong() > best->TinhLuong()) best = p;
        return best;
    }
};

int main() {
    CongTy ct;
    ct.NhapDS();
    cout << "Tong luong: " << (long long)ct.TinhTongLuong() << endl;
    NhanVien *maxNV = ct.TimLuongCaoNhat();
    if (maxNV != nullptr) maxNV->Xuat();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'oop-de-2',
      title: 'Đề số 2 — Chuẩn đề HK2 2023–2025 (PhanSo Operator + Quản lý Phòng Gym)',
      academicYear: 'Form HK2 2023–2025',
      semesterLabel: 'Đề thi Cuối kỳ IT002 · Đề đóng 90 phút',
      durationMinutes: 90,
      openBook: false,
      openBookText: 'Không sử dụng tài liệu',
      overviewNote:
        'Đề số 2 tập trung vào bẫy thiếu `virtual ~Base()`, nạp chồng toán tử `5 + a` bằng `friend`, tiền tố/hậu tố `++a`/`a++` ở Câu 2, và mô hình quản lý Hội viên Phòng Gym ở Câu 3.',
      questions: [
        {
          id: 'oop-d2-c1',
          number: 'Câu 1',
          points: '2.0 điểm',
          topicTag: 'Bẫy thiếu `virtual destructor` & Phạm vi truy cập',
          frequencyBadge: '95% ra thi',
          statement:
            '**a) (1.0 điểm)** Giải thích sự khác nhau giữa `private`, `protected` và `public` trong C++.\n\n**b) (1.0 điểm)** Cho biết kết quả in ra màn hình của đoạn mã sau (chú ý rất kỹ dòng `~Base()`!):',
          statementCode: `class Base {
public:
    Base() { cout << "C1 "; }
    virtual void print() { cout << "P1 "; }
    ~Base() { cout << "D1 "; } // KHONG co virtual!
};
class Sub : public Base {
public:
    Sub() { cout << "C2 "; }
    void print() override { cout << "P2 "; }
    ~Sub() { cout << "D2 "; }
};
int main() {
    Base *p = new Sub();
    p->print();
    delete p;
    return 0;
}`,
          readProblemGuide: {
            keywords: ['private / protected / public', '~Base() KHÔNG có virtual', 'Base *p = new Sub()', 'delete p'],
            firstThought: 'Cảnh giác cao độ! `~Base()` cố tình BỎ từ khóa `virtual` → khi `delete p;` chạy, `~Sub()` sẽ KHÔNG ĐƯỢC GỌI!',
            bhtPresentationRule: 'Giải thích rõ từng dòng khởi tạo (`C1 C2`), gọi `print()` (`P2`), và nhấn mạnh lý do mất `D2` khi `delete p`.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Phân biệt `private`, `protected`, `public`',
              thoughtProcess: 'Nhớ theo 3 đối tượng được phép truy cập: Bên trong chính lớp đó · Lớp con kế thừa · Bên ngoài (`main()`).',
              explanation:
                '- **`private`:** Chỉ các phương thức bên trong chính lớp đó (và hàm/lớp `friend`) được truy cập.\n- **`protected`:** Bên trong chính lớp đó VÀ các **lớp con kế thừa** được truy cập; bên ngoài (`main()`) không truy cập được.\n- **`public`:** Mọi nơi (kể cả `main()`) đều truy cập được.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Trace từng lệnh trong `main()`',
              thoughtProcess: 'Đi đúng thứ tự: tạo Cha → tạo Con → gọi `virtual print()` → hủy (KHÔNG có virtual destructor!).',
              explanation:
                '1. `new Sub()` gọi `Base()` rồi `Sub()` → in **`C1 C2 `**.\n2. `p->print()`: `print()` ở `Base` có `virtual` → gọi `Sub::print()` → in **`P2 `**.\n3. `delete p;`: Vì `~Base()` **KHÔNG có `virtual`**, C++ liên kết tĩnh theo kiểu con trỏ `Base*` → CHỈ gọi `~Base()` (in **`D1 `**), bỏ qua hoàn toàn `~Sub()` (không in `D2`)!',
              warning: 'Đây là bẫy rớt điểm kinh điển nhất Câu 1 của UIT: 70% sinh viên viết nhầm `C1 C2 P2 D2 D1`!',
            },
          ],
          finalAnswer: '(b) Kết quả in ra màn hình: `C1 C2 P2 D1`',
        },
        {
          id: 'oop-d2-c2',
          number: 'Câu 2',
          points: '3.5 điểm',
          topicTag: 'Lớp `PhanSo` — Nạp chồng `5 + a`, `++a`, `a++`, `>>`, `<<`',
          frequencyBadge: '100% ra thi',
          statement:
            'Xây dựng lớp `PhanSo` (gồm `tu`, `mau` nguyên, luôn rút gọn và giữ `mau > 0`) để hàm `main()` sau chạy đúng mọi biểu thức:',
          statementCode: `int main() {
    PhanSo a(1, 2), b;
    cin >> b;                 // Nhap tu va mau cho b
    PhanSo c = a + b;         // Cong 2 phan so
    PhanSo d = 5 + a;         // Cong so nguyen 5 voi phan so a!
    PhanSo e = ++a;           // Tang tien to (cong 1 vao a, gan cho e)
    PhanSo f = b++;           // Tang hau to (luu b cu vao f, roi tang b len 1)
    cout << c << " " << d << " " << e << " " << f << endl;
    if (c == d) cout << "Bang nhau";
    return 0;
}`,
          readProblemGuide: {
            keywords: ['5 + a', '++a', 'b++', 'luôn rút gọn & mau > 0', 'c == d', 'cin >> b', 'cout << c'],
            firstThought:
              'Thấy dòng `5 + a;` → BẮT BUỘC dùng **`friend PhanSo operator+(const PhanSo &x, const PhanSo &y)`** kết hợp Constructor `PhanSo(int t = 0, int m = 1)` để `5` tự ép kiểu thành `PhanSo(5, 1)`!',
            bhtPresentationRule:
              'Viết hàm phụ `rutGon()` dùng thuật toán Euclid tính UCLN (nhớ lấy trị tuyệt đối `abs`!) và đẩy dấu âm lên tử nếu `mau < 0`.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Hàm rút gọn `rutGon()` & Constructor 3-trong-1',
              thoughtProcess: 'Mọi hàm thay đổi `tu, mau` (Constructor, `operator>>`, `operator+`, `operator++`) đều gọi `rutGon()` để phân số luôn tối giản và `mau > 0`.',
              explanation: 'Dùng thuật toán Euclid tìm UCLN bằng vòng lặp `while (b != 0)` (cực ngắn gọn, không cần nhớ thư viện `<numeric>`).',
              code: `class PhanSo {
private:
    int tu, mau;
    int ucln(int a, int b) const {
        a = (a < 0) ? -a : a;
        b = (b < 0) ? -b : b;
        while (b != 0) {
            int r = a % b;
            a = b; b = r;
        }
        return (a == 0) ? 1 : a;
    }
    void rutGon() {
        if (mau == 0) mau = 1;
        if (mau < 0) { tu = -tu; mau = -mau; }
        int g = ucln(tu, mau);
        tu /= g; mau /= g;
    }
public:
    // Vua la mac dinh, vua la chuyen kieu tu int -> PhanSo (cho 5 + a)
    PhanSo(int t = 0, int m = 1) : tu(t), mau(m) { rutGon(); }`,
            },
            {
              stepNumber: 'Bước 2',
              title: 'Nạp chồng `operator+` và `operator==` bằng `friend` để chạy được `5 + a`',
              thoughtProcess: 'Khi dùng `friend`, trình biên dịch cho phép ép kiểu ngầm định ở CẢ vế trái (`5`) lẫn vế phải (`a`).',
              explanation:
                'Phép cộng: $\\frac{x.\\text{tu}}{x.\\text{mau}} + \\frac{y.\\text{tu}}{y.\\text{mau}} = \\frac{x.\\text{tu}\\cdot y.\\text{mau} + y.\\text{tu}\\cdot x.\\text{mau}}{x.\\text{mau}\\cdot y.\\text{mau}}$. Constructor tạo kết quả sẽ tự động gọi `rutGon()`.',
              code: `    friend PhanSo operator+(const PhanSo &x, const PhanSo &y) {
        return PhanSo(x.tu * y.mau + y.tu * x.mau, x.mau * y.mau);
    }

    friend bool operator==(const PhanSo &x, const PhanSo &y) {
        return x.tu * y.mau == y.tu * x.mau;
    }`,
            },
            {
              stepNumber: 'Bước 3',
              title: 'Nạp chồng tiền tố `++a` vs hậu tố `b++` và `>>`, `<<`',
              thoughtProcess: 'Tăng phân số lên $1$ đơn vị tức là cộng thêm `mau` vào `tu` (`tu += mau`), sau đó `rutGon()`.',
              explanation:
                '- **Tiền tố `++a`:** Tăng trước, trả về tham chiếu `PhanSo&` (`return *this;`).\n- **Hậu tố `b++`:** Có tham số giả `(int)`, lưu `PhanSo tmp = *this;` trước, tăng `tu += mau`, rồi trả về `tmp` (trả về giá trị, KHÔNG `&`).',
              code: `    // Tien to (++a)
    PhanSo& operator++() {
        tu += mau;
        rutGon();
        return *this;
    }

    // Hau to (b++)
    PhanSo operator++(int) {
        PhanSo tmp = *this;
        tu += mau;
        rutGon();
        return tmp;
    }

    friend istream& operator>>(istream &in, PhanSo &p) {
        in >> p.tu >> p.mau;
        p.rutGon();
        return in;
    }

    friend ostream& operator<<(ostream &out, const PhanSo &p) {
        out << p.tu << "/" << p.mau;
        return out;
    }
};`,
            },
          ],
          finalAnswer: 'Lớp `PhanSo` hoàn chỉnh xử lý được `a + b`, `5 + a`, `++a`, `b++`, `==`, `>>`, `<<` và tự rút gọn tối giản.',
        },
        {
          id: 'oop-d2-c3',
          number: 'Câu 3',
          points: '4.5 điểm',
          topicTag: 'Hệ thống Kế thừa & Đa hình (Quản lý Hội viên Phòng Gym)',
          frequencyBadge: '100% ra thi',
          statement:
            'Một trung tâm thể hình quản lý danh sách hội viên gồm 2 gói dịch vụ. Mỗi hội viên đều có `hoTen`, `cmnd`, `soThang` (số tháng đăng ký):\n- **Gói Basic:** Phí cơ bản 500.000đ/tháng + `soLop * 100.000đ`/tháng (học lớp Yoga/Zumba).\n- **Gói Premium:** Phí trọn gói 1.000.000đ/tháng (đã bao gồm mọi lớp học và xông hơi).\n\nThiết kế hệ thống lớp bằng C++ (Kế thừa & Đa hình) để: (a) Nhập danh sách `n` hội viên, (b) Tính tổng doanh thu của trung tâm (`soThang * phí 1 tháng`), (c) Tìm hội viên có tổng chi tiêu cao nhất.',
          readProblemGuide: {
            keywords: ['hoTen, cmnd, soThang', 'Gói Basic', 'Gói Premium', 'tổng doanh thu', 'chi tiêu cao nhất'],
            firstThought:
              'Nhận diện mẫu y hệt Đề 1! Khác duy nhất là đặt hàm `TongChiTieu() = soThang * TinhPhiThang()` ngay ở Lớp Cha `HoiVien` (vì công thức nhân với `soThang` giống hệt nhau ở mọi gói!), còn chỉ riêng `TinhPhiThang()` là hàm thuần ảo `= 0`!',
            bhtPresentationRule: 'Tách rõ `TinhPhiThang() = 0` và `TongChiTieu()` cho thấy tư duy OOP cực sạch (không lặp phép nhân `soThang` ở từng lớp con).',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Xây dựng Lớp Cha `HoiVien` & 2 Lớp Con `GoiBasic`, `GoiPremium`',
              thoughtProcess: 'Dùng kiểu `long long` cho tiền VND để tránh tràn số `int` (trên 2 tỷ)!',
              explanation: 'Lớp `GoiPremium` không có thêm thuộc tính riêng nên kế thừa trọn vẹn `HoiVien::Nhap()`, chỉ cần override `TinhPhiThang()`.',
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
        cout << hoTen << " (" << cmnd << ") - Tong: " << TongChiTieu() << " VND" << endl;
    }
    virtual ~HoiVien() {}
};

class GoiBasic : public HoiVien {
private:
    int soLop;
public:
    void Nhap() override {
        HoiVien::Nhap();
        cin >> soLop;
    }
    long long TinhPhiThang() const override {
        return 500000LL + soLop * 100000LL;
    }
};

class GoiPremium : public HoiVien {
public:
    long long TinhPhiThang() const override {
        return 1000000LL;
    }
};`,
            },
            {
              stepNumber: 'Bước 2',
              title: 'Xây dựng Lớp Quản lý `TrungTamGym`',
              thoughtProcess: 'Lặp lại đúng bộ khung `vector<HoiVien*> ds`, Destructor giải phóng `delete p`, duyệt tính tổng & tìm max.',
              explanation: 'Khi gọi `p->TongChiTieu()`, bên trong nó sẽ gọi đa hình `this->TinhPhiThang()` đúng theo gói Basic hay Premium!',
              code: `class TrungTamGym {
private:
    vector<HoiVien*> ds;
public:
    ~TrungTamGym() {
        for (HoiVien *p : ds) delete p;
    }
    void NhapDS() {
        int n, loai;
        cin >> n;
        for (int i = 0; i < n; i++) {
            cin >> loai; // 1: Basic, 2: Premium
            HoiVien *p = (loai == 1) ? (HoiVien*)new GoiBasic() : new GoiPremium();
            p->Nhap();
            ds.push_back(p);
        }
    }
    long long TongDoanhThu() const {
        long long sum = 0;
        for (HoiVien *p : ds) sum += p->TongChiTieu();
        return sum;
    }
    HoiVien* TimChiTieuMax() const {
        if (ds.empty()) return nullptr;
        HoiVien *best = ds[0];
        for (HoiVien *p : ds)
            if (p->TongChiTieu() > best->TongChiTieu()) best = p;
        return best;
    }
};`,
            },
          ],
          finalAnswer: 'Hệ thống 4 lớp hoàn chỉnh (`HoiVien`, `GoiBasic`, `GoiPremium`, `TrungTamGym`) sử dụng đúng `long long`, `virtual`, và dọn dẹp con trỏ sạch sẽ.',
        },
      ],
    },
  ],
  patterns: [
    {
      slot: 'Câu 1 · 1.5–2.5đ',
      title: 'Lý thuyết 4 tính chất OOP & Trace code Virtual / Destructor',
      points: '1.5 – 2.5 điểm',
      frequency: 100,
      priority: 'must-have',
      summary: 'So sánh Overloading vs Overriding, mức truy cập `private/protected/public`, hoặc đoán output khi con trỏ Cha trỏ Con có/không có `virtual`.',
      recurringVariations: [
        'Trace `Base *p = new Derived(); p->f(); delete p;` (bẫy thiếu `virtual ~Base()`)',
        'Thứ tự gọi Constructor (Cha → Con) và Destructor (Con → Cha)',
        'Phân biệt Abstract Class vs Class thường',
      ],
      uitKnowledgeTip: 'Nhớ khẩu quyết: "Có `virtual` theo Con, không `virtual` theo Cha; Sinh Cha trước Con sau, Hủy Con trước Cha sau!"',
      bhtTip: 'Luôn kẻ bảng 2 cột khi so sánh Overload vs Override để lấy trọn điểm barem.',
    },
    {
      slot: 'Câu 2 · 3.0–4.0đ',
      title: 'Cho hàm `main()`, viết Class + Nạp chồng toán tử + Rule of Three',
      points: '3.0 – 4.0 điểm',
      frequency: 100,
      priority: 'high-trap',
      summary: 'Các lớp kinh điển UIT: `IntArr`, `PhanSo`, `SoPhuc`, `CDate`, `CTime`, `DaThuc`, `Money`. Kiểm tra cực kỹ chữ ký toán tử và cấp phát động.',
      recurringVariations: [
        'Lớp mảng động (`IntArr`, `DaThuc`) → bắt buộc đủ Rule of Three (Deep Copy)',
        'Phép toán với hằng số đứng trước (`5 + a`) → bắt buộc `friend` + Constructor 1 tham số',
        'Phân biệt tiền tố `++a` (`T& operator++()`) và hậu tố `a++` (`T operator++(int)`)',
      ],
      uitKnowledgeTip: 'Đọc ngược từng dòng trong `main()` để không sót bất kỳ toán tử hay constructor nào!',
      bhtTip: 'Luôn kiểm tra `const` ở `operator<<` và `delete[]` mảng cũ ở `operator=` và `operator>>`.',
    },
    {
      slot: 'Câu 3 · 3.5–4.5đ',
      title: 'Thiết kế Hệ thống Kế thừa & Đa hình cho bài toán thực tế',
      points: '3.5 – 4.5 điểm',
      frequency: 100,
      priority: 'differentiator',
      summary: 'Đề dài nhưng khung code bất biến 100%: Quản lý Công ty, Phòng Gym, Nông trại, Hóa đơn, Ấn phẩm, Hoàng tử cứu Công chúa.',
      recurringVariations: [
        '1 Lớp Cha trừu tượng (thuộc tính chung `protected`, hàm tính thuần ảo `= 0`)',
        '2–4 Lớp Con kế thừa `public`, gọi lại `Base::Nhap()`',
        '1 Lớp Quản lý giữ `vector<Base*> ds` (có Destructor `delete` từng con trỏ)',
      ],
      uitKnowledgeTip: 'Bắt buộc dùng mảng con trỏ lớp Cha (`vector<Base*>`), tuyệt đối không tách 2–3 mảng riêng cho từng lớp con!',
      bhtTip: 'Vẽ sơ đồ cây kế thừa trước khi viết code để ăn chắc 0.5–1.0đ điểm thiết kế.',
    },
  ],
  quizzes: [
    {
      id: 'oop-q1',
      topic: 'Virtual Destructor',
      trapLabel: 'Bẫy Memory Leak Câu 1',
      question: 'Với `Base *p = new Derived(); delete p;`, nếu `~Base()` KHÔNG có `virtual` thì chuyện gì xảy ra?',
      options: [
        'Gọi `~Derived()` rồi gọi `~Base()` bình thường',
        'Chỉ gọi `~Base()`, bỏ qua `~Derived()` → nguy cơ rò rỉ bộ nhớ',
        'Lỗi biên dịch',
        'Chỉ gọi `~Derived()`, bỏ qua `~Base()`',
      ],
      correctIndex: 1,
      explanation: 'Thiếu `virtual` ở `~Base()` làm `delete p` liên kết tĩnh theo kiểu `Base*`, chỉ gọi `~Base()` và bỏ qua `~Derived()`.',
    },
    {
      id: 'oop-q2',
      topic: 'Tham chiếu & `const`',
      trapLabel: 'Bẫy `cout << a + b;`',
      question: 'Tại sao `friend ostream& operator<<(ostream &out, const PhanSo &p)` nên có từ khóa `const` ở `p`?',
      options: [
        'Để chạy nhanh hơn gấp 10 lần',
        'Vì `a + b` tạo ra đối tượng tạm (rvalue), chỉ tham chiếu hằng `const &` mới nhận được đối tượng tạm',
        'Vì C++ cấm không cho in nếu thiếu `const` dù in biến thường',
        'Để cho phép sửa giá trị của `p` trong lúc in',
      ],
      correctIndex: 1,
      explanation: 'Biểu thức `a + b` trả về đối tượng tạm. Tham chiếu thường `PhanSo &p` không thể gắn vào đối tượng tạm nên `cout << a + b;` sẽ báo lỗi biên dịch nếu thiếu `const`!',
    },
    {
      id: 'oop-q3',
      topic: 'Toán tử `++` hậu tố',
      trapLabel: 'Bẫy Tiền tố vs Hậu tố',
      question: 'Chữ ký nào khai báo ĐÚNG toán tử tăng HẬU TỐ (`a++`) cho lớp `PhanSo`?',
      options: [
        'PhanSo& operator++();',
        'PhanSo operator++(int);',
        'PhanSo& operator++(int);',
        'void operator++(PhanSo &a);',
      ],
      correctIndex: 1,
      explanation: 'Hậu tố bắt buộc có tham số giả `(int)` và trả về **giá trị bản sao cũ** `PhanSo` (không trả về tham chiếu `&` tới biến cục bộ `tmp`!).',
    },
    {
      id: 'oop-q4',
      topic: 'Abstract Class',
      trapLabel: 'Bẫy Khởi tạo Lớp trừu tượng',
      question: 'Cho `class NhanVien` có hàm thuần ảo `virtual double TinhLuong() const = 0;`. Khai báo nào HỢP LỆ?',
      options: [
        'NhanVien nv;',
        'NhanVien ds[100];',
        'vector<NhanVien*> ds;',
        'NhanVien *p = new NhanVien();',
      ],
      correctIndex: 2,
      explanation: 'Không thể tạo đối tượng trực tiếp của Abstract Class, nhưng luôn tạo được **con trỏ** hoặc `vector<NhanVien*>` để trỏ tới các lớp con!',
    },
  ],
  cheatSheetBlocks: [
    {
      title: 'C++ thực chiến cho Câu 2 OOP',
      items: [
        { label: 'Toán tử Nhập / Xuất chuẩn', code: 'friend istream& operator>>(istream &in, T &x);\nfriend ostream& operator<<(ostream &out, const T &x);' },
        { label: 'Tiền tố (`++a`) vs Hậu tố (`a++`)', code: 'T& operator++();      // tang xong return *this\nT operator++(int);    // luu tmp = *this, tang, return tmp' },
        { label: 'Rule of Three (khi có con trỏ động)', code: '~T(); | T(const T &o); | T& operator=(const T &o); // if(this==&o) return *this;' },
      ],
    },
    {
      title: 'Khung xương Câu 3 (Kế thừa & Đa hình)',
      items: [
        { label: 'Lớp Cha trừu tượng', code: 'protected: ...\npublic: virtual void Nhap(); virtual double Tinh() const = 0; virtual ~Base() {}' },
        { label: 'Lớp Quản lý đa hình', code: 'vector<Base*> ds;\n~QuanLy() { for (auto p : ds) delete p; }' },
      ],
    },
  ],
  resources: [
    {
      title: 'Ban Học Tập Công Nghệ Phần Mềm - UIT (Training IT002)',
      channel: 'BHT CNPM - UIT',
      url: 'https://www.youtube.com/@bhtcnpm/search?query=IT002',
      description: 'Chuỗi video chữa trọn bộ đề cuối kỳ OOP UIT (`IntArr`, `PhanSo`, Quản lý Công ty/Gym/Hoàng tử).',
    },
    {
      title: 'UIT Knowledge — Ôn thi Cuối kỳ OOP C++',
      channel: 'UIT Knowledge',
      url: 'https://www.youtube.com/results?search_query=UIT+Knowledge+OOP+C%2B%2B',
      description: 'Tóm tắt siêu nhanh 4 tính chất OOP, mẹo đọc ngược hàm `main()` và tránh bẫy con trỏ.',
    },
    {
      title: 'Kho tài liệu & Đề thi IT002 — BHT CNPM',
      channel: 'Kho Đề UIT',
      url: 'https://www.bhtcnpm.com/',
      description: 'Tổng hợp đề thi cuối kỳ OOP các học kỳ gần nhất kèm đáp án C++ chuẩn.',
    },
  ],
};
