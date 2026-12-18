import { CppForOopTopic } from '@/types/course';

export const CPP_FOR_OOP_TOPICS: CppForOopTopic[] = [
  {
    id: 'ref-vs-val',
    number: '01',
    title: 'Tham chiếu (`&`) và Tham trị — Tại sao `operator>>` bắt buộc có 2 dấu `&`?',
    whereInOopExam: 'Câu 2 mọi đề OOP: `operator>>`, `operator<<`, Copy Constructor, `operator=`, `operator+`',
    coreIdea:
      'Trong C++, nếu truyền `PhanSo p` (không có `&`), máy sẽ **tạo 1 bản copy mới** rồi sửa trên bản copy đó — đối tượng thật ở `main()` không hề thay đổi! Gắn `&` (tham chiếu) biến tham số thành **bí danh trỏ thẳng vào đối tượng gốc**, vừa sửa được dữ liệu gốc vừa không tốn công copy mảng lớn.',
    syntaxAnatomy: [
      {
        symbol: 'istream &in',
        meaning: 'Tham chiếu tới luồng nhập (`cin`)',
        whyNeeded: 'Đối tượng `cin` KHÔNG cho phép copy trong C++, nên bắt buộc truyền `&in` và trả về `istream&` để viết nối tiếp `cin >> a >> b;`.',
      },
      {
        symbol: 'PhanSo &p',
        meaning: 'Tham chiếu KHÔNG `const` tới đối tượng cần nhập',
        whyNeeded: 'Ta cần ghi giá trị mới vào `p.tu`, `p.mau` nên bắt buộc có `&` (không có `&` thì nhập xong ngoài `main()` vẫn là rác!).',
      },
      {
        symbol: 'const PhanSo &p',
        meaning: 'Tham chiếu HẰNG (chỉ đọc, không sửa)',
        whyNeeded: 'Dùng trong `operator<<`, `operator+`, Copy Constructor để (1) không copy thừa, (2) in được biểu thức tạm như `cout << a + b;`!',
      },
    ],
    wrongVsRight: {
      wrongTitle: 'Sai kinh điển (rất hay bị trừ điểm hoặc lỗi biên dịch)',
      wrongCode: `// SAI 1: Thieu & o p -> nhap xong a trong main() KHONG DOI!
friend istream& operator>>(istream &in, PhanSo p) {
    in >> p.tu >> p.mau;
    return in;
}
// SAI 2: Thieu const o operator<< -> cout << a + b; BAO LOI!
friend ostream& operator<<(ostream &out, PhanSo &p) {
    out << p.tu << "/" << p.mau;
    return out;
}`,
      wrongWhy: '`a + b` tạo ra một đối tượng tạm (rvalue), C++ CẤM gắn tham chiếu thường `PhanSo &p` vào đối tượng tạm — phải là `const PhanSo &p`!',
      rightTitle: 'Chuẩn mực 10/10 điểm UIT',
      rightCode: `friend istream& operator>>(istream &in, PhanSo &p) {
    in >> p.tu >> p.mau;
    return in;
}
friend ostream& operator<<(ostream &out, const PhanSo &p) {
    out << p.tu << "/" << p.mau;
    return out;
}`,
      rightWhy: 'Nhập có `&` không `const`; Xuất có `const` và `&`; cả hai trả về `istream&` / `ostream&` để nối chuỗi `cin >> a >> b; cout << a << b;`.',
    },
    realExamExample: {
      context: 'Khi trong `main()` đề viết: `cin >> a >> b; cout << a + b;`',
      code: `PhanSo operator+(const PhanSo &other) const {
    return PhanSo(tu * other.mau + other.tu * mau, mau * other.mau);
}`,
      lineByLine: [
        { line: 'const PhanSo &other', explain: 'Nhận phân số bên phải dấu `+` bằng tham chiếu hằng — nhanh và không làm hỏng `other`.' },
        { line: ') const {', explain: 'Từ khóa `const` ở cuối hàm cam kết phép cộng KHÔNG sửa đối tượng bên trái (`this`).' },
        { line: 'return PhanSo(...);', explain: 'Trả về một đối tượng `PhanSo` mới (trả về GIÁ TRỊ, KHÔNG trả về `&` vì đây là đối tượng tạm tạo mới).' },
      ],
    },
    channelTip: 'Mẹo UIT Knowledge: Nhớ câu thần chú Câu 2 — "Nhập (`>>`) có `&` không `const`, Xuất (`<<`) có `const` có `&`, Cộng (`+`) trả về đối tượng mới không `&`!"',
  },
  {
    id: 'pointer-arrow-dot',
    number: '02',
    title: 'Con trỏ `*`, Mũi tên `->` vs Dấu chấm `.` — Linh hồn của Câu 3 Đa hình',
    whereInOopExam: 'Câu 3 mọi đề OOP: `NhanVien *p = new NVVanPhong(); p->Nhap(); ds[i]->TinhLuong();`',
    coreIdea:
      'Trong C++, **Đa hình (Polymorphism)** CHỈ hoạt động khi bạn gọi hàm qua **con trỏ lớp Cha (`Base*`)** hoặc tham chiếu lớp Cha (`Base&`). Nếu bạn dùng đối tượng thường (`Base x`), gọi hàm bằng dấu chấm `.`; nếu bạn dùng con trỏ (`Base *p`), gọi hàm bằng dấu mũi tên `->`.',
    syntaxAnatomy: [
      {
        symbol: 'NhanVien *p',
        meaning: 'Khai báo con trỏ kiểu lớp Cha (`NhanVien`)',
        whyNeeded: 'Con trỏ lớp Cha có thể trỏ tới BẤT KỲ đối tượng lớp Con nào kế thừa `public` từ nó (`NVVanPhong`, `NVSanXuat`).',
      },
      {
        symbol: 'new NVVanPhong()',
        meaning: 'Cấp phát 1 đối tượng `NVVanPhong` trên vùng nhớ Heap và trả về địa chỉ',
        whyNeeded: 'Giúp đối tượng sống lâu dài sau khi thoát vòng lặp `for`, lưu địa chỉ của nó vào mảng `ds`.',
      },
      {
        symbol: 'p->TinhLuong()',
        meaning: 'Truy cập phương thức thông qua con trỏ (viết gọn của `(*p).TinhLuong()`)',
        whyNeeded: 'Vì `p` là địa chỉ, KHÔNG dùng `p.TinhLuong()` được — bắt buộc dùng mũi tên `->`!',
      },
    ],
    wrongVsRight: {
      wrongTitle: 'Sai cực nặng (mất sạch điểm Đa hình Câu 3)',
      wrongCode: `// SAI 1: Mang doi tuong Abstract Class -> LOI BIEN DICH!
NhanVien ds[100];

// SAI 2: Dung dau cham voi con tro -> LOI BIEN DICH!
NhanVien *p = new NVVanPhong();
p.Nhap();`,
      wrongWhy: '`NhanVien` là lớp trừu tượng (có `= 0`) nên không thể tạo đối tượng trực tiếp `ds[100]`, và `p` là con trỏ phải dùng `->`.',
      rightTitle: 'Chuẩn Đa hình UIT (ăn trọn điểm Câu 3)',
      rightCode: `vector<NhanVien*> ds;
NhanVien *p = new NVVanPhong();
p->Nhap();
ds.push_back(p);
// Khi tinh tong:
for (int i = 0; i < ds.size(); i++) {
    tong += ds[i]->TinhLuong();
}`,
      rightWhy: '`ds` là mảng các CON TRỎ `NhanVien*`. `ds[i]` là một con trỏ nên gọi `ds[i]->TinhLuong()` sẽ tự động kích hoạt đa hình đúng theo loại nhân viên thực tế!',
    },
    realExamExample: {
      context: 'Duyệt danh sách hỗn hợp nhiều loại đối tượng và giải phóng bộ nhớ',
      code: `~CongTy() {
    for (int i = 0; i < ds.size(); i++) {
        delete ds[i];
    }
}`,
      lineByLine: [
        { line: '~CongTy()', explain: 'Hàm hủy của lớp Quản lý, tự động chạy khi kết thúc `main()`.' },
        { line: 'delete ds[i];', explain: 'Mỗi phần tử trong `ds` từng được tạo bằng `new`, nên phải `delete` từng con trỏ để không rò rỉ RAM (Memory Leak).' },
      ],
    },
    channelTip: 'BHT CNPM nhắc: Cứ hễ khai báo có dấu `*` (`NhanVien *p`, `vector<NhanVien*> ds`) → khi gọi hàm LUÔN dùng `->`; không có `*` → dùng `.`!',
  },
  {
    id: 'dynamic-memory-rule-of-3',
    number: '03',
    title: 'Cấp phát động (`new[]` / `delete[]`) & Bộ Ba Quyền Lực (Rule of Three)',
    whereInOopExam: 'Câu 2 các đề có mảng động: `IntArr`, `DaThuc`, `MaTran`, `CString`',
    coreIdea:
      'Khi một class có thuộc tính là con trỏ trỏ tới mảng động (ví dụ `int *values;`), nếu bạn KHÔNG tự viết Copy Constructor và `operator=`, C++ sẽ tự copy **địa chỉ con trỏ** (Shallow Copy) khiến 2 đối tượng dùng chung 1 mảng → sửa bên này hỏng bên kia và khi hủy bị crash (Double Free)!',
    syntaxAnatomy: [
      {
        symbol: 'new int[n]',
        meaning: 'Xin hệ điều hành 1 mảng gồm `n` số nguyên trên Heap',
        whyNeeded: 'Khi lúc viết class chưa biết mảng có bao nhiêu phần tử (`n` do người dùng nhập lúc chạy).',
      },
      {
        symbol: 'delete[] values;',
        meaning: 'Trả lại mảng động về cho hệ điều hành (có cặp ngoặc vuông `[]`!)',
        whyNeeded: 'Bắt buộc đặt trong `~Class()`, trước khi cấp phát lại trong `operator=`, và trong `operator>>`.',
      },
      {
        symbol: 'if (this == &other) return *this;',
        meaning: 'Chống tự gán (`a = a`) trong `operator=`',
        whyNeeded: 'Nếu không kiểm tra, dòng `delete[] values;` kế tiếp sẽ tự xóa sạch dữ liệu của chính `a` trước khi copy!',
      },
    ],
    wrongVsRight: {
      wrongTitle: 'Sai Shallow Copy (gây lỗi crash chương trình)',
      wrongCode: `IntArr(const IntArr &other) {
    count = other.count;
    values = other.values; // NGUY HIEM: 2 bien tro chung 1 vung nho!
}`,
      wrongWhy: 'Khi kết thúc hàm, cả 2 đối tượng cùng gọi `delete[] values` trên CÙNG 1 địa chỉ → lỗi Double Free!',
      rightTitle: 'Đúng Deep Copy (Cấp phát vùng nhớ mới rồi copy từng phần tử)',
      rightCode: `IntArr(const IntArr &other) {
    count = other.count;
    values = (count > 0) ? new int[count] : nullptr;
    for (int i = 0; i < count; i++) {
        values[i] = other.values[i];
    }
}`,
      rightWhy: 'Mỗi đối tượng sở hữu 1 mảng độc lập trên Heap, chỉnh sửa hay hủy hoàn toàn an toàn.',
    },
    realExamExample: {
      context: 'Hàm `operator=` chuẩn 4 bước của BHT CNPM - UIT',
      code: `IntArr& operator=(const IntArr &other) {
    if (this == &other) return *this;   // B1: Chong tu gan
    delete[] values;                    // B2: Xoa mang cu
    count = other.count;
    values = (count > 0) ? new int[count] : nullptr;
    for (int i = 0; i < count; i++)     // B3: Cap phat & copy
        values[i] = other.values[i];
    return *this;                       // B4: Tra ve chinh no
}`,
      lineByLine: [
        { line: 'IntArr& operator=', explain: 'Trả về tham chiếu `IntArr&` để hỗ trợ gán liên tiếp `a = b = c;`.' },
        { line: 'if (this == &other)', explain: '`this` là địa chỉ đối tượng hiện tại, `&other` là địa chỉ đối tượng bên phải dấu `=`.' },
        { line: 'delete[] values;', explain: 'Giải phóng mảng cũ đang có của `this` tránh rò rỉ bộ nhớ.' },
        { line: 'return *this;', explain: '`this` là con trỏ, nên `*this` là chính đối tượng hiện tại.' },
      ],
    },
    channelTip: 'UIT Knowledge nhấn mạnh: Nhìn đề Câu 2 thấy chữ "mảng động / con trỏ" → phản xạ ngay viết đủ 3 hàm: `~Class()`, Copy Constructor, `operator=`.',
  },
  {
    id: 'cin-ignore-string',
    number: '04',
    title: 'Chống trôi chuỗi `cin.ignore()` & Nhập chuỗi có dấu cách `getline`',
    whereInOopExam: 'Câu 3 mọi đề OOP khi nhập `hoTen`, `maNV`, `tenSanPham` xen kẽ với nhập số (`int`, `double`)',
    coreIdea:
      'Khi bạn nhập số bằng `cin >> loai;` rồi nhấn Enter, số được lấy đi nhưng ký tự xuống dòng `\\n` vẫn nằm kẹt trong bộ đệm bàn phím! Nếu dòng tiếp theo là `getline(cin, hoTen);`, nó sẽ đọc ngay ký tự `\\n` kẹt đó và cho `hoTen = ""` (trôi lệnh)!',
    syntaxAnatomy: [
      {
        symbol: 'cin >> n;',
        meaning: 'Đọc số, bỏ qua khoảng trắng phía trước nhưng ĐỂ LẠI `\\n` phía sau',
        whyNeeded: 'Nguyên nhân chính gây trôi `getline` ở dòng ngay sau.',
      },
      {
        symbol: 'cin.ignore();',
        meaning: 'Xóa bỏ 1 ký tự (`\\n`) đang nằm đầu bộ đệm bàn phím',
        whyNeeded: 'Đặt ngay TRƯỚC `getline(cin, hoTen)` khi lệnh nhập liền trước đó là `cin >>`.',
      },
      {
        symbol: 'getline(cin, hoTen);',
        meaning: 'Đọc cả dòng chuỗi có chứa dấu cách (VD: "Nguyen Van A")',
        whyNeeded: '`cin >> hoTen` sẽ dừng ngay ở dấu cách đầu tiên và chỉ đọc được chữ "Nguyen"!',
      },
    ],
    wrongVsRight: {
      wrongTitle: 'Sai: Bị trôi `hoTen` hoặc đứt chuỗi ở dấu cách',
      wrongCode: `cin >> loai;
getline(cin, hoTen); // hoTen bi rong vi dinh \\n tu cin >> loai!`,
      wrongWhy: 'Ký tự Enter sau khi nhập `loai` làm `getline` kết thúc ngay lập tức.',
      rightTitle: 'Đúng: Dọn bộ đệm trước `getline`',
      rightCode: `cin >> loai;
cin.ignore();        // Xoa ky tu \\n con sot
getline(cin, hoTen); // Doc tron ven "Nguyen Van A"`,
      rightWhy: 'Lưu ý: Nếu có 2 `getline` liên tiếp (`getline(cin, hoTen); getline(cin, diaChi);`), KHÔNG đặt `cin.ignore()` ở giữa vì `getline` đã tự nuốt `\\n` rồi!',
    },
    realExamExample: {
      context: 'Hàm `Nhap()` kinh điển trong Lớp Cha `NhanVien` (Câu 3)',
      code: `virtual void Nhap() {
    cin.ignore();
    cout << "Ho ten: ";
    getline(cin, hoTen);
    cout << "Ngay sinh: ";
    getline(cin, ngaySinh);
}`,
      lineByLine: [
        { line: 'cin.ignore();', explain: 'Xóa `\\n` sau lệnh `cin >> loai;` ở bên ngoài lớp Quản lý.' },
        { line: 'getline(cin, hoTen);', explain: 'Đọc họ tên đầy đủ có khoảng trắng (và tự tiêu thụ `\\n` cuối dòng).' },
        { line: 'getline(cin, ngaySinh);', explain: 'Đọc tiếp ngày sinh — KHÔNG cần `cin.ignore()` ở giữa 2 lệnh `getline`!' },
      ],
    },
    channelTip: 'BHT CNPM nhắc: Chỉ dùng `cin.ignore()` khi chuyển từ `cin >>` sang `getline(...)`. Giữa hai lệnh `getline` liên tiếp thì KHÔNG dùng!',
  },
  {
    id: 'virtual-override-protected',
    number: '05',
    title: 'Bộ tứ Kế thừa & Đa hình: `protected`, `virtual`, `= 0`, và `virtual ~Base()`',
    whereInOopExam: '100% Câu 1 (Lý thuyết/Trace) và Câu 3 (Thiết kế hệ thống)',
    coreIdea:
      'Để lớp Con dùng được thuộc tính của lớp Cha, để con trỏ lớp Cha gọi đúng hàm của lớp Con lúc chạy, và để `delete p` không làm rò rỉ bộ nhớ, C++ dùng đúng 4 từ khóa này.',
    syntaxAnatomy: [
      {
        symbol: 'protected:',
        meaning: 'Riêng tư với bên ngoài (`main`), nhưng LỚP CON được phép truy cập trực tiếp',
        whyNeeded: 'Nếu để `private` ở lớp Cha, lớp Con sẽ không dùng trực tiếp được `hoTen` hay `soThang` mà phải viết getter rất dài khi thi giấy.',
      },
      {
        symbol: 'virtual ... = 0;',
        meaning: 'Hàm thuần ảo (Pure Virtual Function) — biến lớp Cha thành Abstract Class',
        whyNeeded: 'Bắt buộc mọi lớp Con phải tự viết lại công thức tính (`TinhLuong()`, `TinhTien()`), vì lớp Cha chung chung không có công thức cụ thể.',
      },
      {
        symbol: 'Base::Nhap();',
        meaning: 'Gọi lại hàm `Nhap()` của lớp Cha bên trong hàm `Nhap()` của lớp Con',
        whyNeeded: 'Tái sử dụng code nhập thuộc tính chung, không phải viết lại code nhập `hoTen`, `ngaySinh` ở từng lớp Con.',
      },
      {
        symbol: 'virtual ~Base() {}',
        meaning: 'Hàm hủy ảo (Virtual Destructor)',
        whyNeeded: 'Đảm bảo khi chạy `delete ds[i];` (con trỏ Cha trỏ đối tượng Con), máy sẽ gọi `~Con()` TRƯỚC rồi mới gọi `~Cha()`.',
      },
    ],
    wrongVsRight: {
      wrongTitle: 'Sai: Quên `public` kế thừa & quên `virtual`',
      wrongCode: `class NVVanPhong : NhanVien { // Mac dinh la PRIVATE inheritance!
    void Nhap() { ... }
};`,
      wrongWhy: 'Thiếu `public` sau dấu `:` khiến `NhanVien *p = new NVVanPhong();` báo lỗi không chuyển kiểu lên lớp Cha được!',
      rightTitle: 'Đúng chuẩn 100% khung Câu 3 UIT',
      rightCode: `class NVVanPhong : public NhanVien {
private:
    int soNgayLam;
public:
    void Nhap() override {
        NhanVien::Nhap();
        cin >> soNgayLam;
    }
    double TinhLuong() const override {
        return soNgayLam * 100000.0;
    }
};`,
      rightWhy: 'Có `: public NhanVien`, gọi lại `NhanVien::Nhap()` gọn gàng, gắn `override` rõ ràng.',
    },
    realExamExample: {
      context: 'Đoạn code tạo đối tượng con bằng `switch-case` trong Lớp Quản lý',
      code: `NhanVien *p = nullptr;
if (loai == 1) p = new NVVanPhong();
else           p = new NVSanXuat();
p->Nhap();
ds.push_back(p);`,
      lineByLine: [
        { line: 'NhanVien *p = nullptr;', explain: 'Tạo con trỏ lớp Cha rỗng để chuẩn bị hứng đối tượng con.' },
        { line: 'p = new NVVanPhong();', explain: 'Cấp phát đúng loại lớp Con theo lựa chọn người dùng (Upcasting tự động).' },
        { line: 'p->Nhap();', explain: 'Nhờ `virtual void Nhap()` ở lớp Cha, câu lệnh này tự động gọi đúng hàm `Nhap()` của lớp Con tương ứng!' },
      ],
    },
    channelTip: 'UIT Knowledge: Thuộc đúng 5 dòng `NhanVien *p = ...; p->Nhap(); ds.push_back(p);` là bạn cân được MỌI bài Câu 3 (Công ty, Gym, Nông trại, Cửa hàng, Hoàng tử)!',
  },
  {
    id: 'operator-prefix-postfix-friend',
    number: '06',
    title: 'Toán tử `friend`, `++a` (tiền tố) vs `a++` (hậu tố) & Constructor chuyển kiểu',
    whereInOopExam: 'Câu 2 các đề `PhanSo`, `SoPhuc`, `CDate`, `CTime`, `Money`',
    coreIdea:
      'Trong `main()` đề hay thử thách 2 bẫy: viết `5 + a` (số nguyên đứng bên TRÁI đối tượng) và phân biệt `++a` với `a++`. Hiểu đúng 2 quy tắc C++ dưới đây là bạn không bao giờ bí Câu 2.',
    syntaxAnatomy: [
      {
        symbol: 'friend PhanSo operator+(const PhanSo &a, const PhanSo &b)',
        meaning: 'Hàm bạn nhận ĐỦ 2 toán hạng (trái & phải)',
        whyNeeded: 'Khi kết hợp constructor `PhanSo(int t = 0, int m = 1)`, biểu thức `5 + p` sẽ tự động ép `5` thành `PhanSo(5, 1)` rồi cộng bình thường! (Nếu viết thành hàm thành viên `p.operator+(5)` thì chỉ tính được `p + 5`, còn `5 + p` sẽ LỖI!).',
      },
      {
        symbol: 'CTime& operator++()',
        meaning: 'Toán tử tăng TIỀN TỐ (`++t`)',
        whyNeeded: 'Tăng giá trị đối tượng trước rồi trả về chính nó (`return *this;`).',
      },
      {
        symbol: 'CTime operator++(int)',
        meaning: 'Toán tử tăng HẬU TỐ (`t++`) — có tham số giả `int`',
        whyNeeded: 'C++ quy ước thêm chữ `int` vào ngoặc để phân biệt với tiền tố. Ta lưu bản cũ `CTime tmp = *this;`, tăng đối tượng hiện tại, rồi `return tmp;`.',
      },
    ],
    wrongVsRight: {
      wrongTitle: 'Sai: Dùng hàm thành viên cho `5 + p` hoặc quên lưu bản cũ ở `p++`',
      wrongCode: `// Chi chay duoc p + 5, gap 5 + p la LOI BIEN DICH!
PhanSo operator+(const PhanSo &b) const { ... }

// SAI hau to: tra ve tham chieu toi bien cuc bo tmp (se bi huy ngay!)
PhanSo& operator++(int) { PhanSo tmp = *this; ... return tmp; }`,
      wrongWhy: 'Hàm thành viên không ép kiểu được toán hạng bên trái (`5`); còn hậu tố trả về `PhanSo&` tới biến cục bộ `tmp` sẽ gây Dangling Reference!',
      rightTitle: 'Đúng chuẩn ăn trọn điểm Câu 2',
      rightCode: `// Chay duoc CA p + 5 LAN 5 + p!
friend PhanSo operator+(const PhanSo &a, const PhanSo &b) {
    return PhanSo(a.tu * b.mau + b.tu * a.mau, a.mau * b.mau);
}
// Hau to tra ve GIA TRI (khong co &)
PhanSo operator++(int) {
    PhanSo tmp = *this;
    tu += mau;
    return tmp;
}`,
      rightWhy: 'Hàm `friend` hỗ trợ ép kiểu cả 2 vế; hậu tố trả về bản copy `tmp` an toàn.',
    },
    realExamExample: {
      context: 'Constructor có tham số mặc định vừa làm 3 nhiệm vụ cùng lúc',
      code: `PhanSo(int t = 0, int m = 1) : tu(t), mau(m) {
    if (mau == 0) mau = 1;
}`,
      lineByLine: [
        { line: 'int t = 0, int m = 1', explain: '1 hàm duy nhất thay cho 3 constructor: `PhanSo()` → `0/1`, `PhanSo(5)` → `5/1` (ép kiểu từ `int`!), `PhanSo(3, 4)` → `3/4`.' },
        { line: ': tu(t), mau(m)', explain: 'Member Initializer List — cách khởi tạo thuộc tính chuẩn và nhanh nhất trong C++.' },
      ],
    },
    channelTip: 'Mẹo cực xịn của BHT CNPM: Viết 1 constructor duy nhất `PhanSo(int t = 0, int m = 1)` là khỏi phải viết lặp 3 hàm khởi tạo khác nhau trên giấy thi!',
  },
];
