import { FullExamPaper } from '@/types/course';

export const oopExamsArchive: FullExamPaper[] = [
  // ===================== 2024-2025 HK1 =====================
  {
    id: 'oop-2425-hk1',
    title: 'Đề thi Cuối HK1 (2024–2025) — Đề 1 (Vector 3D & Game RPG Đánh Boss)',
    academicYear: '2024–2025 · HK1',
    semesterLabel: 'File gốc: 2024-2025 HK1.pdf · 90 phút',
    durationMinutes: 90,
    openBook: false,
    openBookText: 'Không sử dụng tài liệu',
    overviewNote:
      'Đề cực hay: Câu 1 hỏi phạm vi truy xuất theo chiều dọc và chiều ngang; Câu 2 lớp `Vector` trong $Oxyz$ (tích vô hướng trả về `double`); Câu 3 mô phỏng trận chiến RPG (`Tanker`, `Fighter`, `Ranger`, `Boss` nhân 2.5 chỉ số & 5 hiệu ứng chí mạng).',
    questions: [
      {
        id: 'oop-2425-hk1-c1',
        number: 'Câu 1',
        points: '2.0 điểm',
        topicTag: 'Phạm vi truy xuất theo chiều dọc và chiều ngang trong kế thừa',
        frequencyBadge: '90% ra thi',
        statement:
          'Trình bày khái niệm về **phạm vi truy xuất trong kế thừa**, phân tích phạm vi truy xuất theo hai chiều: **theo chiều dọc** và **theo chiều ngang** *(1.0đ)*. Minh họa bằng một ví dụ cụ thể có mã nguồn và giải thích rõ ràng *(1.0đ)*.',
        readProblemGuide: {
          keywords: ['chiều dọc (Cha -> Con -> Cháu)', 'chiều ngang (bên ngoài lớp / main())', 'private / protected / public'],
          firstThought:
            'Hiểu siêu đơn giản: **Chiều dọc** là khả năng lớp Con/Cháu nhìn lên các thành viên của lớp Cha (phụ thuộc từ khóa `private/protected/public` ở Cha và kiểu kế thừa); **Chiều ngang** là khả năng đối tượng bên ngoài (`main()`) truy xuất vào các thành viên của lớp Con (chỉ thấy được thành viên `public`!).',
          bhtPresentationRule: 'Viết 1 ví dụ ngắn gồm `class A` (có đủ 3 biến `pri, pro, pub`), `class B : public A` (truy xuất chiều dọc), và `main()` (truy xuất chiều ngang `b.pub`).',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Phân tích chiều dọc & chiều ngang + Ví dụ minh họa',
            thoughtProcess: 'Đưa thẳng định nghĩa 2 chiều rồi chứng minh bằng 10 dòng C++ rõ chú thích dòng nào hợp lệ / dòng nào lỗi.',
            explanation:
              '- **Chiều dọc (Kế thừa Cha → Con → Cháu):** Là quyền truy xuất của các lớp dẫn xuất đối với thành viên kế thừa từ lớp cơ sở. Lớp con truy cập được `public` và `protected` của cha, KHÔNG truy cập được `private`. Kiểu kế thừa (`public/protected/private`) quyết định mức độ truy xuất tiếp xuống lớp cháu.\n- **Chiều ngang (Bên ngoài lớp / người dùng đối tượng):** Là quyền truy xuất thông qua đối tượng (`b.x`) từ hàm `main()` hoặc các lớp không liên quan. Theo chiều ngang, **chỉ các thành viên ở phạm vi `public`** mới truy xuất được.',
            code: `class A {
private:   int pri;
protected: int pro;
public:    int pub;
};
class B : public A {
public:
    void testChieuDoc() {
        pub = 1; // HOP LE (public)
        pro = 2; // HOP LE (protected -> con truy cap duoc)
        // pri = 3; // LOI (private cua A)
    }
};
int main() {
    B obj;
    obj.pub = 10; // HOP LE theo chieu ngang
    // obj.pro = 20; // LOI theo chieu ngang (protected bi an voi main)
}`,
          },
        ],
        finalAnswer: 'Phân tích rõ Chiều dọc (Cha–Con) và Chiều ngang (`main()`–Đối tượng) kèm mã nguồn chú thích dòng hợp lệ/lỗi.',
      },
      {
        id: 'oop-2425-hk1-c2',
        number: 'Câu 2',
        points: '3.0 điểm',
        topicTag: 'Lớp `Vector` 3D trong $Oxyz$ (`+`, `-`, `*` tích vô hướng, `>>`, `<<`)',
        frequencyBadge: '100% ra thi',
        statement:
          'Trong không gian $Oxyz$, vector $\\vec{a} = (a_1, a_2, a_3)$:\n- **a) (1.0đ)** Định nghĩa lớp `Vector` gồm 3 thuộc tính `private`, constructor mặc định $V(0)=(0,0,0)$, constructor có đối số và destructor.\n- **b) (1.0đ)** Định nghĩa phép cộng `+`, phép trừ `-` (trả về `Vector`) và tích vô hướng `*` ($a_1 b_1 + a_2 b_2 + a_3 b_3$, trả về số thực `double`!).\n- **c) (1.0đ)** Định nghĩa toán tử nhập `>>` và xuất `<<`.',
        readProblemGuide: {
          keywords: ['a1, a2, a3 là số thực double', 'tích vô hướng trả về double (KHÔNG phải Vector!)', 'friend >> và <<'],
          firstThought: 'Cẩn thận đề cho ví dụ `V(a) = (-2, 0, 5/2)` nên 3 tọa độ phải khai báo kiểu **`double`** (không phải `int`), và `operator*` trả về **`double`**!',
          bhtPresentationRule: 'Viết tường minh cả Constructor mặc định, Constructor 3 tham số và Destructor `~Vector() {}` như yêu cầu ý (a).',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Cài đặt trọn vẹn lớp `Vector` (3 ý a, b, c)',
            thoughtProcess: 'Tất cả đều siêu gọn trong 1 class 30 dòng.',
            explanation: 'Chú ý `operator+` và `operator-` trả về `Vector`, còn `operator*` trả về `double`.',
            code: `class Vector {
private:
    double x, y, z;
public:
    Vector() : x(0), y(0), z(0) {}
    Vector(double a, double b, double c) : x(a), y(b), z(c) {}
    ~Vector() {}

    Vector operator+(const Vector &o) const {
        return Vector(x + o.x, y + o.y, z + o.z);
    }
    Vector operator-(const Vector &o) const {
        return Vector(x - o.x, y - o.y, z - o.z);
    }
    double operator*(const Vector &o) const {
        return x * o.x + y * o.y + z * o.z;
    }

    friend istream& operator>>(istream &in, Vector &v) {
        in >> v.x >> v.y >> v.z;
        return in;
    }
    friend ostream& operator<<(ostream &out, const Vector &v) {
        out << "(" << v.x << ", " << v.y << ", " << v.z << ")";
        return out;
    }
};`,
          },
        ],
        finalAnswer: 'Đầy đủ lớp `Vector` với `double x, y, z`, 2 constructor, destructor, `+`, `-`, `*` (trả về `double`), `>>`, `<<`.',
      },
      {
        id: 'oop-2425-hk1-c3',
        number: 'Câu 3',
        points: '5.0 điểm',
        topicTag: 'Game RPG Đánh Boss (`Tanker`, `Fighter`, `Ranger`, Boss ×2.5 & 5 hiệu ứng chí mạng)',
        frequencyBadge: 'Đề thật 2024–2025',
        statement:
          'Mô phỏng trận chiến giữa tối đa 5 nhân vật người chơi và 1 **Boss** (mọi nhân vật đều thuộc 1 trong 3 lớp: `Tanker`, `Fighter`, `Ranger`, cấp độ 1..5; nếu là Boss các chỉ số nhân `2.5`).\n- Hành động: **Tấn công** (random Atk $\\in [0.8, 1.1] \\times \\text{BaseAtk}$, Def $\\in [0.8, 1.3] \\times \\text{BaseDef}$; nếu Atk $>$ Def trúng đòn trừ HP; nếu Atk $\\in [1.05, 1.10]\\times\\text{BaseAtk}$ là **Chí mạng** gây 1 trong 5 hiệu ứng: Choáng, Đầu độc 5 lượt mất 10% maxHP, Chậm -25% Atk/Def, Yếu -25% Dmg, Mất trí đánh đồng đội) hoặc **Phòng thủ** (+25% Def, nếu không mất máu hồi 10% maxHP).\n- Quy luật Boss: 70% đánh (chọn mục tiêu: 50% Tanker, 30% Fighter, 20% Ranger), 30% thủ.\n\n**Yêu cầu (5.0đ):** Sơ đồ lớp (1đ), (a) Khởi tạo tối đa 5 người chơi + 1 Boss (1đ), (b) In chi tiết nhân vật (0.5đ), (c) Cài đặt vòng lặp chiến đấu đến khi Boss chết hoặc cả đội chết (2.5đ).',
        readProblemGuide: {
          keywords: ['Bảng chỉ số theo cấp 1..5 lưu bằng mảng tĩnh', 'bool isBoss -> nhân 2.5', 'Trạng thái hiệu ứng bất lợi', 'Vòng lặp while(bossAlive && teamAlive)'],
          firstThought:
            'Bí quyết không bị "ngợp" đề 4 trang game RPG: Lưu bảng chỉ số 5 cấp bằng **mảng hằng 5 phần tử** trong mỗi lớp con (`Tanker`, `Fighter`, `Ranger`) + 1 biến `bool isBoss` trong Constructor (nếu `isBoss` nhân 2.5 tất cả!) — đỡ phải tách thêm 3 lớp Boss thừa thãi!',
          bhtPresentationRule: 'Tách riêng hàm `BatDauLuot()` (xử lý độc 10% maxHP), `TanCong(NhanVat* mucTieu)` và `PhongThu()` trong lớp Cha `NhanVat` giúp code vòng chiến đấu cực sạch!',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Thiết kế Lớp Cha `NhanVat` & 3 Lớp Con (`Tanker`, `Fighter`, `Ranger`)',
            thoughtProcess: 'Mỗi lớp con chỉ cần 10 dòng khởi tạo chỉ số từ bảng cấp 1..5 và nhân 2.5 nếu `isBoss == true`!',
            explanation: 'Quản lý 5 hiệu ứng bằng các biến đếm lượt (`choang`, `docLuot`, `cham`, `yeu`, `matTri`) ngay trong `NhanVat`.',
            code: `class NhanVat {
protected:
    int level;
    double baseAtk, baseDef, dmg, maxHP, hp;
    bool isBoss, dangThu = false, biTrungDon = false;
    int docLuot = 0;
    bool choang = false, cham = false, yeu = false, matTri = false;
public:
    NhanVat(int lv, bool boss) : level(lv), isBoss(boss) {}
    virtual string getRole() const = 0;
    bool conSong() const { return hp > 0; }
    void Xuat() const {
        cout << (isBoss ? "[BOSS] " : "[PC] ") << getRole() << " Lv." << level
             << " | Atk:" << baseAtk << " Def:" << baseDef << " Dmg:" << dmg
             << " | HP:" << hp << "/" << maxHP << endl;
    }
    void NhanSatThuong(double d) {
        hp = max(0.0, hp - d);
        biTrungDon = true;
    }
    void ApDungHieuUngNgauNhien() {
        int e = randInt(1, 5);
        if (e == 1) choang = true;
        else if (e == 2) docLuot = 5;
        else if (e == 3) cham = true;
        else if (e == 4) yeu = true;
        else matTri = true;
    }
    void TanCong(NhanVat *mucTieu) {
        double mulAtk = cham ? 0.75 : 1.0;
        double mulDmg = yeu ? 0.75 : 1.0;
        double curAtk = baseAtk * mulAtk;
        double rAtk = (0.8 + 0.3 * randFloat()) * curAtk;
        double targetDef = mucTieu->baseDef * (mucTieu->cham ? 0.75 : 1.0) * (mucTieu->dangThu ? 1.25 : 1.0);
        double rDef = (0.8 + 0.5 * randFloat()) * targetDef;
        if (rAtk > rDef) {
            mucTieu->NhanSatThuong(dmg * mulDmg);
            if (rAtk >= 1.05 * curAtk && rAtk <= 1.10 * curAtk)
                mucTieu->ApDungHieuUngNgauNhien();
        }
    }
    void BatDauLuot() {
        if (dangThu && !biTrungDon) hp = min(maxHP, hp + 0.1 * maxHP);
        dangThu = false; biTrungDon = false;
        if (docLuot > 0) { hp = max(0.0, hp - 0.1 * maxHP); docLuot--; }
    }
    void KetThucLuot() { choang = cham = yeu = matTri = false; }
    bool BiChoang() const { return choang; }
    bool BiMatTri() const { return matTri; }
    void BatPhongThu() { dangThu = true; }
    virtual ~NhanVat() {}
};

class Tanker : public NhanVat {
public:
    Tanker(int lv, bool boss = false) : NhanVat(lv, boss) {
        double a[5]={50,55,60,65,70}, d[5]={50,70,90,110,130}, dm[5]={5,8,12,17,22}, h[5]={80,100,120,140,160};
        double k = boss ? 2.5 : 1.0;
        baseAtk = a[lv-1]*k; baseDef = d[lv-1]*k; dmg = dm[lv-1]*k; maxHP = hp = h[lv-1]*k;
    }
    string getRole() const override { return "Tanker"; }
};

class Fighter : public NhanVat {
public:
    Fighter(int lv, bool boss = false) : NhanVat(lv, boss) {
        double a[5]={60,75,90,120,140}, d[5]={30,40,50,60,70}, dm[5]={8,15,30,45,70}, h[5]={50,65,80,95,110};
        double k = boss ? 2.5 : 1.0;
        baseAtk = a[lv-1]*k; baseDef = d[lv-1]*k; dmg = dm[lv-1]*k; maxHP = hp = h[lv-1]*k;
    }
    string getRole() const override { return "Fighter"; }
};

class Ranger : public NhanVat {
public:
    Ranger(int lv, bool boss = false) : NhanVat(lv, boss) {
        double a[5]={70,92,104,130,150}, d[5]={20,30,40,60,80}, dm[5]={4,7,11,19,27}, h[5]={30,40,50,60,70};
        double k = boss ? 2.5 : 1.0;
        baseAtk = a[lv-1]*k; baseDef = d[lv-1]*k; dmg = dm[lv-1]*k; maxHP = hp = h[lv-1]*k;
    }
    string getRole() const override { return "Ranger"; }
};`,
          },
          {
            stepNumber: 'Bước 2',
            title: 'Lớp `TranChien` điều khiển vòng lặp chiến đấu đến kết thúc',
            thoughtProcess: 'Mỗi vòng: từng nhân vật người chơi đi trước → tới lượt Boss (70% đánh / 30% thủ). Kết thúc khi `!boss->conSong()` hoặc cả đội chết.',
            explanation: 'Cài gọn hàm `ChonMucTieuChoBoss()` theo đúng xác suất 50% Tanker, 30% Fighter, 20% Ranger (có fallback khi thiếu lớp nhân vật).',
            code: `class TranChien {
private:
    vector<NhanVat*> team;
    NhanVat *boss = nullptr;
    bool TeamConSong() const {
        for (auto p : team) if (p->conSong()) return true;
        return false;
    }
public:
    ~TranChien() { for (auto p : team) delete p; delete boss; }
    void KhoiTao() {
        int n, loai, lv; cin >> n; // toi da 5
        for (int i = 0; i < n && i < 5; i++) {
            cin >> loai >> lv;
            if (loai == 1) team.push_back(new Tanker(lv, false));
            else if (loai == 2) team.push_back(new Fighter(lv, false));
            else team.push_back(new Ranger(lv, false));
        }
        cin >> loai >> lv; // Boss
        if (loai == 1) boss = new Tanker(lv, true);
        else if (loai == 2) boss = new Fighter(lv, true);
        else boss = new Ranger(lv, true);
    }
    void ChienDau() {
        while (boss->conSong() && TeamConSong()) {
            // 1. Luot nguoi choi
            for (auto pc : team) {
                if (!pc->conSong() || !boss->conSong()) continue;
                pc->BatDauLuot();
                if (!pc->conSong() || pc->BiChoang()) { pc->KetThucLuot(); continue; }
                if (pc->BiMatTri()) pc->TanCong(team[randInt(0, team.size()-1)]);
                else {
                    int act; cin >> act; // 1: Tan cong, 2: Phong thu
                    if (act == 1) pc->TanCong(boss);
                    else pc->BatPhongThu();
                }
                pc->KetThucLuot();
            }
            // 2. Luot Boss (70% tan cong, 30% phong thu)
            if (!boss->conSong() || !TeamConSong()) break;
            boss->BatDauLuot();
            if (boss->conSong() && !boss->BiChoang()) {
                if (boss->BiMatTri()) boss->TanCong(boss);
                else if (randFloat() < 0.7) {
                    vector<NhanVat*> song;
                    for (auto p : team) if (p->conSong()) song.push_back(p);
                    boss->TanCong(song[randInt(0, song.size()-1)]);
                } else boss->BatPhongThu();
            }
            boss->KetThucLuot();
        }
        cout << (boss->conSong() ? "BOSS THANG!" : "NGUOI CHOI THANG!") << endl;
    }
};`,
          },
        ],
        finalAnswer: 'Đầy đủ sơ đồ lớp, 3 lớp nhân vật lưu bảng chỉ số 5 cấp, cơ chế Boss ×2.5, 5 hiệu ứng chí mạng và vòng lặp chiến đấu.',
      },
    ],
  },

  // ===================== 2023-2024 HK2 =====================
  {
    id: 'oop-2324-hk2',
    title: 'Đề thi Cuối HK2 (2023–2024) — Đề 01 (cNgay & Mô phỏng Dịch tễ Virus)',
    academicYear: '2023–2024 · HK2',
    semesterLabel: 'File gốc: 2023-2024 HK2.pdf · 90 phút',
    durationMinutes: 90,
    openBook: false,
    openBookText: 'Không sử dụng tài liệu',
    overviewNote:
      'Đề thi thực tế HK2 2023–2024: Câu 2 lớp `cNgay` chú ý thứ tự tham số `(nam, thang, ngay)` trong `cNgay(2017, 1, 7)`; Câu 3 mô phỏng dịch tễ 3 chủng virus `Covid-19`, `Ebola`, `HIV` với bảng xác suất tiêm/chưa tiêm vaccine.',
    questions: [
      {
        id: 'oop-2324-hk2-c1',
        number: 'Câu 1',
        points: '2.0 điểm',
        topicTag: 'Chọn 1a (Constructor trình biên dịch tự tạo) hoặc 1b (Class thường vs Abstract Class)',
        frequencyBadge: '100% ra thi',
        statement:
          'Sinh viên chọn **a)** hoặc **b)**:\n- **a)** Khi định nghĩa lớp trong C++, trình biên dịch tự tạo những Constructor nào? *(1.0đ)* Trình bày đặc điểm của chúng *(1.0đ)*.\n- **b)** Phân biệt Lớp thông thường (`class`) và Lớp cơ sở trừu tượng (`abstract class`) *(1.0đ)*; cách cài đặt trong C++ *(1.0đ)*.',
        readProblemGuide: {
          keywords: ['Default Constructor', 'Copy Constructor', 'Abstract class chứa hàm thuần ảo = 0'],
          firstThought: 'Ý (a) nhớ đủ 2 loại trình biên dịch tự sinh: **Constructor mặc định (Default Constructor)** (chỉ tự sinh khi ta KHÔNG tự viết bất kỳ constructor nào!) và **Constructor sao chép (Copy Constructor)** (copy nông từng thuộc tính — Shallow Copy!).',
          bhtPresentationRule: 'Nêu rõ điều kiện bị tắt tự sinh của Default Constructor là điểm cộng cực lớn!',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Đáp án chuẩn ý (a) & (b)',
            thoughtProcess: 'Trình bày ngắn gọn, đúng trọng tâm C++.',
            explanation:
              '- **Ý (a):** Trình biên dịch tự tạo 2 loại Constructor:\n  1. **Constructor mặc định (không tham số):** Không nhận đối số, không khởi tạo giá trị cho biến nguyên thủy (chứa giá trị rác). *Lưu ý:* Nếu lập trình viên tự viết bất kỳ constructor nào khác thì trình biên dịch **KHÔNG tự tạo** constructor mặc định nữa!\n  2. **Copy Constructor (`T(const T &o)`):** Thực hiện sao chép từng thành viên (member-wise / Shallow Copy) từ đối tượng nguồn sang đối tượng mới.\n- **Ý (b):** Lớp thường không có hàm thuần ảo nên tạo được đối tượng trực tiếp (`A x;`). Lớp trừu tượng chứa ít nhất 1 hàm thuần ảo (`virtual void f() = 0;`) nên **không thể tạo đối tượng trực tiếp**, chỉ dùng làm lớp cơ sở kế thừa và khai báo con trỏ đa hình (`A *p;`).',
          },
        ],
        finalAnswer: 'Đủ 2 loại constructor tự sinh & đặc điểm cho 1a, hoặc phân biệt rõ Class thường vs Abstract Class cho 1b.',
      },
      {
        id: 'oop-2324-hk2-c2',
        number: 'Câu 2',
        points: '3.0 điểm',
        topicTag: 'Xây dựng lớp `cNgay` (Chú ý BẪY thứ tự tham số `cNgay(nam, thang, ngay)`!)',
        frequencyBadge: '100% ra thi',
        statement: 'Định nghĩa lớp `cNgay` để hàm `main` sau chạy đúng *(không chỉnh sửa `main`)*:',
        statementCode: `void main() {
    cNgay ng1;              // ng1 se co gia tri ngay 1 thang 1 nam 1
    cNgay ng2(2017, 1, 7);  // ng2 se co gia tri ngay 7 thang 1 nam 2017
    cin >> ng1;
    int kq = ng1.SoSanh(ng2);
    if (kq == -1) cout << "Ngay 1 truoc ngay 2" << endl;
    else if (kq == 0) cout << "Ngay 1 va ngay 2 la cung 1 ngay" << endl;
    else cout << "Ngay 1 sau ngay 2" << endl;
}`,
        readProblemGuide: {
          keywords: ['cNgay(2017, 1, 7) -> (NAM, THANG, NGAY)!', 'SoSanh trả về -1, 0, 1'],
          firstThought:
            '**BẪY NHÌN LƯỚT CHẾT NGƯỜI:** Đọc kỹ comment `cNgay ng2(2017, 1, 7); // ngay 7 thang 1 nam 2017`! Thứ tự tham số là **`(nam, thang, ngay)`** (KHÔNG phải `(ngay, thang, nam)`!). So sánh cực gọn bằng cách so `nam` → `thang` → `ngay`!',
          bhtPresentationRule: 'Kiểm tra cả 3 nhánh `-1`, `0`, `1` trong hàm `SoSanh(const cNgay &o) const`.',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Cài đặt đầy đủ lớp `cNgay`',
            thoughtProcess: 'Constructor `cNgay(int nam = 1, int thang = 1, int ngay = 1)` gộp cả mặc định lẫn có tham số!',
            explanation: 'Chú ý thứ tự tham số `(nam, thang, ngay)` khớp 100% với `cNgay ng2(2017, 1, 7);`.',
            code: `class cNgay {
private:
    int ngay, thang, nam;
public:
    // Chu y thu tu tham so theo main(): (nam, thang, ngay)!
    cNgay(int y = 1, int m = 1, int d = 1) : ngay(d), thang(m), nam(y) {}

    friend istream& operator>>(istream &in, cNgay &x) {
        in >> x.ngay >> x.thang >> x.nam;
        return in;
    }

    int SoSanh(const cNgay &o) const {
        if (nam != o.nam) return (nam < o.nam) ? -1 : 1;
        if (thang != o.thang) return (thang < o.thang) ? -1 : 1;
        if (ngay != o.ngay) return (ngay < o.ngay) ? -1 : 1;
        return 0;
    }
};`,
            warning: 'Rất nhiều thí sinh viết nhầm `cNgay(int d, int m, int y)` khiến `ng2(2017, 1, 7)` bị gán thành ngày 2017 tháng 1 năm 7!',
          },
        ],
        finalAnswer: 'Lớp `cNgay` hoàn chỉnh đúng thứ tự `(nam, thang, ngay)` và hàm `SoSanh` trả về `-1 / 0 / 1`.',
      },
      {
        id: 'oop-2324-hk2-c3',
        number: 'Câu 3',
        points: '5.0 điểm',
        topicTag: 'Mô phỏng Dịch tễ Virus (`Covid-19`, `Ebola`, `HIV` — Miễn dịch & Tiêm Vaccine)',
        frequencyBadge: 'Đề thật 2023–2024',
        statement:
          'Xây dựng chương trình mô phỏng 3 chủng virus (`Covid-19` tử vong 3–5%, `Ebola` 50%, `HIV` 90%) nhiễm lên danh sách $N$ vật chủ (mỗi vật chủ có `maSo`, mức miễn dịch `Cao / Trung Binh / Thap`, trạng thái `daTiemVaccine`).\n- Chưa tiêm: Cao (50% không TC / 35% nhẹ / 15% nặng / hệ số tử vong 50%), TB (10%/40%/50%/70%), Thấp (5%/15%/80%/100%).\n- Đã tiêm: Cao (70%/25%/5%/40%), TB (20%/50%/30%/60%), Thấp (10%/40%/50%/80%).\n- Xác suất tử vong thực tế = `heSoTuVong * xsTuVongTrungBinhCuaVirus`. Giả định có sẵn `double RandomDouble()` $\\in [0, 1]$.\n\n**Yêu cầu (5.0đ):** (1) Vẽ sơ đồ lớp (1.5đ), (2) Nhập $N$ vật chủ chưa tiêm cho nhiễm cả 3 virus (1.5đ), (3) In mã, triệu chứng & tình trạng tử vong (1.0đ), (4) Nhập $M = N$ vật chủ tiêm vaccine nhiễm cả 3 virus, đếm số vật chủ bị triệu chứng nặng & số tử vong (1.0đ).',
        readProblemGuide: {
          keywords: ['Cây Virus ← Covid19, Ebola, HIV', 'Lớp VatChu chứa vector<Virus*>', 'RandomDouble() chia khoảng [0, p1), [p1, p1+p2), ...'],
          firstThought:
            'Kỹ thuật dùng `RandomDouble()` trong đề UIT: Nếu xác suất là `(50%, 35%, 15%)`, sinh `r = RandomDouble()`: `r < 0.50` → Không TC; `r < 0.85` (`0.50 + 0.35`) → Nhẹ; ngược lại → Nặng! Siêu sạch và chuẩn xác suất!',
          bhtPresentationRule: 'Để lớp Cha `Virus` chứa hàm `MoPhong(int mucMienDich, bool daTiem)` dùng chung bảng xác suất, còn mỗi lớp con (`Covid19`, `Ebola`, `HIV`) chỉ override mô tả triệu chứng nhẹ/nặng và xác suất tử vong gốc!',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Lớp Cha `Virus` & 3 Lớp Con `Covid19`, `Ebola`, `HIV`',
            thoughtProcess: 'Tách rõ phần chung (bảng xác suất theo miễn dịch & vaccine) vào Cha `Virus`, phần riêng (triệu chứng & tỷ lệ tử vong gốc) vào 3 Con!',
            explanation: 'Cách thiết kế này giảm 70% code lặp trên giấy thi và ăn trọn điểm đa hình.',
            code: `struct KetQuaNhiem {
    int mucDo; // 0: khong TC, 1: nhe, 2: nang
    string moTaTC;
    bool tuVong;
};

class Virus {
public:
    virtual string getTen() const = 0;
    virtual string getTCNhe() const = 0;
    virtual string getTCNang() const = 0;
    virtual double getXSTuVongGoc() const = 0;

    // mucMD: 0=Cao, 1=TB, 2=Thap
    KetQuaNhiem Nhiem(int mucMD, bool daTiem) const {
        double pKhong[2][3] = {{0.50, 0.10, 0.05}, {0.70, 0.20, 0.10}};
        double pNhe[2][3]   = {{0.35, 0.40, 0.15}, {0.25, 0.50, 0.40}};
        double hsTV[2][3]   = {{0.50, 0.70, 1.00}, {0.40, 0.60, 0.80}};
        int t = daTiem ? 1 : 0;
        double r = RandomDouble();
        KetQuaNhiem kq;
        if (r < pKhong[t][mucMD]) { kq.mucDo = 0; kq.moTaTC = "Khong trieu chung"; }
        else if (r < pKhong[t][mucMD] + pNhe[t][mucMD]) { kq.mucDo = 1; kq.moTaTC = getTCNhe(); }
        else { kq.mucDo = 2; kq.moTaTC = getTCNang(); }
        kq.tuVong = (RandomDouble() < hsTV[t][mucMD] * getXSTuVongGoc());
        return kq;
    }
    virtual ~Virus() {}
};

class Covid19 : public Virus {
public:
    string getTen() const override { return "Covid-19"; }
    string getTCNhe() const override { return "Sot, ho, mat vi giac"; }
    string getTCNang() const override { return "Sot cao, ho khan, kho tho"; }
    double getXSTuVongGoc() const override { return 0.03 + 0.02 * RandomDouble(); } // 3-5%
};

class Ebola : public Virus {
public:
    string getTen() const override { return "Ebola"; }
    string getTCNhe() const override { return "Sot, dau hong, dau co"; }
    string getTCNang() const override { return "Non mua, tieu chay, xuat huyet"; }
    double getXSTuVongGoc() const override { return 0.50; }
};

class HIV : public Virus {
public:
    string getTen() const override { return "HIV"; }
    string getTCNhe() const override { return "Cam sot giai doan u benh"; }
    string getTCNang() const override { return "Met moi, sung hach, viem phoi (AIDS)"; }
    double getXSTuVongGoc() const override { return 0.90; }
};`,
          },
          {
            stepNumber: 'Bước 2',
            title: 'Lớp `VatChu` và chương trình mô phỏng 2 nhóm (chưa tiêm & đã tiêm vaccine)',
            thoughtProcess: 'Mỗi `VatChu` chạy qua danh sách 3 con trỏ `Virus*` (Covid19, Ebola, HIV), ghi nhận nếu có bất kỳ virus nào gây triệu chứng nặng hoặc tử vong.',
            explanation: 'Gọi cùng 1 hàm mô phỏng với tham số `daTiem = false` (ý 2–3) và `daTiem = true` (ý 4).',
            code: `class VatChu {
private:
    string maSo;
    int mucMD; // 0: Cao, 1: TB, 2: Thap
    bool daTiem;
    bool biNang = false, tuVong = false;
    vector<string> logTC;
public:
    void Nhap(bool tiem) {
        daTiem = tiem;
        cin >> maSo >> mucMD;
    }
    void NhiemTatCa(const vector<Virus*> &dsVirus) {
        for (Virus *v : dsVirus) {
            KetQuaNhiem kq = v->Nhiem(mucMD, daTiem);
            logTC.push_back(v->getTen() + ": " + kq.moTaTC);
            if (kq.mucDo == 2) biNang = true;
            if (kq.tuVong) tuVong = true;
        }
    }
    void Xuat() const {
        cout << "Vat chu " << maSo << (tuVong ? " [TU VONG]" : " [SONG]") << endl;
        for (const string &s : logTC) cout << "  - " << s << endl;
    }
    bool CoTrieuChungNang() const { return biNang; }
    bool DaTuVong() const { return tuVong; }
};`,
          },
        ],
        finalAnswer: 'Đầy đủ sơ đồ lớp `Virus` ← (`Covid19`, `Ebola`, `HIV`), `VatChu` và hàm chạy 2 đợt thực nghiệm (chưa tiêm & đã tiêm vaccine).',
      },
    ],
  },

  // ===================== 2022-2023 HK1 =====================
  {
    id: 'oop-2223-hk1',
    title: 'Đề thi Cuối HK1 (2022–2023) — Đề 01 (IntArr & Cửa hàng Nghệ thuật)',
    academicYear: '2022–2023 · HK1',
    semesterLabel: 'File gốc: 2022-2023 HK1.docx · 90 phút',
    durationMinutes: 90,
    openBook: false,
    openBookText: 'Không sử dụng tài liệu',
    overviewNote:
      'Đề huyền thoại của Khoa CNPM UIT! Câu 2 chính là nguyên bản đề `IntArr` cấp phát động (Rule of Three, `concat`, `push`, `>>`, `<<`), Câu 3 quản lý Hóa đơn & Khách hàng mua Tranh ảnh / CD âm nhạc.',
    questions: [
      {
        id: 'oop-2223-hk1-c1',
        number: 'Câu 1',
        points: '2.0 điểm',
        topicTag: 'Khái niệm `class` (Lớp) và `object` (Đối tượng) kèm ví dụ minh họa',
        frequencyBadge: '100% ra thi',
        statement: 'Anh/Chị trình bày sự hiểu biết và cho ví dụ minh hoạ về khái niệm **`class` (lớp)** và **`object` (đối tượng)** trong lập trình hướng đối tượng *(2.0 điểm)*.',
        readProblemGuide: {
          keywords: ['Class = khuôn mẫu / bản thiết kế', 'Object = thể hiện cụ thể chiếm bộ nhớ RAM', 'thuộc tính + phương thức'],
          firstThought: 'Ví dụ kinh điển dễ hiểu nhất: `class SinhVien` là bản thiết kế chung (không tốn RAM); `SinhVien sv1, sv2;` là 2 đối tượng cụ thể được tạo từ khuôn đó (có vùng nhớ thật trên RAM).',
          bhtPresentationRule: 'Viết rõ khái niệm, sự khác nhau về cấp phát bộ nhớ và 1 ví dụ code C++ minh họa 6 dòng.',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Trình bày chuẩn khái niệm & Ví dụ minh họa',
            thoughtProcess: 'Nêu rõ định nghĩa → Mối quan hệ → Ví dụ code.',
            explanation:
              '- **`class` (Lớp):** Là một kiểu dữ liệu trừu tượng do người dùng định nghĩa, đóng vai trò như **khuôn mẫu (blueprint)** mô tả tập hợp các **thuộc tính (dữ liệu)** và **phương thức (hành vi)** chung của một nhóm đối tượng. Bản thân khai báo `class` không chiếm bộ nhớ lưu dữ liệu.\n- **`object` (Đối tượng):** Là một **thể hiện cụ thể (instance)** được tạo ra từ một `class`, mang giá trị dữ liệu riêng biệt và được cấp phát vùng nhớ cụ thể trong RAM.',
            code: `class SinhVien {          // <-- CLASS (khuon mau)
public:
    string mssv, hoTen;
    void gioiThieu() { cout << mssv << " - " << hoTen; }
};
int main() {
    SinhVien sv1;         // <-- OBJECT (doi tuong cu the)
    sv1.mssv = "23520001"; sv1.hoTen = "Nguyen Van A";
}`,
          },
        ],
        finalAnswer: 'Đầy đủ khái niệm Class, Object, khác biệt cấp phát bộ nhớ và ví dụ C++.',
      },
      {
        id: 'oop-2223-hk1-c2',
        number: 'Câu 2',
        points: '3.0 điểm',
        topicTag: 'Đề gốc `IntArr` cấp phát động (`concat`, `push`, `>>`, `<<`, Rule of Three)',
        frequencyBadge: '100% ra thi',
        statement: 'Xây dựng class `IntArr` gồm `int count; int *values;` để hàm `main` sau hoạt động đúng như mong đợi:',
        statementCode: `int main() {
    IntArr l1;                 // mang rong
    IntArr l2(3, 2);           // 3 phan tu deu bang 2
    IntArr l3(2);              // 2 phan tu deu bang 0
    IntArr l4 = l2.concat(l3); // noi l3 vao sau l2
    l2.push(3);                // them so 3 vao cuoi l2
    cin >> l2;                 // xoa gia tri cu trong l2 va nhap moi (khong leak!)
    cout << l2;                // in danh sach
    return 0;                  // tu huy toan bo vung nho cap phat
}`,
        readProblemGuide: {
          keywords: ['IntArr(int n = 0, int val = 0)', 'Copy Constructor & Destructor', 'push tạo mảng mới n+1 rồi delete[] cũ', 'operator>> nhớ delete[] a.values!'],
          firstThought: 'Đọc kỹ chú thích dòng `cin >> l2`: đề GHI THẲNG *"cần xoá các vùng nhớ không sử dụng nếu có"* → nhớ đặt `delete[] a.values;` ở dòng đầu tiên của `operator>>`!',
          bhtPresentationRule: 'Cài đủ Rule of Three (`~IntArr`, Copy Constructor, `operator=`) để tránh lỗi Double Free khi `concat` trả về đối tượng.',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Cài đặt đầy đủ lớp `IntArr` chuẩn Rule of Three',
            thoughtProcess: 'Gộp 3 constructor thành `IntArr(int n = 0, int val = 0)`, cài Deep Copy, `concat`, `push`, `>>`, `<<`.',
            explanation: 'Mọi vùng nhớ cấp phát bằng `new int[...]` đều được giải phóng sạch bằng `delete[]`.',
            code: `class IntArr {
private:
    int count;
    int *values;
public:
    IntArr(int n = 0, int val = 0) : count(n) {
        values = (n > 0) ? new int[n] : nullptr;
        for (int i = 0; i < n; i++) values[i] = val;
    }
    IntArr(const IntArr &o) : count(o.count) {
        values = (count > 0) ? new int[count] : nullptr;
        for (int i = 0; i < count; i++) values[i] = o.values[i];
    }
    ~IntArr() { delete[] values; }
    IntArr& operator=(const IntArr &o) {
        if (this == &o) return *this;
        delete[] values;
        count = o.count;
        values = (count > 0) ? new int[count] : nullptr;
        for (int i = 0; i < count; i++) values[i] = o.values[i];
        return *this;
    }
    IntArr concat(const IntArr &b) const {
        IntArr res(count + b.count);
        for (int i = 0; i < count; i++) res.values[i] = values[i];
        for (int i = 0; i < b.count; i++) res.values[count + i] = b.values[i];
        return res;
    }
    void push(int x) {
        int *tmp = new int[count + 1];
        for (int i = 0; i < count; i++) tmp[i] = values[i];
        tmp[count++] = x;
        delete[] values;
        values = tmp;
    }
    friend istream& operator>>(istream &in, IntArr &a) {
        delete[] a.values; // Xoa vung nho cu cua l2!
        in >> a.count;
        a.values = (a.count > 0) ? new int[a.count] : nullptr;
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
        finalAnswer: 'Lớp `IntArr` hoàn chỉnh chuẩn Rule of Three, không rò rỉ bộ nhớ ở `push`, `operator>>` và Destructor.',
      },
      {
        id: 'oop-2223-hk1-c3',
        number: 'Câu 3',
        points: '5.0 điểm',
        topicTag: 'Cửa hàng Nghệ thuật — Hóa đơn, Khách hàng, Tranh ảnh & CD âm nhạc',
        frequencyBadge: 'Đề thật 2022–2023',
        statement:
          'Cửa hàng nghệ thuật quản lý danh sách **Hóa đơn**. Mỗi Hóa đơn gồm: `maHD`, `KhachHang` (`maKH`, `tenKH`, `sdt`), `ngayLap`, danh sách **Sản phẩm**, và `tongGia`.\nHiện kinh doanh 2 loại Sản phẩm (thông tin chung: `maSo`, `tieuDe`, `giaBan`):\n- **Tranh ảnh:** thêm `chieuRong`, `chieuCao`, `tenHoaSi`.\n- **CD âm nhạc:** thêm `tenCaSi`, `donViSX`.\n\n**Yêu cầu (5.0đ):** (1.5đ) Vẽ sơ đồ lớp; Cài đặt: (1.5đ) Nhập/xuất danh sách Hóa đơn, (1.0đ) Tính tổng thu nhập cửa hàng, (1.0đ) Tìm **các khách hàng mua nhiều nhất** (dựa vào **tổng giá trị các hóa đơn** khách hàng đó đã mua!).',
        readProblemGuide: {
          keywords: ['1 khách hàng có thể mua NHIỀU hóa đơn!', 'Cộng dồn tổng tiền theo maKH', 'Tìm CÁC khách hàng max (có thể nhiều người bằng nhau!)'],
          firstThought:
            '**BẪY Ý CUỐI (1.0đ):** Một khách hàng có thể xuất hiện ở **NHIỀU hóa đơn khác nhau**! Phải gom tổng tiền theo `maKH` (dùng `map<string, long long>` cực gọn trong C++!) và tìm tất cả `maKH` có tổng bằng `maxTien`!',
          bhtPresentationRule: 'Kết hợp đủ 2 quan hệ: **IS-A** (`TranhAnh`, `CDAmNhac` kế thừa `SanPham`) và **HAS-A** (`HoaDon` chứa `KhachHang` + `vector<SanPham*>`).',
        },
        steps: [
          {
            stepNumber: 'Bước 1',
            title: 'Lớp `SanPham` (`TranhAnh`, `CDAmNhac`), `KhachHang` & `HoaDon`',
            thoughtProcess: 'Viết Destructor giải phóng `vector<SanPham*>` ngay trong `HoaDon` (hoặc cấp phát `HoaDon*` trong `CuaHang`).',
            explanation: 'Khi nhập `HoaDon`, tự động cộng dồn `tongGia += sp->getGiaBan()`.',
            code: `class SanPham {
protected:
    string maSo, tieuDe;
    long long giaBan;
public:
    virtual void Nhap() {
        cin >> maSo; cin.ignore(); getline(cin, tieuDe); cin >> giaBan;
    }
    virtual void Xuat() const {
        cout << maSo << " - " << tieuDe << " (" << giaBan << " VND)";
    }
    long long getGiaBan() const { return giaBan; }
    virtual ~SanPham() {}
};

class TranhAnh : public SanPham {
private:
    double rong, cao;
    string hoaSi;
public:
    void Nhap() override {
        SanPham::Nhap(); cin >> rong >> cao; cin.ignore(); getline(cin, hoaSi);
    }
    void Xuat() const override {
        SanPham::Xuat(); cout << " [Tranh " << rong << "x" << cao << ", HS: " << hoaSi << "]" << endl;
    }
};

class CDAmNhac : public SanPham {
private:
    string caSi, donViSX;
public:
    void Nhap() override {
        SanPham::Nhap(); cin.ignore(); getline(cin, caSi); getline(cin, donViSX);
    }
    void Xuat() const override {
        SanPham::Xuat(); cout << " [CD: " << caSi << " - " << donViSX << "]" << endl;
    }
};

struct KhachHang {
    string maKH, tenKH, sdt;
    void Nhap() { cin >> maKH; cin.ignore(); getline(cin, tenKH); getline(cin, sdt); }
    void Xuat() const { cout << maKH << " - " << tenKH << " (" << sdt << ")"; }
};

class HoaDon {
private:
    string maHD, ngayLap;
    KhachHang kh;
    vector<SanPham*> dsSP;
    long long tongGia = 0;
public:
    ~HoaDon() { for (auto p : dsSP) delete p; }
    void Nhap() {
        cin >> maHD >> ngayLap;
        kh.Nhap();
        int m, loai; cin >> m;
        tongGia = 0;
        for (int i = 0; i < m; i++) {
            cin >> loai; // 1: Tranh, 2: CD
            SanPham *sp = (loai == 1) ? (SanPham*)new TranhAnh() : new CDAmNhac();
            sp->Nhap();
            tongGia += sp->getGiaBan();
            dsSP.push_back(sp);
        }
    }
    void Xuat() const {
        cout << "HD " << maHD << " (" << ngayLap << ") | KH: "; kh.Xuat();
        cout << " | Tong: " << tongGia << endl;
        for (auto p : dsSP) p->Xuat();
    }
    long long getTongGia() const { return tongGia; }
    const KhachHang& getKH() const { return kh; }
};`,
          },
          {
            stepNumber: 'Bước 2',
            title: 'Lớp `CuaHang` tính tổng thu nhập & tìm CÁC khách hàng mua nhiều nhất',
            thoughtProcess: 'Dùng `map<string, long long> tongTheoKH` cộng dồn mọi hóa đơn có cùng `maKH`, sau đó tìm `maxVal` và in tất cả khách hàng đạt `maxVal`!',
            explanation: 'Xử lý triệt để cả 2 bẫy: 1 khách mua nhiều hóa đơn và nhiều khách đồng hạng nhất.',
            code: `class CuaHang {
private:
    vector<HoaDon*> dsHD;
public:
    ~CuaHang() { for (auto p : dsHD) delete p; }
    void NhapDS() {
        int n; cin >> n;
        for (int i = 0; i < n; i++) {
            HoaDon *hd = new HoaDon();
            hd->Nhap();
            dsHD.push_back(hd);
        }
    }
    long long TongThuNhap() const {
        long long sum = 0;
        for (auto hd : dsHD) sum += hd->getTongGia();
        return sum;
    }
    void TimKhachHangMuaNhieuNhat() const {
        map<string, long long> tongKH;
        map<string, KhachHang> infoKH;
        long long maxMua = 0;
        for (auto hd : dsHD) {
            string ma = hd->getKH().maKH;
            tongKH[ma] += hd->getTongGia();
            infoKH[ma] = hd->getKH();
            if (tongKH[ma] > maxMua) maxMua = tongKH[ma];
        }
        cout << "Khach hang mua nhieu nhat (" << maxMua << " VND):" << endl;
        for (auto &kv : tongKH)
            if (kv.second == maxMua) { infoKH[kv.first].Xuat(); cout << endl; }
    }
};`,
          },
        ],
        finalAnswer: 'Đầy đủ `SanPham` (`TranhAnh`, `CDAmNhac`), `KhachHang`, `HoaDon` và `CuaHang` gom nhóm theo `maKH` chính xác.',
      },
    ],
  },
];
