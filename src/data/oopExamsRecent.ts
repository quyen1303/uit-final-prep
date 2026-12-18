import { FullExamPaper } from '@/types/course';

export const oopExamsRecent: FullExamPaper[] = [
  // ===================== 2025-2026 HK2 (ĐỀ 2) =====================
  {
    id: 'oop-2526-hk2-d2',
    title: 'Đề thi Cuối HK2 (2025–2026) — Đề 2 (HCN & Diệp Phàm Tu Tiên)',
    academicYear: '2025–2026 · HK2 (Đề 2)',
    semesterLabel: 'File gốc: 2025-2026 HK2 (2).docx · 90 phút',
    durationMinutes: 90,
    openBook: false,
    openBookText: 'Không sử dụng tài liệu',
    overviewNote:
      'Đề mới nhất của Khoa CNPM — UIT! Câu 1 chọn 1a/1b; Câu 2 xây dựng lớp `HCN` kiểm tra tọa độ hợp lệ & nạp chồng `operator>`; Câu 3 cực cuốn: mô phỏng Tu sĩ Diệp Phàm (Trúc Cơ/Kết Đan/Nguyên Anh + Kỹ năng Thông Thường/Ma Pháp + DPS + Top 2 + giết Boss 4000 máu).',
    questions: [
      {
        id: 'oop-2526-hk2-c1',
        number: 'Câu 1',
        points: '2.0 điểm',
        topicTag: 'Chọn 1a (So sánh Overload vs Override) hoặc 1b (Toán tử `>>` vs `<<`)',
        frequencyBadge: '100% ra thi',
        statement:
          'Sinh viên chọn câu **1a** hoặc **1b** để làm bài:\n- **1a.** So sánh **overload** và **override** trong lập trình hướng đối tượng về mục đích, điều kiện sử dụng, và tính đa hình. *(2.0đ)*\n- **1b.** Trình bày sự giống nhau và khác nhau giữa toán tử **`>>`** (dùng với `istream`) và **`<<`** (dùng với `ostream`) trong C++. *(2.0đ)*',
        readProblemGuide: {
          keywords: ['Overload vs Override', 'mục đích / điều kiện / đa hình', 'istream >> vs ostream <<'],
          firstThought: 'Cả 2 câu đều là câu "tủ" ăn trọn 2.0đ! Trong bài giải dưới đây trình bày chuẩn cả 1a lẫn 1b để bạn ôn câu nào cũng nắm chắc 100%.',
          bhtPresentationRule: 'Kẻ bảng so sánh rõ từng tiêu chí theo đúng đề hỏi (Mục đích · Điều kiện · Tính đa hình) — tuyệt đối không viết 1 đoạn văn dính chùm!',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Đáp án chuẩn ý 1a: So sánh Overload vs Override (3 tiêu chí)',
            thoughtProcess: 'Bám sát đúng 3 tiêu chí đề yêu cầu: Mục đích, Điều kiện sử dụng, Tính đa hình.',
            explanation:
              '- **Mục đích:**\n  - *Overload (Nạp chồng):* Dùng **cùng một tên hàm** cho nhiều tác vụ tương tự nhau với kiểu/số lượng đầu vào khác nhau (VD: `add(int, int)` và `add(double, double)`).\n  - *Override (Ghi đè):* Cho phép **lớp con định nghĩa lại hành vi cụ thể** cho phương thức đã khai báo ở lớp cha (VD: `SkillThuong::tinhDPS()` vs `SkillMaPhap::tinhDPS()`).\n- **Điều kiện sử dụng:**\n  - *Overload:* Nằm trong **cùng 1 phạm vi (cùng lớp)**, cùng tên, **khác danh sách tham số** (khác số lượng hoặc kiểu). Không phụ thuộc kiểu trả về.\n  - *Override:* Bắt buộc có quan hệ **kế thừa** (Cha–Con), hàm ở Cha phải có `virtual`, hàm ở Con phải **trùng hoàn toàn tên, danh sách tham số** và tương thích kiểu trả về.\n- **Tính đa hình:**\n  - *Overload:* **Đa hình tĩnh (Compile-time)** — trình biên dịch quyết định hàm được gọi lúc biên dịch.\n  - *Override:* **Đa hình động (Run-time)** — quyết định gọi hàm của lớp nào lúc chạy thông qua con trỏ/tham chiếu lớp Cha (`Base*`).',
          },
          {
            stepNumber: 'Bước 2',
            title: 'Đáp án chuẩn ý 1b: Giống và khác nhau giữa `>>` (`istream`) và `<<` (`ostream`)',
            thoughtProcess: 'Gắn trực tiếp với kiến thức C++ thực chiến ở Câu 2 để nhớ sâu bản chất!',
            explanation:
              '- **Giống nhau:**\n  - Đều là toán tử hai ngôi thực hiện nhập/xuất dữ liệu cho đối tượng qua luồng (stream).\n  - Đều phải nạp chồng bằng **hàm ngoài / hàm bạn (`friend`)** vì toán hạng bên trái là `istream`/`ostream`, không phải lớp người dùng tự định nghĩa.\n  - Đều trả về **tham chiếu luồng** (`istream&` / `ostream&`) để hỗ trợ gọi nối tiếp (`cin >> a >> b;`, `cout << a << b;`).\n- **Khác nhau:**\n  - **Luồng làm việc:** `>>` dùng `istream` (đọc dữ liệu từ bàn phím/file vào đối tượng); `<<` dùng `ostream` (ghi dữ liệu từ đối tượng ra màn hình/file).\n  - **Tính thay đổi đối tượng (`const`):** `operator>>` **THAY ĐỔI** giá trị thuộc tính của đối tượng nên tham số thứ 2 là tham chiếu **KHÔNG `const`** (`T &obj`); ngược lại `operator<<` chỉ **ĐỌC** để in nên tham số thứ 2 nên là tham chiếu hằng **`const T &obj`** (giúp in được cả biểu thức tạm như `cout << a + b;`).',
          },
        ],
        finalAnswer: 'Trình bày đủ 3 tiêu chí cho 1a hoặc đủ Giống/Khác (nhấn mạnh `friend`, trả về `&`, và `const` ở tham số) cho 1b để ăn trọn 2.0đ.',
      },
      {
        id: 'oop-2526-hk2-c2',
        number: 'Câu 2',
        points: '3.0 điểm',
        topicTag: 'Xây dựng lớp `HCN` (Hình Chữ Nhật) kiểm tra hợp lệ & nạp chồng `operator>`',
        frequencyBadge: '100% ra thi',
        statement:
          'Xây dựng các thuộc tính và phương thức thuộc lớp `HCN` (Hình Chữ Nhật) để biểu diễn hình chữ nhật sao cho đoạn chương trình sau hoạt động đúng *(sinh viên chỉ cần viết định nghĩa lớp)*:',
        statementCode: `int main() {
    HCN hcn1; // hinh chu nhat mac dinh co toa do goc tren ben trai la (0, 1) va goc duoi ben phai la (1, 0)
    HCN hcn2(1, 2, 3, 0); // goc tren ben trai (1, 2) va goc duoi ben phai (3, 0)
    HCN hcn3(1, 2, 3, 4); // toa do khong hop le, xuat ra thong bao
    if (hcn1 > hcn2) cout << "HCN1 lon hon HCN2";
    else cout << "HCN1 nho hon HCN2";
    // hcn1 so sanh dien tich voi hcn2
    return 0;
}`,
        readProblemGuide: {
          keywords: ['goc tren ben trai (x1, y1)', 'goc duoi ben phai (x2, y2)', 'hcn3(1, 2, 3, 4) khong hop le', 'operator> so sanh dien tich'],
          firstThought:
            'Nhìn ngay ví dụ hợp lệ vs không hợp lệ để rút ra điều kiện toán học: Góc **trên-trái** `(x1, y1)` và góc **dưới-phải** `(x2, y2)` hợp lệ khi và chỉ khi **`x1 < x2` VÀ `y1 > y2`**! Kiểm tra: `(1, 2)` & `(3, 0)` có `1 < 3` và `2 > 0` (đúng!); `(1, 2)` & `(3, 4)` có `2 < 4` (sai → in thông báo!).',
          bhtPresentationRule: 'Khi tạo `hcn3` không hợp lệ, ngoài việc in thông báo lỗi, nên gán về giá trị an toàn (VD `(0, 1, 1, 0)` hoặc `(0, 0, 0, 0)`) để diện tích không bị âm/rác!',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Đọc ngược `main()` → Xác định thuộc tính, 2 Constructor và hàm `DienTich()`',
            thoughtProcess: 'Cần 4 số thực `double x1, y1, x2, y2;` (hoặc 2 `Point`). Diện tích = `(x2 - x1) * (y1 - y2)`.',
            explanation:
              '- `HCN hcn1;` → Constructor mặc định gán `(0, 1)` và `(1, 0)`.\n- `HCN hcn2(1, 2, 3, 0);` & `HCN hcn3(1, 2, 3, 4);` → Constructor 4 tham số kiểm tra `if (x1 >= x2 || y1 <= y2)` thì xuất thông báo `"Toa do khong hop le!"`.',
            code: `class HCN {
private:
    double x1, y1; // goc tren ben trai (top-left)
    double x2, y2; // goc duoi ben phai (bottom-right)
public:
    // Constructor mac dinh: (0, 1) va (1, 0)
    HCN() : x1(0), y1(1), x2(1), y2(0) {}

    // Constructor co tham so kem kiem tra hop le
    HCN(double tx1, double ty1, double tx2, double ty2) {
        if (tx1 < tx2 && ty1 > ty2) {
            x1 = tx1; y1 = ty1;
            x2 = tx2; y2 = ty2;
        } else {
            cout << "Toa do hinh chu nhat khong hop le!" << endl;
            x1 = 0; y1 = 0; x2 = 0; y2 = 0;
        }
    }

    double DienTich() const {
        return (x2 - x1) * (y1 - y2);
    }`,
            codeLineBreakdown: [
              { snippet: 'tx1 < tx2 && ty1 > ty2', meaning: 'Trên hệ trục $Oxy$: điểm bên trái có hoành độ nhỏ hơn (`x1 < x2`), điểm ở trên có tung độ lớn hơn (`y1 > y2`).' },
              { snippet: 'double DienTich() const', meaning: 'Gắn `const` ở cuối để gọi được bên trong `operator>(const HCN &other) const`!' },
            ],
          },
          {
            stepNumber: 'Bước 2',
            title: 'Nạp chồng toán tử so sánh `operator>` theo diện tích',
            thoughtProcess: 'Trong `if (hcn1 > hcn2)`, toán hạng trái là `hcn1` (`this`), toán hạng phải là `hcn2` (`other`) → viết phương thức thành viên `bool operator>(const HCN &other) const` cực gọn!',
            explanation: 'Trả về `this->DienTich() > other.DienTich()`.',
            code: `    bool operator>(const HCN &other) const {
        return this->DienTich() > other.DienTich();
    }
};`,
          },
        ],
        finalAnswer: 'Lớp `HCN` hoàn chỉnh với 2 constructor (kiểm tra `x1 < x2 && y1 > y2`), `DienTich()` và `operator>`.',
        fullCompleteCode: `#include <iostream>
using namespace std;

class HCN {
private:
    double x1, y1; // Goc tren ben trai
    double x2, y2; // Goc duoi ben phai
public:
    HCN() : x1(0), y1(1), x2(1), y2(0) {}

    HCN(double tx1, double ty1, double tx2, double ty2) {
        if (tx1 < tx2 && ty1 > ty2) {
            x1 = tx1; y1 = ty1;
            x2 = tx2; y2 = ty2;
        } else {
            cout << "Toa do hinh chu nhat khong hop le!" << endl;
            x1 = 0; y1 = 0; x2 = 0; y2 = 0;
        }
    }

    double DienTich() const {
        return (x2 - x1) * (y1 - y2);
    }

    bool operator>(const HCN &other) const {
        return this->DienTich() > other.DienTich();
    }
};`,
      },
      {
        id: 'oop-2526-hk2-c3',
        number: 'Câu 3',
        points: '5.0 điểm',
        topicTag: 'Hệ thống Kế thừa & Đa hình: Tu sĩ Diệp Phàm UIT (Cảnh giới · Kỹ năng · DPS · Giết Boss 4000 HP)',
        frequencyBadge: 'Đề thật 2025–2026',
        statement:
          'Diệp Phàm (sinh viên năm 5 UIT học lại OOP 49 lần) bước vào con đường tu tiên. Mỗi **Tu sĩ** có: `hoTen`, **Cảnh giới** (`Trúc Cơ`, `Kết Đan`, `Nguyên Anh`), `MP` tối đa và **danh sách Kỹ năng** (số lượng kỹ năng và MP được sinh ngẫu nhiên theo cảnh giới bằng `rand(x, y)`).\n\nMỗi **Kỹ năng** có thông tin chung: `ten`, `thongTin`, `capKyNang (SL)`, `thoiGianThiTrien (CT)`, `satThuongCoBan (BD)`. Sát thương cuối: $\\text{FD} = \\text{BD} \\times \\text{SL}$. Có 2 loại:\n- **Kỹ năng Thông Thường:** Không tốn MP, không hồi chiêu (`CD = 0`), $0 < \\text{CT} \\le 1$ giây.\n- **Kỹ năng Ma Pháp:** Có thêm `mpTieuHao` và `thoiGianHoiChieu (CD)`.\n\nCông thức sát thương mỗi giây: $$\\text{DPS} = \\frac{\\text{Sát thương cuối (FD)}}{\\text{Thời gian thi triển (CT)} + \\text{Thời gian hồi chiêu (CD)}}$$\n\n**Yêu cầu (5.0 điểm):**\n1. *(1.0đ)* Vẽ sơ đồ kế thừa chi tiết các lớp đối tượng.\n2. *(2.0đ)* Định nghĩa các lớp bằng C++ để nhập/xuất thông tin một Tu sĩ (dùng `rand(x, y)` khi cần).\n3. *(1.0đ)* Cho phép chọn 1 kỹ năng → xuất thông tin kỹ năng (0.5đ) và tính DPS (0.5đ).\n4. *(0.5đ)* Xuất **top 2 kỹ năng có DPS mạnh nhất**.\n5. *(0.5đ)* Với quái vật **4000 máu**, tính thời gian cần thiết để giết nó khi chỉ dùng liên tục kỹ năng mạnh nhất!',
        tableData: {
          caption: 'Bảng thông số Cảnh giới tu luyện (dùng hàm giả định rand(x, y))',
          headers: ['Cảnh giới', 'Số lượng kỹ năng', 'Linh lực tối đa (MP)'],
          rows: [
            ['Trúc Cơ', 'rand(1, 3)', 'rand(1, 100)'],
            ['Kết Đan', 'rand(2, 5)', 'rand(100, 300)'],
            ['Nguyên Anh', 'rand(3, 7)', 'rand(300, 700)'],
          ],
        },
        readProblemGuide: {
          keywords: ['2 cây kế thừa song song: TuSi (Trúc Cơ/Kết Đan/Nguyên Anh) & KyNang (Thông Thường/Ma Pháp)', 'DPS = FD / (CT + CD)', 'Top 2 DPS', 'Boss 4000 HP (chú ý phát đánh cuối!)'],
          firstThought:
            'Đề dài 1.5 trang nhưng tách ra CỰC SẠCH thành **2 cây kế thừa độc lập**:\n1. Cây **`KyNang`** ← `KyNangThuong` (`CD = 0`) & `KyNangMaPhap` (có `mp`, `cd`).\n2. Cây **`TuSi`** (chứa `vector<KyNang*> dsKyNang`) ← `TrucCo`, `KetDan`, `NguyenAnh` (mỗi lớp con chỉ khác khoảng `rand` số kỹ năng & MP ở Constructor!).\nVà chú ý **câu 5 (giết Boss 4000 máu)**: Số lần ra chiêu là $k = \\lceil 4000 / \\text{FD} \\rceil$; phát đánh cuối cùng boss chết ngay khi tung xong `CT` (không cần chờ `CD` sau phát cuối!): $T = (k - 1)(\\text{CT} + \\text{CD}) + \\text{CT}$ (hoặc $4000 / \\text{DPS}$ nếu lấy xấp xỉ tuyến tính — ghi rõ công thức rời rạc là ăn điểm tuyệt đối!).',
          bhtPresentationRule: 'Dùng `virtual double TinhDPS() const = 0;` và `virtual double GetCooldown() const = 0;` ở lớp `KyNang` để xử lý đa hình sạch sẽ!',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Sơ đồ kế thừa 2 cây lớp (Ăn trọn 1.0đ)',
            thoughtProcess: 'Tách rõ quan hệ IS-A (kế thừa) và HAS-A (`TuSi` sở hữu `vector<KyNang*>`).',
            explanation:
              '- **Cây 1 (`KyNang` — Abstract):** `protected: ten, moTa, capSL, castTime, baseDmg` | `public: virtual Nhap(), virtual Xuat(), TinhFD(), virtual GetCooldown() = 0, virtual TinhDPS() = 0, virtual ~KyNang()`.\n  - `KyNangThuong : public KyNang` (`GetCooldown() = 0`, `TinhDPS() = TinhFD() / castTime`).\n  - `KyNangMaPhap : public KyNang` (thêm `mpTieuHao, cooldown`, `TinhDPS() = TinhFD() / (castTime + cooldown)`).\n- **Cây 2 (`TuSi` — Abstract, chứa `vector<KyNang*> dsKyNang`):** `protected: hoTen, soKyNang, maxMP, dsKyNang`.\n  - `TrucCo : public TuSi` (`soKyNang = rand(1,3); maxMP = rand(1,100);`).\n  - `KetDan : public TuSi` (`soKyNang = rand(2,5); maxMP = rand(100,300);`).\n  - `NguyenAnh : public TuSi` (`soKyNang = rand(3,7); maxMP = rand(300,700);`).',
          },
          {
            stepNumber: 'Bước 2',
            title: 'Code Cây lớp `KyNang` (`KyNangThuong` & `KyNangMaPhap`)',
            thoughtProcess: 'Nhớ `FD = baseDmg * capSL` dùng chung cho cả 2 loại nên đặt ngay ở Lớp Cha `KyNang`!',
            explanation: 'Cả hai lớp con chỉ cần override `Nhap()`, `Xuat()`, `GetCooldown()` và `TinhDPS()`.',
            code: `class KyNang {
protected:
    string ten, moTa;
    int capSL;
    double castTime, baseDmg;
public:
    virtual void Nhap() {
        cin.ignore();
        getline(cin, ten);
        getline(cin, moTa);
        cin >> capSL >> castTime >> baseDmg;
    }
    double TinhFD() const { return baseDmg * capSL; }
    double GetCastTime() const { return castTime; }
    virtual double GetCooldown() const = 0;
    virtual double TinhDPS() const = 0;
    virtual void Xuat() const {
        cout << ten << " (" << moTa << ") | SL:" << capSL
             << " | CT:" << castTime << "s | FD:" << TinhFD()
             << " | DPS:" << TinhDPS() << endl;
    }
    virtual ~KyNang() {}
};

class KyNangThuong : public KyNang {
public:
    double GetCooldown() const override { return 0; }
    double TinhDPS() const override { return TinhFD() / castTime; }
};

class KyNangMaPhap : public KyNang {
private:
    int mpTieuHao;
    double cooldown;
public:
    void Nhap() override {
        KyNang::Nhap();
        cin >> mpTieuHao >> cooldown;
    }
    double GetCooldown() const override { return cooldown; }
    double TinhDPS() const override { return TinhFD() / (castTime + cooldown); }
    void Xuat() const override {
        KyNang::Xuat();
        cout << "   -> MP: " << mpTieuHao << " | CD: " << cooldown << "s" << endl;
    }
};`,
          },
          {
            stepNumber: 'Bước 3',
            title: 'Code Cây lớp `TuSi` (Cảnh giới, Nhập/Xuất, Chọn kỹ năng, Top 2 DPS & Giết Boss 4000 HP)',
            thoughtProcess:
              '- `Top 2 DPS`: tạo bản sao mảng con trỏ `vector<KyNang*> tmp = dsKyNang`, sắp xếp giảm dần theo `TinhDPS()` rồi in 2 phần tử đầu (`min(2, size)`).\n- `Giết Boss 4000 HP`: lấy kỹ năng `best = tmp[0]` có DPS mạnh nhất. Số đòn đánh cần tung `k = ceil(4000.0 / best->TinhFD())`. Thời gian chính xác = `(k - 1) * (CT + CD) + CT`!',
            explanation: 'Lớp Cha `TuSi` chứa toàn bộ logic quản lý kỹ năng, còn 3 lớp con `TrucCo`, `KetDan`, `NguyenAnh` chỉ cần gọi `rand(x, y)` trong Constructor — siêu gọn gàng và chuẩn OOP!',
            code: `class TuSi {
protected:
    string hoTen, tenCanhGioi;
    int soKyNang, maxMP;
    vector<KyNang*> dsKyNang;
public:
    virtual ~TuSi() {
        for (KyNang *sk : dsKyNang) delete sk;
    }
    void Nhap() {
        cin.ignore();
        getline(cin, hoTen);
        for (int i = 0; i < soKyNang; i++) {
            int loai; // 1: Thong thuong, 2: Ma phap
            cin >> loai;
            KyNang *sk = (loai == 1) ? (KyNang*)new KyNangThuong() : new KyNangMaPhap();
            sk->Nhap();
            dsKyNang.push_back(sk);
        }
    }
    void Xuat() const {
        cout << "Tu si: " << hoTen << " | Canh gioi: " << tenCanhGioi
             << " | MP: " << maxMP << " | So ky nang: " << soKyNang << endl;
        for (int i = 0; i < (int)dsKyNang.size(); i++) {
            cout << i + 1 << ". ";
            dsKyNang[i]->Xuat();
        }
    }
    void ChonVaTinhDPS(int idx) const {
        if (idx < 0 || idx >= (int)dsKyNang.size()) return;
        dsKyNang[idx]->Xuat();
        cout << "DPS = " << dsKyNang[idx]->TinhDPS() << endl;
    }
    void XuatTop2DPS() const {
        vector<KyNang*> tmp = dsKyNang;
        for (int i = 0; i < (int)tmp.size(); i++)
            for (int j = i + 1; j < (int)tmp.size(); j++)
                if (tmp[i]->TinhDPS() < tmp[j]->TinhDPS()) swap(tmp[i], tmp[j]);
        int k = min(2, (int)tmp.size());
        cout << "--- TOP " << k << " KY NANG DPS MANH NHAT ---" << endl;
        for (int i = 0; i < k; i++) tmp[i]->Xuat();
    }
    double ThoiGianGietBoss(double mauBoss = 4000.0) const {
        if (dsKyNang.empty()) return -1;
        KyNang *best = dsKyNang[0];
        for (KyNang *sk : dsKyNang)
            if (sk->TinhDPS() > best->TinhDPS()) best = sk;
        int soDon = (int)ceil(mauBoss / best->TinhFD());
        return (soDon - 1) * (best->GetCastTime() + best->GetCooldown()) + best->GetCastTime();
    }
};

class TrucCo : public TuSi {
public:
    TrucCo() { tenCanhGioi = "Truc Co"; soKyNang = rand(1, 3); maxMP = rand(1, 100); }
};
class KetDan : public TuSi {
public:
    KetDan() { tenCanhGioi = "Ket Dan"; soKyNang = rand(2, 5); maxMP = rand(100, 300); }
};
class NguyenAnh : public TuSi {
public:
    NguyenAnh() { tenCanhGioi = "Nguyen Anh"; soKyNang = rand(3, 7); maxMP = rand(300, 700); }
};`,
            codeLineBreakdown: [
              { snippet: 'ceil(mauBoss / best->TinhFD())', meaning: 'Nếu FD = 500 thì cần 8 đòn; nếu FD = 280 thì `4000 / 280 = 14.28` → phải làm tròn LÊN thành 15 đòn mới giết được Boss!' },
              { snippet: '(soDon - 1) * (CT + CD) + CT', meaning: 'Đòn cuối cùng chỉ tốn thời gian thi triển `CT` là Boss đã chết, không phải chờ hồi chiêu `CD` nữa!' },
            ],
          },
        ],
        finalAnswer: 'Hệ thống 2 cây kế thừa (`KyNang` & `TuSi`) hoàn chỉnh đáp ứng đủ 5 ý từ vẽ sơ đồ, nhập/xuất, chọn kỹ năng tính DPS, Top 2 DPS và thời gian giết Boss 4000 HP.',
      },
    ],
  },

  // ===================== 2025-2026 HK1 =====================
  {
    id: 'oop-2526-hk1',
    title: 'Đề thi Cuối HK1 (2025–2026) — Đề 1 (Matrix2x2 & Công ty TNHH Vạn Thuận)',
    academicYear: '2025–2026 · HK1',
    semesterLabel: 'File gốc: 2025-2026 HK1.docx · 90 phút',
    durationMinutes: 90,
    openBook: false,
    openBookText: 'Không sử dụng tài liệu',
    overviewNote:
      'Đề chuẩn mực nhất để luyện Câu 2 nạp chồng đủ bộ toán tử (`>>`, `<<`, `+`, `*`, `==`, `Det()`) trên `Matrix2x2` và Câu 3 quản lý 4 loại nhân viên (`FullTime`, `PartTime`, `Sales`, `Intern`).',
    questions: [
      {
        id: 'oop-2526-hk1-c1',
        number: 'Câu 1',
        points: '2.0 điểm',
        topicTag: 'Chọn 1a (Hàm thuần ảo & Lớp trừu tượng) hoặc 1b (Phạm vi kế thừa `public/protected/private`)',
        frequencyBadge: '100% ra thi',
        statement:
          'Sinh viên BẮT BUỘC chọn **a)** hoặc **b)**:\n- **a)** Giải thích **hàm thuần ảo** và điều kiện để một lớp trở thành **lớp trừu tượng**. Cho biết lợi ích của lớp trừu tượng trong thiết kế mở rộng.\n- **b)** So sánh các kiểu phạm vi truy xuất kế thừa: **`public` / `protected` / `private`**. Cho ví dụ minh họa.',
        readProblemGuide: {
          keywords: ['virtual ... = 0', 'Abstract class', 'Thiết kế mở rộng (Open/Closed)', 'public/protected/private inheritance'],
          firstThought: 'Ý (a) cực dễ lấy trọn 2.0đ: định nghĩa `= 0` → có ít nhất 1 hàm thuần ảo thành lớp trừu tượng → không tạo đối tượng trực tiếp → lợi ích mở rộng (thêm loại nhân viên mới không cần sửa code lớp Quản lý!).',
          bhtPresentationRule: 'Ghi đủ ví dụ code ngắn 4–5 dòng minh họa `virtual double TinhLuong() = 0;` để chắc chắn ăn trọn điểm.',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Đáp án chuẩn ý (a): Hàm thuần ảo & Lớp trừu tượng',
            thoughtProcess: 'Tách rõ 3 phần: Khái niệm hàm thuần ảo → Điều kiện lớp trừu tượng → Lợi ích mở rộng.',
            explanation:
              '- **Hàm thuần ảo (Pure Virtual Function):** Là phương thức ảo không có phần cài đặt ở lớp cơ sở, khai báo bằng cú pháp `virtual <kiểu> <tên>(...) = 0;`. Nó đóng vai trò "bản hợp đồng" ép mọi lớp con cụ thể phải tự định nghĩa lại (`override`).\n- **Điều kiện trở thành Lớp trừu tượng (Abstract Class):** Một lớp chứa **ít nhất một hàm thuần ảo**. Không thể khởi tạo đối tượng trực tiếp từ lớp trừu tượng (`Base b;` lỗi), nhưng có thể tạo con trỏ/tham chiếu (`Base *p;`) để áp dụng đa hình.\n- **Lợi ích trong thiết kế mở rộng:** Giúp tách biệt **giao diện chung** khỏi **cài đặt cụ thể**. Khi hệ thống cần thêm loại đối tượng mới (VD: thêm loại nhân viên `Freelancer`), ta chỉ cần tạo lớp con mới kế thừa lớp trừu tượng mà **không phải sửa mã nguồn** xử lý trên `vector<Base*>` (tuân thủ nguyên lý Open/Closed).',
          },
          {
            stepNumber: 'Bước 2',
            title: 'Đáp án chuẩn ý (b): Bảng phạm vi truy xuất khi kế thừa `public / protected / private`',
            thoughtProcess: 'Nhớ quy tắc: thành phần `private` của Cha KHÔNG BAO GIỜ lớp Con truy cập trực tiếp được; còn `public` và `protected` bị "hạ cấp" theo mức kế thừa!',
            explanation:
              '- **Kế thừa `public` (`class Con : public Cha`):** `public` giữ nguyên `public`, `protected` giữ nguyên `protected` (dùng phổ biến nhất — quan hệ IS-A, cho phép đa hình `Cha* p = new Con()`).\n- **Kế thừa `protected` (`class Con : protected Cha`):** Cả `public` và `protected` của Cha đều trở thành `protected` trong Con (bên ngoài `main()` không gọi được hàm của Cha).\n- **Kế thừa `private` (`class Con : private Cha`):** Cả `public` và `protected` của Cha đều trở thành `private` trong Con (lớp Cháu kế thừa Con cũng không dùng được nữa).',
          },
        ],
        finalAnswer: 'Đầy đủ lý thuyết và lợi ích mở rộng cho 1a hoặc bảng so sánh 3 kiểu kế thừa cho 1b.',
      },
      {
        id: 'oop-2526-hk1-c2',
        number: 'Câu 2',
        points: '3.0 điểm',
        topicTag: 'Xây dựng lớp `Matrix2x2` (`>>`, `<<`, `+`, `*`, `Det()`, `==`)',
        frequencyBadge: '100% ra thi',
        statement: 'Hãy xây dựng lớp `Matrix2x2` để chương trình sau đây chạy đúng *(không sửa hàm `main`)*:',
        statementCode: `#include <iostream>
using namespace std;
int main() {
    Matrix2x2 A;             // ma tran 0
    Matrix2x2 B(1, 2, 3, 4); // [hang tren: 1 2; hang duoi: 3 4]
    cin >> A;                // nhap 4 so cach nhau khoang trang: 2 so hang tren, 2 so hang duoi
    cout << "A = " << A << endl;
    cout << "B = " << B << endl;
    Matrix2x2 C = A + B;
    Matrix2x2 D = A * B;
    cout << "C = A+B = " << C << endl;
    cout << "D = A*B = " << D << endl;
    cout << "det(B) = " << B.Det() << endl; // dinh thuc cua B
    if (A == B) cout << "A bang B" << endl;
    else cout << "A khac B" << endl;
    return 0;
}`,
        readProblemGuide: {
          keywords: ['Matrix2x2 A', 'B(1,2,3,4)', 'cin >> A', 'cout << A', 'A + B', 'A * B (nhân ma trận!)', 'B.Det()', 'A == B'],
          firstThought:
            'Cẩn thận phép nhân ma trận `A * B` (hàng × cột, KHÔNG phải nhân từng ô tương ứng!): với $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\begin{pmatrix} e & f \\\\ g & h \\end{pmatrix} = \\begin{pmatrix} ae+bg & af+bh \\\\ ce+dg & cf+dh \\end{pmatrix}$, và định thức $\\det = ad - bc$!',
          bhtPresentationRule: 'Gộp 2 Constructor thành 1 hàm `Matrix2x2(double a=0, double b=0, double c=0, double d=0)` siêu gọn; nhớ `const` ở `operator<<`, `operator+`, `operator*`, `Det()`, `operator==`!',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Khai báo 4 phần tử `a, b, c, d`, Constructor & `Det()`',
            thoughtProcess: 'Dùng `double a, b, c, d` (hàng trên `a, b`, hàng dưới `c, d`) ngắn hơn mảng `m[2][2]` khi viết giấy và không bao giờ nhầm chỉ số!',
            explanation: 'Constructor mặc định có tham số mặc định `= 0` xử lý luôn cả `Matrix2x2 A;` lẫn `Matrix2x2 B(1, 2, 3, 4);`.',
            code: `class Matrix2x2 {
private:
    double a, b, c, d; // [a b; c d]
public:
    Matrix2x2(double a = 0, double b = 0, double c = 0, double d = 0)
        : a(a), b(b), c(c), d(d) {}

    double Det() const {
        return a * d - b * c;
    }`,
          },
          {
            stepNumber: 'Bước 2',
            title: 'Nạp chồng `+`, `*`, `==`, `>>` và `<<`',
            thoughtProcess: 'Viết chính xác công thức nhân ma trận $2 \\times 2$ và toán tử bạn `friend` cho `>>` và `<<`.',
            explanation: 'Mọi toán tử tính toán đều trả về `Matrix2x2` mới và đánh dấu `const`.',
            code: `    Matrix2x2 operator+(const Matrix2x2 &o) const {
        return Matrix2x2(a + o.a, b + o.b, c + o.c, d + o.d);
    }

    Matrix2x2 operator*(const Matrix2x2 &o) const {
        return Matrix2x2(
            a * o.a + b * o.c, a * o.b + b * o.d,
            c * o.a + d * o.c, c * o.b + d * o.d
        );
    }

    bool operator==(const Matrix2x2 &o) const {
        return a == o.a && b == o.b && c == o.c && d == o.d;
    }

    friend istream& operator>>(istream &in, Matrix2x2 &m) {
        in >> m.a >> m.b >> m.c >> m.d;
        return in;
    }

    friend ostream& operator<<(ostream &out, const Matrix2x2 &m) {
        out << "[" << m.a << " " << m.b << "; " << m.c << " " << m.d << "]";
        return out;
    }
};`,
            warning: 'Sai lầm phổ biến: viết `a * o.a, b * o.b, c * o.c, d * o.d` (nhân từng vị trí thay vì nhân ma trận hàng × cột)!',
          },
        ],
        finalAnswer: 'Lớp `Matrix2x2` hoàn chỉnh chạy đúng 100% hàm `main()` không cần chỉnh sửa.',
      },
      {
        id: 'oop-2526-hk1-c3',
        number: 'Câu 3',
        points: '5.0 điểm',
        topicTag: 'Công ty TNHH Vạn Thuận — 4 loại nhân viên (`FullTime`, `PartTime`, `Sales`, `Intern`)',
        frequencyBadge: 'Đề thật 2025–2026',
        statement:
          'Công ty TNHH Vạn Thuận quản lý 4 loại nhân viên. Mọi nhân viên có: `maNV`, `hoTen`, `diemDanhGia` (`0..100`).\n- **FullTime:** có `luongCB`. Lương = `luongCB` + Thưởng (nếu `diemDanhGia >= 85` thì thưởng `0.2 * luongCB`, ngược lại 0).\n- **PartTime:** có `soGio`. Lương = `soGio * 60000` (nếu `soGio > 120` thì tăng thêm 10% lương).\n- **Sales:** có `luongCB`, `doanhSo`. Lương = `luongCB + 0.05 * doanhSo` (nếu `doanhSo >= 200,000,000` thì thưởng thêm `5,000,000`).\n- **Intern:** có `soGio`. Lương = `soGio * 30000` (nếu `diemDanhGia >= 90` thì cộng thêm `1,000,000`).\n\n**Yêu cầu (5.0đ):**\n1. *(1.5đ)* Vẽ sơ đồ lớp chi tiết.\n2. *(1.5đ)* Nhập danh sách nhân viên (tối đa 1000).\n3. *(1.0đ)* In danh sách: Loại nhân viên, Mã NV, Họ tên, Lương.\n4. *(1.0đ)* Thống kê: Tổng quỹ lương (0.5đ), NV lương cao nhất (0.25đ), Tổng quỹ lương theo từng loại (0.25đ).',
        readProblemGuide: {
          keywords: ['4 loại: FullTime, PartTime, Sales, Intern', 'in Loại nhân viên -> virtual string getLoai()', 'Tổng quỹ lương theo từng loại'],
          firstThought:
            'Bí kíp BHT CNPM cho yêu cầu "In Loại nhân viên & Thống kê quỹ lương theo từng loại": thêm ngay hàm thuần ảo **`virtual string getLoai() const = 0;`** ở lớp Cha `NhanVien`! Khi thống kê chỉ cần so sánh `p->getLoai() == "FullTime"` siêu sạch không cần ép kiểu `dynamic_cast`!',
          bhtPresentationRule: 'Dùng `double` cho tiền lương (vì có nhân `0.2`, `0.05`, `1.1`) và nhớ `cin.ignore()` trước `getline(cin, hoTen)`.',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Lớp Cha `NhanVien` & 4 Lớp Con (`FullTime`, `PartTime`, `Sales`, `Intern`)',
            thoughtProcess: 'Đặt `maNV`, `hoTen`, `diemDG` ở `protected`; đặt `getLoai() = 0` và `tinhLuong() = 0` thuần ảo.',
            explanation: 'Nhờ có `getLoai()`, hàm `Xuat()` ở Lớp Cha tự động in đúng định dạng `Loại | Mã NV | Họ tên | Lương` cho cả 4 loại mà KHÔNG cần viết lại hàm `Xuat()` ở từng lớp con!',
            code: `class NhanVien {
protected:
    string maNV, hoTen;
    int diemDG;
public:
    virtual void Nhap() {
        cin >> maNV;
        cin.ignore();
        getline(cin, hoTen);
        cin >> diemDG;
    }
    virtual string getLoai() const = 0;
    virtual double tinhLuong() const = 0;
    virtual void Xuat() const {
        cout << getLoai() << " | " << maNV << " | " << hoTen
             << " | Luong: " << (long long)tinhLuong() << endl;
    }
    virtual ~NhanVien() {}
};

class FullTime : public NhanVien {
private:
    double luongCB;
public:
    void Nhap() override { NhanVien::Nhap(); cin >> luongCB; }
    string getLoai() const override { return "FullTime"; }
    double tinhLuong() const override {
        return luongCB + (diemDG >= 85 ? 0.2 * luongCB : 0);
    }
};

class PartTime : public NhanVien {
private:
    double soGio;
public:
    void Nhap() override { NhanVien::Nhap(); cin >> soGio; }
    string getLoai() const override { return "PartTime"; }
    double tinhLuong() const override {
        double luong = soGio * 60000.0;
        return (soGio > 120) ? luong * 1.1 : luong;
    }
};

class Sales : public NhanVien {
private:
    double luongCB, doanhSo;
public:
    void Nhap() override { NhanVien::Nhap(); cin >> luongCB >> doanhSo; }
    string getLoai() const override { return "Sales"; }
    double tinhLuong() const override {
        double luong = luongCB + 0.05 * doanhSo;
        if (doanhSo >= 200000000.0) luong += 5000000.0;
        return luong;
    }
};

class Intern : public NhanVien {
private:
    double soGio;
public:
    void Nhap() override { NhanVien::Nhap(); cin >> soGio; }
    string getLoai() const override { return "Intern"; }
    double tinhLuong() const override {
        return soGio * 30000.0 + (diemDG >= 90 ? 1000000.0 : 0);
    }
};`,
          },
          {
            stepNumber: 'Bước 2',
            title: 'Lớp Quản lý `CongTyVanThuan` (Nhập, Xuất, Tổng quỹ, Max & Quỹ lương từng loại)',
            thoughtProcess: 'Dùng `vector<NhanVien*> ds`, kiểm tra `n <= 1000`, tính tổng theo từng loại bằng `getLoai()`.',
            explanation: 'Cài đầy đủ cả 4 yêu cầu báo cáo và Destructor giải phóng bộ nhớ.',
            code: `class CongTyVanThuan {
private:
    vector<NhanVien*> ds;
public:
    ~CongTyVanThuan() { for (auto p : ds) delete p; }

    void NhapDS() {
        int n, loai; cin >> n;
        for (int i = 0; i < n && i < 1000; i++) {
            cin >> loai; // 1:FT, 2:PT, 3:Sales, 4:Intern
            NhanVien *p = nullptr;
            if (loai == 1) p = new FullTime();
            else if (loai == 2) p = new PartTime();
            else if (loai == 3) p = new Sales();
            else p = new Intern();
            p->Nhap();
            ds.push_back(p);
        }
    }

    void XuatDS() const {
        for (auto p : ds) p->Xuat();
    }

    void BaoCaoThongKe() const {
        if (ds.empty()) return;
        double tong = 0, ft = 0, pt = 0, sa = 0, in = 0;
        NhanVien *best = ds[0];
        for (auto p : ds) {
            double l = p->tinhLuong();
            tong += l;
            if (l > best->tinhLuong()) best = p;
            if (p->getLoai() == "FullTime") ft += l;
            else if (p->getLoai() == "PartTime") pt += l;
            else if (p->getLoai() == "Sales") sa += l;
            else in += l;
        }
        cout << "Tong quy luong: " << (long long)tong << endl;
        cout << "NV luong cao nhat: "; best->Xuat();
        cout << "FT: " << (long long)ft << " | PT: " << (long long)pt
             << " | Sales: " << (long long)sa << " | Intern: " << (long long)in << endl;
    }
};`,
          },
        ],
        finalAnswer: 'Đầy đủ sơ đồ lớp, 5 lớp C++ (`NhanVien` + 4 lớp con) và `CongTyVanThuan` thực hiện trọn vẹn mọi yêu cầu thống kê.',
      },
    ],
  },

  // ===================== 2024-2025 HK2 =====================
  {
    id: 'oop-2425-hk2',
    title: 'Đề thi Cuối HK2 (2024–2025) — Đề 1 (cTime & Global Tech 3 loại Hợp đồng)',
    academicYear: '2024–2025 · HK2',
    semesterLabel: 'File gốc: 2024-2025 HK2.docx · 90 phút',
    durationMinutes: 90,
    openBook: false,
    openBookText: 'Không sử dụng tài liệu',
    overviewNote:
      'Đề cực hay ở Câu 3 vì xuất hiện **Kế thừa 2 tầng (Multi-level Inheritance)**: `HDTuVanTaiCho` kế thừa trực tiếp từ `HDGiaCongTronGoi` (vì công thức lợi nhuận lấy lợi nhuận trọn gói trừ thêm phí sinh hoạt!).',
    questions: [
      {
        id: 'oop-2425-hk2-c1',
        number: 'Câu 1',
        points: '2.0 điểm',
        topicTag: 'Chọn 2/3 câu: Khi nào cần tự cài `operator=` · `private/protected/public` · Hàm ảo vs Thuần ảo',
        frequencyBadge: '100% ra thi',
        statement:
          'Sinh viên chọn **2 trong 3 câu (a, b, c)** để làm bài *(mỗi câu 1.0 điểm)*:\n- **a)** Trường hợp nào cần phải tự cài đặt toán tử gán (`operator=`)? Vấn đề gì xảy ra với `operator=` mặc định? Cho ví dụ minh họa.\n- **b)** Mô tả sự khác biệt giữa `private`, `protected` và `public` trong lớp đối tượng C++.\n- **c)** Phân biệt hàm ảo (`virtual`) và hàm thuần ảo (`= 0`) trong C++, cách cài đặt hàm thuần ảo?',
        readProblemGuide: {
          keywords: ['operator= mặc định gây Shallow Copy', 'Memory Leak & Double Free', 'virtual vs = 0'],
          firstThought: 'Câu (a) trả lời trúng tim đen: Khi lớp có thuộc tính **con trỏ cấp phát động** (`int *a`)! Toán tử gán mặc định chỉ copy nông (Shallow Copy) → gây 2 lỗi: Memory Leak (mất vùng nhớ cũ) và Double Free (2 đối tượng cùng `delete[]` 1 vùng nhớ!).',
          bhtPresentationRule: 'Chọn (a)+(c) hoặc (b)+(c), viết gạch đầu dòng rõ ràng kèm đoạn code ví dụ 4 dòng.',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Trả lời chuẩn ý (a): Tại sao phải tự cài `operator=` khi có con trỏ động',
            thoughtProcess: 'Nêu đủ 3 ý: Trường hợp (có con trỏ cấp phát động) → 2 lỗi của mặc định (Shallow Copy, Leak + Double Free) → Ví dụ lớp `IntArr`.',
            explanation:
              '- **Khi nào cần tự cài:** Khi lớp có thuộc tính là **con trỏ quản lý bộ nhớ cấp phát động** (`new` / `new[]`) hoặc tài nguyên hệ thống.\n- **Vấn đề của `operator=` mặc định:** Nó chỉ sao chép nông (*Shallow Copy* — chép nguyên địa chỉ con trỏ): (1) Làm thất lạc vùng nhớ cũ của đối tượng bên trái (**Memory Leak**); (2) Cả hai đối tượng cùng trỏ vào 1 vùng nhớ nên khi hủy sẽ gọi `delete[]` 2 lần vào cùng địa chỉ gây lỗi crash (**Double Free**).\n- **Cách khắc phục:** Tự cài `operator=` kiểm tra tự gán (`if (this == &o) return *this;`), `delete[]` cũ, `new[]` mới và copy từng phần tử (*Deep Copy*).',
          },
          {
            stepNumber: 'Bước 2',
            title: 'Trả lời chuẩn ý (b) & (c)',
            thoughtProcess: 'Ngắn gọn, chính xác từng từ khóa.',
            explanation:
              '- **Ý (b):** `private` chỉ truy cập trong chính lớp đó; `protected` truy cập trong lớp đó và các lớp con kế thừa; `public` truy cập ở mọi nơi.\n- **Ý (c):** **Hàm ảo (`virtual void f() { ... }`)** có phần thân cài đặt ở lớp cha, lớp con *có thể* ghi đè hoặc kế thừa nguyên bản. **Hàm thuần ảo (`virtual void f() = 0;`)** KHÔNG có thân cài đặt ở lớp cha, biến lớp cha thành Abstract Class và *bắt buộc* mọi lớp con cụ thể phải ghi đè.',
          },
        ],
        finalAnswer: 'Chọn 2 trong 3 ý trên, đảm bảo có ví dụ minh họa ngắn gọn cho mỗi ý.',
      },
      {
        id: 'oop-2425-hk2-c2',
        number: 'Câu 2',
        points: '3.0 điểm',
        topicTag: 'Xây dựng lớp `cTime` (`t2++` hậu tố, `cin >> t1`, `t1 == t2`)',
        frequencyBadge: '100% ra thi',
        statement: 'Định nghĩa lớp `cTime` (giờ, phút, giây) để hàm `main` sau không lỗi biên dịch và chạy đúng:',
        statementCode: `void main() {
    cTime t1;             // 0 gio 0 phut 0 giay
    cTime t2(7, 23, 15);  // 7 gio 23 phut 15 giay
    t2++;                 // Tang thoi gian t2 len 1 giay
    cin >> t1;
    if (t1 == t2)
        cout << "Hai thoi gian bang nhau";
}`,
        readProblemGuide: {
          keywords: ['t2++ -> HẬU TỐ operator++(int)', 'chuẩn hóa 23:59:59 + 1s -> 00:00:00', 'cin >> t1', 't1 == t2'],
          firstThought:
            'Bẫy lớn nhất ở đây: `t2++` là **toán tử tăng HẬU TỐ** nên PHẢI có tham số giả `(int)` (`cTime operator++(int)`)! Nếu viết `operator++()` không có `int` sẽ báo lỗi biên dịch ngay lập tức! Và dùng mẹo chuẩn hóa theo tổng giây `% 86400` để xử lý trơn tru trường hợp 59 giây sang phút mới / 23:59:59 sang 00:00:00!',
          bhtPresentationRule: 'Kiểm tra đủ 4 hàm: Constructor mặc định/tham số `cTime(int h=0, int m=0, int s=0)`, `operator++(int)`, `friend operator>>`, `operator==`.',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Cài đặt đầy đủ lớp `cTime` với hàm `chuanHoa()` theo 86400 giây',
            thoughtProcess: 'Quy về tổng số giây rồi chia lấy thương/dư (`3600`, `60`) — ngắn bằng 1/3 code `if-else` lồng nhau và không bao giờ sai biên!',
            explanation: 'Cả Constructor, `operator++(int)` và `operator>>` đều gọi `chuanHoa()`.',
            code: `class cTime {
private:
    int gio, phut, giay;
    void chuanHoa() {
        long long total = (gio * 3600LL + phut * 60LL + giay) % 86400;
        if (total < 0) total += 86400;
        gio = total / 3600;
        phut = (total % 3600) / 60;
        giay = total % 60;
    }
public:
    cTime(int h = 0, int m = 0, int s = 0) : gio(h), phut(m), giay(s) {
        chuanHoa();
    }

    // Bat buoc co tham so gia (int) vi main() goi t2++ (hau to!)
    cTime operator++(int) {
        cTime tmp = *this;
        giay++;
        chuanHoa();
        return tmp;
    }

    friend istream& operator>>(istream &in, cTime &t) {
        in >> t.gio >> t.phut >> t.giay;
        t.chuanHoa();
        return in;
    }

    bool operator==(const cTime &o) const {
        return gio == o.gio && phut == o.phut && giay == o.giay;
    }
};`,
          },
        ],
        finalAnswer: 'Lớp `cTime` hoàn chỉnh (chú ý `operator++(int)` hậu tố và chuẩn hóa qua mốc 60s / 24h).',
      },
      {
        id: 'oop-2425-hk2-c3',
        number: 'Câu 3',
        points: '5.0 điểm',
        topicTag: 'Công ty Global Tech — Kế thừa 2 tầng (Trọn gói ← Tư vấn tại chỗ & R&D)',
        frequencyBadge: 'Đề thật 2024–2025',
        statement:
          'Công ty gia công phần mềm Global Tech quản lý 3 loại hợp đồng. Mọi hợp đồng đều có: `tenDoiTac`, `tenDuAn`, `ngayHoanThanhDuKien`, `linhVuc`, `nenTang`, `chiPhiHoTroChung`, `chiPhiKhaoSat`, `tongLuongNgay`, `thoiGianGiaCong` (ngày):\n1. **Hợp đồng gia công trọn gói:** có thêm `giaTriHD` và `soNgayTre`. Lợi nhuận = `giaTriHD - ((tongLuongNgay + chiPhiHoTroChung) * thoiGianGiaCong) - chiPhiKhaoSat` trừ tiền phạt nếu trễ (trễ `15..89` ngày phạt `10% * giaTriHD`; trễ `>= 90` ngày phạt `30% * giaTriHD`).\n2. **Hợp đồng nghiên cứu phát triển (R&D):** có thêm `chiPhiNhanSuDoiTacTra`. Lợi nhuận = `(chiPhiNhanSuDoiTacTra - tongLuongNgay - chiPhiHoTroChung) * thoiGianGiaCong - chiPhiKhaoSat`.\n3. **Hợp đồng tư vấn tại chỗ:** là dạng đặc biệt của **Hợp đồng gia công trọn gói**, có thêm `phiSinhHoatNgay`. Lợi nhuận = `Lợi nhuận Trọn gói - phiSinhHoatNgay * thoiGianGiaCong`.\n\n**Yêu cầu (5.0đ):** Vẽ sơ đồ lớp (1đ), định nghĩa lớp (1đ), và cài đặt (3đ): (a) Nhập danh sách hợp đồng (tối đa 1000), (b) Tính tổng lợi nhuận, (c) Tìm **loại hợp đồng có tổng lợi nhuận cao nhất** trong 3 loại!',
        readProblemGuide: {
          keywords: ['Tư vấn tại chỗ là dạng đặc biệt của Trọn gói -> KẾ THỪA 2 TẦNG!', 'phạt trễ 10% / 30%', 'loại hợp đồng có lợi nhuận cao nhất'],
          firstThought:
            'Điểm ăn điểm thiết kế đắt giá nhất đề này: Cho **`HDTuVanTaiCho : public HDGiaCongTronGoi`** (kế thừa từ Trọn gói!) rồi trong `HDTuVanTaiCho::tinhLoiNhuan()` chỉ cần gọi **`HDGiaCongTronGoi::tinhLoiNhuan() - phiSinhHoatNgay * thoiGianGiaCong`** — tái sử dụng 100% logic phạt trễ 10%/30%!',
          bhtPresentationRule: 'Cẩn thận móc ngoặc điều kiện phạt: `if (soNgayTre >= 90) phat = 0.3 * giaTriHD; else if (soNgayTre >= 15) phat = 0.1 * giaTriHD;` (xét `>= 90` trước hoặc viết `15 <= tre && tre < 90`).',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Cài đặt cây kế thừa 2 tầng: `HopDong` ← `HDTronGoi` ← `HDTuVan` và `HopDong` ← `HDRD`',
            thoughtProcess: 'Gắn `virtual int getLoai() const = 0;` (`1: Tron goi`, `2: R&D`, `3: Tu van`) để cộng dồn lợi nhuận từng loại ở ý (c).',
            explanation: 'Mọi thuộc tính chung đưa vào `protected` của `HopDong`.',
            code: `class HopDong {
protected:
    string tenDoiTac, tenDuAn, ngayHT, linhVuc, nenTang;
    double chiPhiHoTro, chiPhiKhaoSat, tongLuongNgay;
    int thoiGianGC;
public:
    virtual void Nhap() {
        cin.ignore();
        getline(cin, tenDoiTac);
        getline(cin, tenDuAn);
        getline(cin, ngayHT);
        getline(cin, linhVuc);
        getline(cin, nenTang);
        cin >> chiPhiHoTro >> chiPhiKhaoSat >> tongLuongNgay >> thoiGianGC;
    }
    virtual double tinhLoiNhuan() const = 0;
    virtual int getLoai() const = 0; // 1: TronGoi, 2: R&D, 3: TuVan
    virtual ~HopDong() {}
};

class HDTronGoi : public HopDong {
protected:
    double giaTriHD;
    int soNgayTre;
public:
    void Nhap() override {
        HopDong::Nhap();
        cin >> giaTriHD >> soNgayTre;
    }
    int getLoai() const override { return 1; }
    double tinhLoiNhuan() const override {
        double phat = 0;
        if (soNgayTre >= 90) phat = 0.3 * giaTriHD;
        else if (soNgayTre >= 15) phat = 0.1 * giaTriHD;
        return giaTriHD - phat - (tongLuongNgay + chiPhiHoTro) * thoiGianGC - chiPhiKhaoSat;
    }
};

class HDRD : public HopDong {
private:
    double chiPhiNSDoiTac;
public:
    void Nhap() override {
        HopDong::Nhap();
        cin >> chiPhiNSDoiTac;
    }
    int getLoai() const override { return 2; }
    double tinhLoiNhuan() const override {
        return (chiPhiNSDoiTac - tongLuongNgay - chiPhiHoTro) * thoiGianGC - chiPhiKhaoSat;
    }
};

// Ke thua tang 2 tu HDTronGoi!
class HDTuVan : public HDTronGoi {
private:
    double phiSinhHoatNgay;
public:
    void Nhap() override {
        HDTronGoi::Nhap();
        cin >> phiSinhHoatNgay;
    }
    int getLoai() const override { return 3; }
    double tinhLoiNhuan() const override {
        return HDTronGoi::tinhLoiNhuan() - phiSinhHoatNgay * thoiGianGC;
    }
};`,
          },
          {
            stepNumber: 'Bước 2',
            title: 'Lớp Quản lý `GlobalTech` giải quyết 3 yêu cầu a, b, c',
            thoughtProcess: 'Dùng mảng 3 phần tử `double ln[4] = {0};` để cộng tổng lợi nhuận của từng loại `1, 2, 3` rồi tìm Max!',
            explanation: 'Cực kỳ gọn và rõ ràng khi viết trên giấy thi.',
            code: `class GlobalTech {
private:
    vector<HopDong*> ds;
public:
    ~GlobalTech() { for (auto p : ds) delete p; }

    void NhapDS() {
        int n, loai; cin >> n;
        for (int i = 0; i < n && i < 1000; i++) {
            cin >> loai; // 1: TronGoi, 2: R&D, 3: TuVan
            HopDong *p = nullptr;
            if (loai == 1) p = new HDTronGoi();
            else if (loai == 2) p = new HDRD();
            else p = new HDTuVan();
            p->Nhap();
            ds.push_back(p);
        }
    }

    double TongLoiNhuan() const {
        double sum = 0;
        for (auto p : ds) sum += p->tinhLoiNhuan();
        return sum;
    }

    void LoaiLoiNhuanCaoNhat() const {
        double ln[4] = {0, 0, 0, 0};
        string ten[4] = {"", "Gia cong tron goi", "Nghien cuu phat trien", "Tu van tai cho"};
        for (auto p : ds) ln[p->getLoai()] += p->tinhLoiNhuan();
        int best = 1;
        for (int i = 2; i <= 3; i++)
            if (ln[i] > ln[best]) best = i;
        cout << "Loai HD loi nhuan cao nhat: " << ten[best]
             << " (" << (long long)ln[best] << ")" << endl;
    }
};`,
          },
        ],
        finalAnswer: 'Thiết kế kế thừa 2 tầng `HopDong` ← `HDTronGoi` ← `HDTuVan` và `HDRD`, kèm lớp `GlobalTech` giải trọn 3 yêu cầu.',
      },
    ],
  },
];
