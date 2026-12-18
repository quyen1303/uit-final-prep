import { SubjectData } from '@/types/course';

export const ma005Data: SubjectData = {
  id: 'ma005',
  code: 'MA005',
  name: 'Xác suất Thống kê (MA005)',
  shortName: 'XSTK (MA005)',
  tagline: 'Bấm Casio 580VN X thần tốc · Sơ đồ chọn Z/T trong 3 giây · Sổ tay A4 mang vào phòng thi',
  accent: {
    primary: '#d97706',
    badgeBg: 'bg-amber-100 dark:bg-amber-950/60',
    badgeText: 'text-amber-800 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-800/60',
    gradient: 'from-amber-500 to-orange-600',
  },
  examMeta: {
    duration: '90 phút',
    openBook: true,
    openBookNote: 'ĐƯỢC SỬ DỤNG TÀI LIỆU GIẤY (giáo trình, vở ghi, sổ tay công thức A4, bảng tra Z / Student / Chi-square)',
    format: '4–5 Câu Tự luận kết hợp bấm Casio & tra bảng phân phối',
    finalWeight: '50% tổng điểm môn (Giữa kỳ 3 chương đầu · Cuối kỳ tập trung 3 chương cuối)',
    focusScope: 'Chương 4 (Vector ngẫu nhiên rời rạc & liên tục), Chương 5 (Ước lượng khoảng, Cỡ mẫu, Kiểm định giả thuyết), Chương 6 (Hồi quy tuyến tính & Tương quan)',
  },
  overallRuleSummary:
    'Xác suất Thống kê MA005 UIT là môn ĐƯỢC MANG TÀI LIỆU, nhưng sinh viên vẫn rớt nhiều vì KHÔNG BIẾT CHỌN ĐÚNG CÔNG THỨC (nhầm bảng $Z$ với $t$, nhầm $\\alpha$ với $\\alpha/2$) và mất thời gian bấm số liệu thủ công. Đề cuối kỳ 2021–2025 xoay quanh đúng 3 chương cuối: (1) Vector ngẫu nhiên $(X,Y)$ rời rạc/liên tục (3–4đ), (2) Ước lượng khoảng & Cỡ mẫu tối thiểu (2–2.5đ), (3) Kiểm định giả thuyết 5 bước (2–2.5đ), và (4) Hồi quy tuyến tính đơn (1.5–2đ).',
  oneNightStrategy: {
    targetPass: 'Làm chủ quy trình bấm Casio 580VN X (`MENU 6`) cho Hồi quy tuyến tính (ăn ngay 1.5–2đ) + Bảng phân phối rời rạc $(X,Y)$ (2đ) + Ước lượng khoảng kỳ vọng/tỷ lệ (2.5đ) → chắc chắn >= 6.5 điểm.',
    targetHigh: 'In sẵn Sổ tay A4 có Cây quyết định $Z/T$ + Bảng tra giá trị tới hạn thường gặp ($z_{0.025} = 1.96, z_{0.05} = 1.645, z_{0.005} = 2.576$), thành thạo Kiểm định 5 bước (1 mẫu, 2 mẫu, Chi-square) và tích phân hàm mật độ đồng thời → 9.0–10 điểm.',
    goldenRules: [
      'Quy tắc UIT Knowledge — Ước lượng luôn dùng $\\alpha/2$, còn Kiểm định: 2 phía ($\\neq$) dùng $\\alpha/2$, 1 phía ($>$ hoặc $<$) dùng $\\alpha$!',
      'Chọn bảng $Z$ hay $t$ cho Trung bình $\\mu$: Biết $\\sigma$ → dùng $Z$; Chưa biết $\\sigma$ nhưng $n \\ge 30$ → dùng $Z$ (thay $\\sigma$ bằng $s$); Chưa biết $\\sigma$ và $n < 30$ → BẮT BUỘC dùng Student $t^{(n-1)}$!',
      'Bài tìm cỡ mẫu tối thiểu $n$: Ra số thập phân (kể cả $142.03$) LUÔN LÀM TRÒN LÊN thành $143$!',
      'Câu Hồi quy tuyến tính: Bấm Casio `MENU → 6 → 2 (y = a + bx)` nhập bảng $(x, y)$, bấm `OPTN → 3 (Regression Calc)` lấy ngay $a, b, r$, bấm `OPTN → 2` lấy $\\bar{x}, \\bar{y}, \\sum x, \\sum x^2, \\sum xy$ điền vào bài làm — 2 phút ăn trọn 2 điểm!',
    ],
  },
  examPatterns: [
    {
      id: 'ma005-p1',
      slot: 'Câu 1–2 · 3.0 – 4.0 điểm',
      title: 'Vector ngẫu nhiên 2 chiều $(X, Y)$ — Rời rạc & Liên tục',
      points: '3.0 – 4.0 điểm',
      frequency: 100,
      priority: 'must-have',
      description:
        'Gồm 1 câu bảng phân phối đồng thời rời rạc (tính phân phối biên, kiểm tra độc lập, kỳ vọng có điều kiện $E(X|Y=y)$) và/hoặc 1 câu hàm mật độ đồng thời $f(x,y)$ (tìm $c$, mật độ biên, xác suất trên miền).',
      subtypes: [
        'Rời rạc: Cộng hàng ra $p_{i\\cdot} = P(X=x_i)$, cộng cột ra $p_{\\cdot j} = P(Y=y_j)$',
        'Kiểm tra độc lập: chỉ cần chỉ ra 1 ô $p_{ij} \\neq p_{i\\cdot} \\cdot p_{\\cdot j}$ là kết luận NGAY không độc lập!',
        'Tính $E(X), E(Y), \\text{Cov}(X,Y) = E(XY) - E(X)E(Y)$ và hệ số tương quan $\\rho(X,Y)$',
        'Liên tục: $\\iint_D f(x,y)\\,dxdy = 1 \\Rightarrow$ tìm $c$; $f_X(x) = \\int f(x,y)\\,dy$',
      ],
      yearlyTrend: '100% các đề cuối kỳ MA005 UIT 2021–2025 mở màn bằng 1–2 câu Vector ngẫu nhiên.',
      uitKnowledgeTip:
        'UIT Knowledge nhắc: Để chứng minh $X, Y$ KHÔNG độc lập, cứ nhìn ngay ô nào trong bảng có số $0$ (mà tổng hàng và tổng cột đều khác $0$) → $0 \\neq p_{i\\cdot} \\cdot p_{\\cdot j}$ → kết luận trong 10 giây!',
      bhtTip:
        'Với hàm mật độ biên $f_X(x)$, luôn ghi rõ hai nhánh: công thức khi $x \\in [a, b]$ và "$0$, nếu ngược lại" để không mất 0.25đ trình bày.',
    },
    {
      id: 'ma005-p2',
      slot: 'Câu 3 · 2.0 – 2.5 điểm',
      title: 'Ước lượng khoảng tin cậy & Tìm cỡ mẫu tối thiểu $n$',
      points: '2.0 – 2.5 điểm',
      frequency: 100,
      priority: 'high-trap',
      description:
        'Ước lượng khoảng đối xứng (hoặc 1 phía) cho trung bình $\\mu$ và tỷ lệ $p$ với độ tin cậy $1 - \\alpha$ (thường 95% hoặc 99%), kèm ý (b) tìm cỡ mẫu tối thiểu $n$ để sai số không vượt quá $\\varepsilon_0$.',
      subtypes: [
        'Ước lượng $\\mu$ (3 TH): Biết $\\sigma$ ($z_{\\alpha/2}$), Chưa biết $\\sigma$ & $n \\ge 30$ ($z_{\\alpha/2}$ với $s$), Chưa biết $\\sigma$ & $n < 30$ ($t_{\\alpha/2}^{(n-1)}$)',
        'Ước lượng tỷ lệ $p$: $f \\pm z_{\\alpha/2}\\sqrt{\\frac{f(1-f)}{n}}$ với $f = k/n$',
        'Tìm cỡ mẫu $n$: $n \\ge \\left(\\frac{z_{\\alpha/2}\\cdot s}{\\varepsilon_0}\\right)^2$ hoặc $n \\ge \\frac{z_{\\alpha/2}^2 \\cdot f(1-f)}{\\varepsilon_0^2}$ (chưa biết $f$ dùng $0.25$)',
      ],
      yearlyTrend: 'Xuất hiện 100% các đề thi cuối kỳ; ý tìm cỡ mẫu $n$ xuất hiện trong >85% đề gần đây.',
      uitKnowledgeTip:
        'Đọc kỹ đề cho "độ dài khoảng tin cậy $L$" hay "sai số ước lượng $\\varepsilon$"! Nhớ $L = 2\\varepsilon \\Rightarrow \\varepsilon = L/2$. Nhầm chỗ này sai cỡ mẫu gấp 4 lần!',
      bhtTip:
        'Khi bấm Casio `MENU 6 → 1 (1-Variable)` trên bảng dữ liệu mẫu, nhớ lấy độ lệch chuẩn MẪU HIỆU CHỈNH là **$s_x$** (chia $n-1$), TUYỆT ĐỐI KHÔNG lấy $\\sigma_x$ (chia $n$)!',
    },
    {
      id: 'ma005-p3',
      slot: 'Câu 4 · 2.0 – 2.5 điểm',
      title: 'Kiểm định giả thuyết thống kê (Quy trình 5 bước)',
      points: '2.0 – 2.5 điểm',
      frequency: 100,
      priority: 'high-trap',
      description:
        'Kiểm định giả thuyết về trung bình $\\mu$, tỷ lệ $p$ (1 tổng thể hoặc so sánh 2 tổng thể độc lập), hoặc kiểm định Chi-square $\\chi^2$ về sự phù hợp/tính độc lập.',
      subtypes: [
        'Kiểm định 1 trung bình $\\mu = \\mu_0$ (Z-test hoặc t-test)',
        'Kiểm định 1 tỷ lệ $p = p_0$: $Z_{\\text{qs}} = \\frac{f - p_0}{\\sqrt{p_0(1-p_0)/n}}$ (LƯU Ý mẫu dùng $p_0$, KHÔNG dùng $f$!)',
        'Kiểm định so sánh 2 trung bình / 2 tỷ lệ độc lập',
        'Đọc từ khóa tiếng Việt để chọn $H_1$: "khác/thay đổi" ($\\neq$), "tăng/cao hơn" ($>$), "giảm/thấp hơn" ($<$)',
      ],
      yearlyTrend: '100% các kỳ thi cuối kỳ MA005 có ít nhất 1 câu kiểm định (2.0–2.5đ).',
      uitKnowledgeTip:
        'Bẫy kinh điển kiểm định tỷ lệ $p$: Trong công thức Ước lượng dùng $\\sqrt{\\frac{f(1-f)}{n}}$, còn trong Kiểm định BẮT BUỘC dùng $\\sqrt{\\frac{p_0(1-p_0)}{n}}$!',
      bhtTip:
        'Trình bày đủ 5 bước: (1) Đặt $H_0, H_1$, (2) Tiêu chuẩn kiểm định, (3) Miền bác bỏ $W_\\alpha$, (4) Tính giá trị quan sát, (5) Kết luận bằng lời theo câu hỏi của đề bài (VD: "Có đủ cơ sở bác bỏ ý kiến cho rằng...").',
    },
    {
      id: 'ma005-p4',
      slot: 'Câu 5 · 1.5 – 2.0 điểm',
      title: 'Tương quan & Hồi quy tuyến tính đơn (Casio 580VN X)',
      points: '1.5 – 2.0 điểm',
      frequency: 90,
      priority: 'must-have',
      description:
        'Cho bảng số liệu cặp $(x_i, y_i)$ ($n = 6..10$). Yêu cầu lập phương trình đường thẳng hồi quy mẫu $\\hat{y} = a + bx$, tính hệ số tương quan $r$ và dự báo $y$ khi cho $x_0$.',
      subtypes: [
        'Tính $\\bar{x}, \\bar{y}, S_{xx}, S_{yy}, S_{xy}$ (bằng Casio `MENU 6 → 2`)',
        'Viết phương trình hồi quy $\\hat{y} = a + bx$ (chú ý Casio ghi $y = a + bx$: $a$ là hệ số tự do, $b$ là hệ số góc!)',
        'Tính $r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$ và nhận xét mức độ tương quan tuyến tính (chặt nếu $|r| \\ge 0.8$)',
        'Dự báo giá trị $y$ khi $x = x_0$: thế thẳng $x_0$ vào $\\hat{y} = a + bx_0$',
      ],
      yearlyTrend: 'Gần như kỳ nào cũng có ở câu cuối cùng — câu dễ ăn trọn điểm nhất toàn đề nhờ Casio!',
      uitKnowledgeTip:
        'Cẩn thận ký hiệu Casio fx-580VN X: máy hiện `y = a + bx`, nghĩa là **`b` mới là hệ số đứng trước $x$**! Rất nhiều bạn chép nhầm thành $\\hat{y} = ax + b$ đảo ngược hai số!',
      bhtTip:
        'Đừng chỉ ghi đáp số $a, b$ từ máy! Hãy chép 5 con số $\\sum x, \\sum y, \\sum x^2, \\sum y^2, \\sum xy$ từ màn hình `OPTN → 2` vào bài rồi thế vào công thức để ăn trọn 100% điểm trình bày!',
    },
  ],
  pastExamHistory: [
    {
      year: '2021–2022',
      semester: 'HK2',
      highlights: [
        'Câu 1: Bảng phân phối đồng thời $(X, Y)$ — xét độc lập & tính $E(X|Y=1)$',
        'Câu 2: Hàm mật độ $f(x,y) = c(x+y)$ trên $[0,1]\\times[0,1]$ — tìm $c$ và $P(X > Y)$',
        'Câu 3: Ước lượng khoảng tin cậy 95% cho trung bình ($n = 25$, dùng Student $t^{(24)}$) & tìm $n$',
        'Câu 4: Kiểm định tỷ lệ 1 tổng thể (1 phía) & Hồi quy tuyến tính đơn',
      ],
      keyTakeaway: 'Mẫu $n = 25 < 30$ chưa biết $\\sigma$ là bẫy kinh điển ép dùng bảng Student $t$.',
    },
    {
      year: '2022–2023',
      semester: 'HK2',
      highlights: [
        'Câu 1: Vector ngẫu nhiên rời rạc tính $\\text{Cov}(X,Y)$ và hệ số tương quan $\\rho$',
        'Câu 2: Ước lượng tỷ lệ sản phẩm đạt chuẩn (độ tin cậy 99%) & tìm cỡ mẫu khi chưa biết $f$',
        'Câu 3: Kiểm định so sánh trung bình 2 tổng thể độc lập ($n_1, n_2 \\ge 30$)',
        'Câu 4: Lập phương trình hồi quy tuyến tính & dự báo doanh thu',
      ],
      keyTakeaway: 'Chú ý ý tìm cỡ mẫu tỷ lệ khi chưa có mẫu sơ bộ: dùng $p(1-p) \\le 0.25$.',
    },
    {
      year: '2023–2024',
      semester: 'HK2',
      highlights: [
        'Câu 1: Vector ngẫu nhiên rời rạc + liên tục $f(x,y) = c\\,e^{-(x+2y)}$ trên $x>0, y>0$',
        'Câu 2: Cho bảng tần số mẫu phân tổ → bấm Casio lấy $\\bar{x}, s_x$ → ước lượng $\\mu$',
        'Câu 3: Kiểm định giả thuyết trung bình 1 phía + Kiểm định Chi-square tính độc lập',
        'Câu 4: Hồi quy tuyến tính & nhận xét hệ số tương quan $r$',
      ],
      keyTakeaway: 'Dữ liệu bảng phân tổ (có tần số $n_i$) phải bật cột Frequency trên Casio (`SHIFT → MENU → ↓ → 3: Statistics → 1: ON`).',
    },
    {
      year: '2024–2025',
      semester: 'HK2',
      highlights: [
        'Câu 1: Bảng đồng thời $(X, Y)$ rời rạc: tìm phân phối biên, $P(X+Y \\le 2)$, xét độc lập',
        'Câu 2: Ước lượng khoảng 95% cho $\\mu$ & cỡ mẫu để độ dài khoảng tin cậy không quá $L$',
        'Câu 3: Kiểm định tỷ lệ 2 tổng thể (so sánh 2 phương pháp) ở mức ý nghĩa $\\alpha = 5\\%$',
        'Câu 4: Hồi quy tuyến tính đơn và dự báo',
      ],
      keyTakeaway: 'Bẫy "độ dài khoảng tin cậy $L = 2\\varepsilon$" liên tục lặp lại ở Câu 2.',
    },
  ],
  lessons: [
    {
      id: 'ma005-l1',
      chapter: 'Chuyên đề 1 · Ăn chắc 3.5đ mở màn',
      title: 'Vector ngẫu nhiên $(X, Y)$ Rời rạc & Liên tục',
      examWeight: '3.0 – 4.0 điểm (100% ra thi)',
      difficulty: 'Trung bình',
      styleTag: 'UIT Knowledge',
      summary:
        'Thành thạo đọc bảng phân phối đồng thời, kiểm tra độc lập trong 10 giây, tính kỳ vọng có điều kiện và tìm hằng số $c$ của hàm mật độ 2 chiều.',
      keyFormulasOrSyntax: [
        {
          label: 'Vector rời rạc: Phân phối biên, Độc lập & Hiệp phương sai',
          math: 'p_{i\\cdot} = \\sum_j p_{ij}, \\quad p_{\\cdot j} = \\sum_i p_{ij}, \\quad \\text{Độc lập} \\iff p_{ij} = p_{i\\cdot} p_{\\cdot j}\\;\\forall i,j',
        },
        {
          label: 'Kỳ vọng có điều kiện & Hệ số tương quan',
          math: 'P(X=x_i \\mid Y=y_j) = \\frac{p_{ij}}{p_{\\cdot j}}, \\qquad \\text{Cov}(X,Y) = E(XY) - E(X)E(Y), \\qquad \\rho = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y}',
        },
        {
          label: 'Vector liên tục: Tìm hằng số $c$ & Mật độ biên',
          math: '\\iint_{\\mathbb{R}^2} f(x,y)\\,dxdy = 1, \\qquad f_X(x) = \\int_{-\\infty}^{+\\infty} f(x,y)\\,dy',
        },
      ],
      methodSteps: [
        'Bước 1 (Bảng rời rạc): Kẻ thêm 1 cột tổng bên phải ($p_{i\\cdot}$) và 1 hàng tổng bên dưới ($p_{\\cdot j}$). Kiểm tra tổng tất cả phải đúng bằng $1$!',
        'Bước 2 (Xét độc lập): Tìm ngay ô có xác suất $0$ (nếu có) để chứng minh không độc lập. Nếu không có ô $0$, nhân chéo từng ô $p_{i\\cdot} \\cdot p_{\\cdot j}$ so với $p_{ij}$.',
        'Bước 3 (Tính $E(X|Y=y_j)$): Chỉ nhìn duy nhất cột $Y = y_j$, chia từng số trong cột đó cho tổng cột $p_{\\cdot j}$, rồi nhân với $x_i$ tương ứng và cộng lại.',
      ],
      workedExample: {
        problemTitle: 'Câu 1 chuẩn Đề Cuối kỳ MA005 — Bảng đồng thời rời rạc',
        problemStatement:
          'Cho bảng phân phối đồng thời của $(X, Y)$: với $X \\in \\{0, 1\\}, Y \\in \\{1, 2\\}$ có $P(0,1)=0.2,\\; P(0,2)=0.3,\\; P(1,1)=0.1,\\; P(1,2)=0.4$.\n(a) Tìm phân phối biên và xét tính độc lập của $X, Y$.\n(b) Tính $E(X \\mid Y = 2)$ và $\\text{Cov}(X, Y)$.',
        steps: [
          {
            title: 'Bước 1: Lập phân phối biên & Xét độc lập',
            content:
              '- Phân phối biên của $X$: $P(X=0) = 0.2 + 0.3 = 0.5$; $P(X=1) = 0.1 + 0.4 = 0.5$.\n- Phân phối biên của $Y$: $P(Y=1) = 0.2 + 0.1 = 0.3$; $P(Y=2) = 0.3 + 0.4 = 0.7$.\n- Kiểm tra ô $(0, 1)$: $P(X=0, Y=1) = 0.2 \\neq P(X=0)P(Y=1) = 0.5 \\times 0.3 = 0.15 \\implies X, Y$ **KHÔNG độc lập**.',
          },
          {
            title: 'Bước 2: Tính $E(X \\mid Y = 2)$',
            content:
              'Tại cột $Y = 2$ (tổng cột $0.7$): $P(X=0 \\mid Y=2) = \\frac{0.3}{0.7} = \\frac{3}{7}$; $P(X=1 \\mid Y=2) = \\frac{0.4}{0.7} = \\frac{4}{7}$.\n$$E(X \\mid Y = 2) = 0 \\cdot \\frac{3}{7} + 1 \\cdot \\frac{4}{7} = \\frac{4}{7} \\approx 0.5714$$',
          },
          {
            title: 'Bước 3: Tính $\\text{Cov}(X, Y)$',
            content:
              '- $E(X) = 0(0.5) + 1(0.5) = 0.5$.\n- $E(Y) = 1(0.3) + 2(0.7) = 1.7$.\n- $E(XY) = 0\\cdot 1(0.2) + 0\\cdot 2(0.3) + 1\\cdot 1(0.1) + 1\\cdot 2(0.4) = 0.9$.\n$$\\text{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0.9 - (0.5)(1.7) = 0.05$$',
          },
        ],
        finalAnswer: '$X, Y$ không độc lập · $E(X\\mid Y=2) = 4/7$ · $\\text{Cov}(X,Y) = 0.05$',
      },
      commonTraps: [
        'Quên chia cho $P(Y = y_j)$ khi tính $E(X \\mid Y = y_j)$.',
        'Khi đề cho $X, Y$ độc lập mới được dùng $E(XY) = E(X)E(Y)$; nếu chưa chứng minh độc lập thì BẮT BUỘC tính $E(XY) = \\sum\\sum x_i y_j p_{ij}$.',
        'Nhầm $V(X) = E(X^2) - [E(X)]^2$ thành $E(X^2) - E(X)$.',
      ],
      channelInsight: {
        uitKnowledge: 'Nhớ kiểm tra tổng tất cả xác suất có điều kiện trong cột $Y = y_j$ phải đúng bằng $1$ ($\\frac{3}{7} + \\frac{4}{7} = 1$) trước khi nhân tìm kỳ vọng!',
        bhtCnpm: 'Luôn dùng ký hiệu chính xác $p_{i\\cdot}, p_{\\cdot j}$ và ghi rõ câu kết luận "Vì tồn tại $p_{11} \\neq p_{1\\cdot}p_{\\cdot 1}$ nên $X, Y$ không độc lập".',
      },
    },
    {
      id: 'ma005-l2',
      chapter: 'Chuyên đề 2 · Cây Quyết Định Vàng (4.5đ)',
      title: 'Ước lượng khoảng, Cỡ mẫu & Kiểm định giả thuyết 5 bước',
      examWeight: '4.0 – 5.0 điểm (100% ra thi)',
      difficulty: 'Trung bình',
      styleTag: 'Kết hợp cả 2 kênh',
      summary:
        'Bí kíp chọn đúng công thức trong 3 giây và quy trình trình bày 5 bước kiểm định không thể mất điểm.',
      keyFormulasOrSyntax: [
        {
          label: 'Ước lượng khoảng kỳ vọng $\\mu$ (độ tin cậy $1 - \\alpha$)',
          math: '\\text{Biết } \\sigma: \\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\quad|\\quad \\text{Chưa biết } \\sigma, n\\ge 30: \\bar{x} \\pm z_{\\alpha/2}\\frac{s}{\\sqrt{n}} \\quad|\\quad n < 30: \\bar{x} \\pm t_{\\alpha/2}^{(n-1)}\\frac{s}{\\sqrt{n}}',
        },
        {
          label: 'Ước lượng tỷ lệ $p$ & Cỡ mẫu tối thiểu $n$',
          math: 'p \\in \\left( f - z_{\\alpha/2}\\sqrt{\\frac{f(1-f)}{n}},\\; f + z_{\\alpha/2}\\sqrt{\\frac{f(1-f)}{n}} \\right), \\qquad n \\ge \\frac{z_{\\alpha/2}^2 \\cdot f(1-f)}{\\varepsilon_0^2}',
        },
        {
          label: 'Giá trị tới hạn $z$ thường gặp (thuộc lòng khỏi lật bảng!)',
          math: '1-\\alpha = 90\\% \\Rightarrow z_{0.05} = 1.645 \\quad|\\quad 95\\% \\Rightarrow z_{0.025} = 1.96 \\quad|\\quad 99\\% \\Rightarrow z_{0.005} = 2.576',
        },
      ],
      methodSteps: [
        'Bước 1 (Nhận dạng): Đề hỏi "khoảng tin cậy / ước lượng" → dùng $\\alpha/2$; đề hỏi "kiểm tra nhận định / có thể cho rằng..." → Kiểm định 5 bước.',
        'Bước 2 (Đặt $H_0, H_1$): $H_0$ LUÔN chứa dấu bằng ($\\mu = \\mu_0$ hoặc $p = p_0$). Đọc từ khóa xác định $H_1$: "khác" ($\\neq$, 2 phía $\\alpha/2$), "cao hơn/tăng" ($>$, 1 phía phải $\\alpha$), "thấp hơn/giảm" ($<$, 1 phía trái $\\alpha$).',
        'Bước 3 (Chọn miền bác bỏ $W_\\alpha$): 2 phía: $|Z_{\\text{qs}}| > z_{\\alpha/2}$; Phía phải: $Z_{\\text{qs}} > z_\\alpha$; Phía trái: $Z_{\\text{qs}} < -z_\\alpha$.',
        'Bước 4 (Tính & Kết luận): Nếu $Z_{\\text{qs}} \\in W_\\alpha \\Rightarrow$ Bác bỏ $H_0$, chấp nhận $H_1$; ngược lại $\\Rightarrow$ Chưa đủ cơ sở bác bỏ $H_0$.',
      ],
      workedExample: {
        problemTitle: 'Bài kiểm định tỷ lệ & Ước lượng cỡ mẫu chuẩn MA005 UIT',
        problemStatement:
          'Khảo sát ngẫu nhiên $n = 400$ sinh viên UIT thấy có $k = 300$ bạn sử dụng laptop hàng ngày để học.\n(a) Ước lượng tỷ lệ sinh viên dùng laptop với độ tin cậy $95\\%$.\n(b) Nếu muốn sai số ước lượng không quá $3\\%$ ở độ tin cậy $95\\%$ thì cần khảo sát thêm ít nhất bao nhiêu sinh viên?\n(c) Có ý kiến cho rằng tỷ lệ này lớn hơn $70\\%$. Kiểm định ý kiến trên với mức ý nghĩa $\\alpha = 5\\%$.',
        steps: [
          {
            title: 'Ý (a) — Ước lượng khoảng tỷ lệ 95%',
            content:
              'Tỷ lệ mẫu $f = \\frac{300}{400} = 0.75$. Với $1 - \\alpha = 0.95 \\Rightarrow \\alpha/2 = 0.025 \\Rightarrow z_{0.025} = 1.96$.\n$$\\varepsilon = 1.96 \\sqrt{\\frac{0.75 \\times 0.25}{400}} \\approx 0.0424$$\nKhoảng tin cậy $95\\%$ cho $p$ là: $(0.75 - 0.0424;\\; 0.75 + 0.0424) = (0.7076;\\; 0.7924)$.',
          },
          {
            title: 'Ý (b) — Tìm cỡ mẫu tối thiểu & Chú ý chữ "THÊM"!',
            content:
              'Với $\\varepsilon_0 = 0.03$: $$n \\ge \\frac{1.96^2 \\times 0.75 \\times 0.25}{0.03^2} = 800.33 \\implies n_{\\min} = 801$$\nVì đã khảo sát $400$ sinh viên nên cần khảo sát **thêm** ít nhất $801 - 400 = 401$ sinh viên!',
          },
          {
            title: 'Ý (c) — Kiểm định giả thuyết 5 bước (Phía phải $\\alpha = 0.05$)',
            content:
              '1. Đặt $H_0: p = 0.7$ và $H_1: p > 0.7$.\n2. Tiêu chuẩn kiểm định: $Z_{\\text{qs}} = \\frac{f - p_0}{\\sqrt{p_0(1-p_0)/n}}$.\n3. Miền bác bỏ 1 phía phải ($\\alpha = 0.05 \\Rightarrow z_{0.05} = 1.645$): $W_\\alpha = (1.645; +\\infty)$.\n4. Tính: $Z_{\\text{qs}} = \\frac{0.75 - 0.7}{\\sqrt{0.7 \\times 0.3 / 400}} \\approx 2.182$.\n5. Vì $2.182 \\in W_\\alpha$ nên bác bỏ $H_0$, chấp nhận $H_1$: **Có đủ cơ sở cho rằng tỷ lệ lớn hơn $70\\%$ ở mức ý nghĩa $5\\%$**.',
          },
        ],
        finalAnswer: '(a) $(70.76\\%, 79.24\\%)$ · (b) Thêm ít nhất $401$ SV · (c) Bác bỏ $H_0$, đồng ý tỷ lệ $> 70\\%$.',
      },
      commonTraps: [
        'Đề hỏi "cần khảo sát THÊM bao nhiêu" mà quên lấy $n_{\\min} - n_{\\text{cũ}}$!',
        'Trong kiểm định tỷ lệ (ý c), đem $f = 0.75$ thay vào mẫu số thay vì $p_0 = 0.7$!',
        'Kiểm định 1 phía ($\\alpha = 0.05$) lại tra nhầm $z_{0.025} = 1.96$ thay vì $z_{0.05} = 1.645$!',
      ],
      channelInsight: {
        uitKnowledge: 'Gặp câu tìm cỡ mẫu, đọc kỹ 2 chữ "tổng cộng" hay "khảo sát thêm" và "sai số $\\varepsilon$" hay "độ dài khoảng tin cậy $L$". Mất 3 giây đọc kỹ cứu ngay 0.5 điểm!',
        bhtCnpm: 'Trong bảng tra phân phối chuẩn của UIT hay dùng hàm Laplace $\\Phi(z)$: nhớ $\\Phi(z_{\\alpha/2}) = \\frac{1 - \\alpha}{2}$ (VD: $95\\% \\Rightarrow \\Phi(z) = 0.475 \\Rightarrow z = 1.96$)!',
      },
    },
    {
      id: 'ma005-l3',
      chapter: 'Chuyên đề 3 · Ăn trọn 2.0đ trong 3 phút bằng Casio',
      title: 'Hồi quy tuyến tính đơn & Hệ số tương quan trên Casio fx-580VN X',
      examWeight: '1.5 – 2.0 điểm (90% ra thi)',
      difficulty: 'Cơ bản',
      styleTag: 'UIT Knowledge',
      summary:
        'Công thức chuẩn kết hợp bấm máy Casio fx-580VN X ra ngay kết quả chính xác tới 4 chữ số thập phân mà không phải cộng tay từng số.',
      keyFormulasOrSyntax: [
        {
          label: 'Phương trình hồi quy tuyến tính mẫu $\\hat{y} = a + bx$',
          math: 'b = \\frac{\\overline{xy} - \\bar{x}\\bar{y}}{\\overline{x^2} - (\\bar{x})^2} = \\frac{n\\sum x_i y_i - \\sum x_i \\sum y_i}{n\\sum x_i^2 - (\\sum x_i)^2}, \\qquad a = \\bar{y} - b\\bar{x}',
        },
        {
          label: 'Hệ số tương quan mẫu $r$',
          math: 'r = \\frac{n\\sum x_i y_i - \\sum x_i \\sum y_i}{\\sqrt{\\left[n\\sum x_i^2 - (\\sum x_i)^2\\right]\\left[n\\sum y_i^2 - (\\sum y_i)^2\\right]}} \\in [-1, 1]',
        },
      ],
      methodSteps: [
        'Bước 1 (Casio 580VN X): Bấm `MENU → 6 (Statistics) → 2 (y = a + bx)`.',
        'Bước 2: Nhập cột $X$ và cột $Y$ đúng theo bảng đề bài, xong bấm `AC`.',
        'Bước 3: Bấm `OPTN → 2 (2-Variable Calc)` để chép các tổng trung gian $\\bar{x}, \\bar{y}, \\sum x, \\sum y, \\sum x^2, \\sum y^2, \\sum xy$ vào giấy thi (lấy điểm quá trình tính toán).',
        'Bước 4: Bấm `OPTN → 3 (Regression Calc)` đọc ngay $a$, $b$, $r$. Lưu ý viết đúng $\\hat{y} = a + bx$ (hệ số $b$ đứng trước $x$!).',
      ],
      workedExample: {
        problemTitle: 'Bài Hồi quy tuyến tính mẫu (Số giờ ôn thi $X$ vs Điểm thi $Y$)',
        problemStatement:
          'Cho bảng số liệu $n = 5$ sinh viên: $(X, Y) = (2, 5.0),\\; (4, 6.2),\\; (6, 7.5),\\; (8, 8.4),\\; (10, 9.4)$.\n(a) Lập phương trình hồi quy tuyến tính $\\hat{y} = a + bx$ và tính hệ số tương quan $r$.\n(b) Dự báo điểm thi nếu sinh viên ôn $7$ giờ.',
        steps: [
          {
            title: 'Bước 1: Trích xuất tổng từ Casio `OPTN → 2`',
            content:
              '$n = 5,\\; \\sum x = 30\\;(\\bar{x} = 6),\\; \\sum y = 36.5\\;(\\bar{y} = 7.3),\\; \\sum x^2 = 220,\\; \\sum y^2 = 278.65,\\; \\sum xy = 241$.',
          },
          {
            title: 'Bước 2: Tính $b, a, r$ (khớp Casio `OPTN → 3`)',
            content:
              '- $b = \\frac{5(241) - 30(36.5)}{5(220) - 30^2} = \\frac{1205 - 1095}{1100 - 900} = \\frac{110}{200} = 0.55$\n- $a = \\bar{y} - b\\bar{x} = 7.3 - 0.55(6) = 4.0$\n- $r = \\frac{110}{\\sqrt{200 \\times (5 \\times 278.65 - 36.5^2)}} = \\frac{110}{\\sqrt{200 \\times 61}} \\approx 0.9959$\nVậy phương trình hồi quy mẫu: $\\hat{y} = 4.0 + 0.55x$. Vì $r \\approx 0.9959$ rất gần $1$ nên $X$ và $Y$ có tương quan tuyến tính thuận cực kỳ chặt.',
          },
          {
            title: 'Bước 3: Dự báo tại $x = 7$',
            content: '$$\\hat{y}(7) = 4.0 + 0.55 \\times 7 = 7.85 \\text{ điểm}$$',
          },
        ],
        finalAnswer: '$\\hat{y} = 4.0 + 0.55x$, $r \\approx 0.9959$, dự báo tại $x = 7$ là $7.85$ điểm.',
      },
      commonTraps: [
        'Đảo ngược $a$ và $b$ khi đọc màn hình Casio `y = a + bx`!',
        'Nếu bảng có cột tần số (mỗi cặp $(x_i, y_i)$ lặp $n_i$ lần) mà quên bật Frequency ON trên Casio.',
        'Quên nhận xét dấu và độ chặt của hệ số tương quan $r$.',
      ],
      channelInsight: {
        uitKnowledge: 'Nhớ kiểm tra nhanh kết quả $a, b$: thay $\\bar{x}$ vào phương trình $\\hat{y} = a + b\\bar{x}$ BẮT BUỘC phải ra đúng $\\bar{y}$! Nếu không bằng nhau là bạn đã gõ ngược $a$ và $b$!',
        bhtCnpm: 'Dù Casio ra đáp số ngay, vẫn viết đầy đủ 2 dòng công thức thế $\\sum x, \\sum y, \\sum x^2, \\sum xy$ để không bị trừ 0.5đ trình bày.',
      },
    },
  ],
  mockExam: {
    title: 'Đề Thi Thử Cuối Kỳ MA005 — Chuẩn Ma Trận 3 Chương Cuối UIT',
    subtitle: 'Phủ đầy đủ Vector ngẫu nhiên, Ước lượng, Kiểm định & Hồi quy tuyến tính',
    durationMinutes: 90,
    rules: 'Thời gian 90 phút · ĐƯỢC SỬ DỤNG TÀI LIỆU GIẤY & Casio fx-580VN X',
    questions: [
      {
        number: 'Câu 1',
        points: '2.5 điểm',
        topic: 'Vector ngẫu nhiên liên tục',
        prompt:
          'Cho vector ngẫu nhiên $(X, Y)$ có hàm mật độ đồng thời:\n$$f(x, y) = \\begin{cases} c(x + 2y), & 0 \\le x \\le 1,\\; 0 \\le y \\le 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$$\n(a) Tìm hằng số $c$.\n(b) Tìm hàm mật độ biên $f_X(x)$ và kiểm tra xem $X, Y$ có độc lập không.',
        hint: 'Tính $\\int_0^1 \\int_0^1 c(x+2y)\\,dxdy = 1$ để tìm $c$. Sau đó tìm $f_X(x), f_Y(y)$ và kiểm tra $f(x,y) = f_X(x)f_Y(y)$ hay không!',
        solutionSteps: [
          {
            title: 'Tìm hằng số $c$',
            content:
              '$$1 = \\int_0^1 dx \\int_0^1 c(x + 2y)\\,dy = c\\int_0^1 (x + 1)\\,dx = c \\cdot \\frac{3}{2} \\implies c = \\frac{2}{3}$$',
          },
          {
            title: 'Tìm mật độ biên & Kiểm tra độc lập',
            content:
              'Với $x \\in [0,1]$: $f_X(x) = \\int_0^1 \\frac{2}{3}(x+2y)\\,dy = \\frac{2}{3}(x + 1)$ (bằng $0$ nếu ngược lại).\nVới $y \\in [0,1]$: $f_Y(y) = \\int_0^1 \\frac{2}{3}(x+2y)\\,dx = \\frac{2}{3}\\left(\\frac{1}{2} + 2y\\right) = \\frac{1 + 4y}{3}$.\nVì $f_X(x)f_Y(y) = \\frac{2(x+1)(1+4y)}{9} \\neq \\frac{2}{3}(x+2y) = f(x,y)$ nên $X, Y$ **không độc lập**.',
          },
        ],
        finalAnswer: '$c = \\dfrac{2}{3}$; $f_X(x) = \\dfrac{2}{3}(x+1)$ trên $[0,1]$; $X, Y$ không độc lập.',
      },
      {
        number: 'Câu 2',
        points: '2.5 điểm',
        topic: 'Ước lượng khoảng kỳ vọng ($n < 30$) & Cỡ mẫu',
        prompt:
          'Đo thời gian xử lý (ms) của một thuật toán trên $n = 16$ lần chạy độc lập (giả sử tuân theo phân phối chuẩn) thu được $\\bar{x} = 42.5$ ms và độ lệch chuẩn mẫu hiệu chỉnh $s = 4.0$ ms.\n(a) Tìm khoảng tin cậy $95\\%$ cho thời gian xử lý trung bình $\\mu$ (cho biết $t_{0.025}^{(15)} = 2.131$).\n(b) Nếu coi $s = 4.0$ là $\\sigma$ đã biết, cần chạy ít nhất bao nhiêu lần để sai số ước lượng ở độ tin cậy $95\\%$ không vượt quá $1.0$ ms?',
        hint: 'Ý (a) có $n = 16 < 30$ và chưa biết $\\sigma$ → BẮT BUỘC dùng Student $t_{0.025}^{(15)} = 2.131$! Ý (b) dùng $z_{0.025} = 1.96$ và làm tròn LÊN.',
        solutionSteps: [
          {
            title: 'Ý (a) — Khoảng tin cậy 95% dùng Student $t^{(15)}$',
            content:
              '$$\\varepsilon = t_{0.025}^{(15)} \\cdot \\frac{s}{\\sqrt{n}} = 2.131 \\cdot \\frac{4.0}{\\sqrt{16}} = 2.131$$\nKhoảng tin cậy $95\\%$ cho $\\mu$: $(42.5 - 2.131;\\; 42.5 + 2.131) = (40.369;\\; 44.631)$ ms.',
          },
          {
            title: 'Ý (b) — Tìm cỡ mẫu tối thiểu $n$',
            content:
              '$$n \\ge \\left(\\frac{z_{0.025} \\cdot \\sigma}{\\varepsilon_0}\\right)^2 = \\left(\\frac{1.96 \\times 4.0}{1.0}\\right)^2 = 61.4656 \\implies n_{\\min} = 62 \\text{ lần}$$',
          },
        ],
        finalAnswer: '(a) $(40.369;\\; 44.631)$ ms   |   (b) Ít nhất $62$ lần chạy.',
      },
      {
        number: 'Câu 3',
        points: '2.5 điểm',
        topic: 'Kiểm định giả thuyết trung bình (5 bước)',
        prompt:
          'Một nhà cung cấp mạng cam kết tốc độ tải trung bình là $100$ Mbps. Kiểm tra ngẫu nhiên $n = 64$ thời điểm đo được $\\bar{x} = 96.5$ Mbps và $s = 12$ Mbps. Với mức ý nghĩa $\\alpha = 5\\%$, hãy kiểm định xem tốc độ thực tế có **thấp hơn** cam kết không? (Cho $z_{0.05} = 1.645$).',
        hint: 'Từ khóa "thấp hơn" → Kiểm định 1 phía TRÁI ($H_1: \\mu < 100$), $W_\\alpha = (-\\infty; -1.645)$.',
        solutionSteps: [
          {
            title: 'Thực hiện đủ 5 bước kiểm định',
            content:
              '1. Đặt $H_0: \\mu = 100$ và $H_1: \\mu < 100$.\n2. Vì $n = 64 \\ge 30$, dùng $Z_{\\text{qs}} = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$.\n3. Miền bác bỏ 1 phía trái ($\\alpha = 0.05$): $W_\\alpha = (-\\infty;\\; -1.645)$.\n4. Tính: $Z_{\\text{qs}} = \\frac{96.5 - 100}{12/\\sqrt{64}} = \\frac{-3.5}{1.5} \\approx -2.333$.\n5. Vì $-2.333 \\in W_\\alpha$ nên bác bỏ $H_0$, chấp nhận $H_1$: **Có đủ cơ sở kết luận tốc độ thực tế thấp hơn $100$ Mbps ở mức ý nghĩa $5\\%$**.',
          },
        ],
        finalAnswer: '$Z_{\\text{qs}} = -2.333 < -1.645 \\Rightarrow$ Bác bỏ $H_0$ (tốc độ thấp hơn cam kết).',
      },
      {
        number: 'Câu 4',
        points: '2.5 điểm',
        topic: 'Hồi quy tuyến tính đơn',
        prompt:
          'Khảo sát $n = 4$ cửa hàng về chi phí quảng cáo $X$ (triệu đồng) và doanh thu $Y$ (chục triệu đồng): $(1, 3),\\; (2, 5),\\; (3, 6),\\; (4, 10)$.\n(a) Lập phương trình hồi quy tuyến tính mẫu $\\hat{y} = a + bx$ và tính hệ số tương quan $r$.\n(b) Dự báo doanh thu khi chi quảng cáo $5$ triệu đồng.',
        hint: 'Bấm Casio `MENU 6 → 2`! Kiểm tra: $\\bar{x} = 2.5, \\bar{y} = 6.0$.',
        solutionSteps: [
          {
            title: 'Tính các tổng & Lập phương trình hồi quy',
            content:
              '$\\sum x = 10\\;(\\bar{x}=2.5),\\; \\sum y = 24\\;(\\bar{y}=6),\\; \\sum x^2 = 30,\\; \\sum y^2 = 170,\\; \\sum xy = 71$.\n- $b = \\frac{4(71) - 10(24)}{4(30) - 10^2} = \\frac{44}{20} = 2.2$\n- $a = 6 - 2.2(2.5) = 0.5$\n- $r = \\frac{44}{\\sqrt{20 \\times (4(170) - 24^2)}} = \\frac{44}{\\sqrt{20 \\times 104}} \\approx 0.9648$\nVậy $\\hat{y} = 0.5 + 2.2x$. Khi $x = 5$: $\\hat{y}(5) = 0.5 + 2.2(5) = 11.5$ (tức $115$ triệu đồng).',
          },
        ],
        finalAnswer: '$\\hat{y} = 0.5 + 2.2x$, $r \\approx 0.9648$, dự báo $11.5$ (chục triệu đồng).',
      },
    ],
  },
  quizzes: [
    {
      id: 'ma005-q1',
      topic: 'Chọn bảng Z hay T',
      trapLabel: 'Bẫy Kinh điển #1',
      question: 'Ước lượng khoảng tin cậy 95% cho trung bình $\\mu$ khi **chưa biết $\\sigma$**, cỡ mẫu **$n = 20$** (tổng thể chuẩn). Ta phải dùng giá trị tới hạn nào?',
      options: [
        '$z_{0.025} = 1.96$',
        '$z_{0.05} = 1.645$',
        '$t_{0.025}^{(19)}$',
        '$t_{0.05}^{(20)}$',
      ],
      correctIndex: 2,
      explanation: 'Chưa biết $\\sigma$ và $n = 20 < 30$ → Bắt buộc dùng phân phối Student với bậc tự do $n - 1 = 19$. Vì là ước lượng khoảng đối xứng 95% nên dùng $\\alpha/2 = 0.025 \\implies t_{0.025}^{(19)}$.',
    },
    {
      id: 'ma005-q2',
      topic: 'Kiểm định tỷ lệ',
      trapLabel: 'Bẫy Mẫu số $p_0$ vs $f$',
      question: 'Kiểm định $H_0: p = p_0$ với mẫu kích thước $n$ có tỷ lệ mẫu $f$. Công thức tiêu chuẩn kiểm định $Z_{\\text{qs}}$ ĐÚNG là:',
      options: [
        '$Z_{\\text{qs}} = \\dfrac{f - p_0}{\\sqrt{f(1-f)/n}}$',
        '$Z_{\\text{qs}} = \\dfrac{f - p_0}{\\sqrt{p_0(1-p_0)/n}}$',
        '$Z_{\\text{qs}} = \\dfrac{p_0 - f}{\\sqrt{f(1-f)/n}}$',
        '$Z_{\\text{qs}} = \\dfrac{f - p_0}{p_0(1-p_0)/n}$',
      ],
      correctIndex: 1,
      explanation: 'Khi kiểm định giả thuyết $H_0: p = p_0$, ta đang giả sử $H_0$ đúng nên phương sai tỷ lệ phải tính theo $p_0$: $\\sqrt{p_0(1-p_0)/n}$!',
    },
    {
      id: 'ma005-q3',
      topic: 'Tìm cỡ mẫu tối thiểu',
      trapLabel: 'Bẫy Độ dài $L$ vs Sai số $\\varepsilon$',
      question: 'Đề yêu cầu: "Tìm cỡ mẫu $n$ để **độ dài khoảng tin cậy** 95% không vượt quá $0.08$". Sai số $\\varepsilon_0$ đem thế vào công thức là bao nhiêu?',
      options: ['$\\varepsilon_0 = 0.08$', '$\\varepsilon_0 = 0.04$', '$\\varepsilon_0 = 0.16$', '$\\varepsilon_0 = 0.02$'],
      correctIndex: 1,
      explanation: 'Độ dài khoảng tin cậy $L = 2\\varepsilon \\implies \\varepsilon_0 = L/2 = 0.08 / 2 = 0.04$.',
    },
    {
      id: 'ma005-q4',
      topic: 'Casio fx-580VN X',
      trapLabel: 'Bẫy Đọc màn hình Casio',
      question: 'Trên máy Casio fx-580VN X, sau khi chạy `MENU 6 → 2 (y = a + bx)`, màn hình `Regression Calc` hiện `a = 1.5`, `b = 3.2`. Phương trình hồi quy ĐÚNG là:',
      options: [
        '$\\hat{y} = 1.5x + 3.2$',
        '$\\hat{y} = 1.5 + 3.2x$',
        '$\\hat{y} = 3.2 - 1.5x$',
        '$\\hat{x} = 1.5 + 3.2y$',
      ],
      correctIndex: 1,
      explanation: 'Chế độ 2 trên Casio 580VN X là `y = a + bx` nên $a = 1.5$ là tung độ gốc (hệ số tự do) và $b = 3.2$ là hệ số góc gắn với $x$!',
    },
  ],
  cheatSheetBlocks: [
    {
      title: 'Cây quyết định Ước lượng & Kiểm định',
      items: [
        { label: 'Biết $\\sigma$ hoặc $n\\ge 30$', math: 'Z \\; (z_{0.05}=1.645,\\; z_{0.025}=1.96,\\; z_{0.005}=2.576)' },
        { label: 'Chưa biết $\\sigma$ & $n < 30$', math: 't^{(n-1)} \\; (\\text{dùng } s_x \\text{ trên Casio!})' },
        { label: 'Kiểm định tỷ lệ $p = p_0$', math: 'Z_{\\text{qs}} = \\frac{f - p_0}{\\sqrt{p_0(1-p_0)/n}}' },
      ],
    },
    {
      title: 'Casio 580VN X — Hồi quy & Thống kê',
      items: [
        { label: '1 biến (lấy $\\bar{x}, s_x$)', code: 'MENU -> 6 -> 1 -> Nhap X -> AC -> OPTN -> 2 (lay sx!)' },
        { label: 'Hồi quy (lấy $a, b, r$)', code: 'MENU -> 6 -> 2 (y=a+bx) -> Nhap X,Y -> AC -> OPTN -> 3' },
      ],
    },
  ],
  resources: [
    {
      title: 'UIT Knowledge — Ôn Tập Cuối Kỳ XSTK Trong 1 Đêm',
      channel: 'UIT Knowledge',
      url: 'https://www.youtube.com/results?search_query=UIT+Knowledge+xac+suat+thong+ke+cuoi+ky',
      description: 'Video huyền thoại của Phan Trọng Đĩnh: tổng ôn 3 chương cuối MA005, mẹo bấm Casio và chữa đề cực cuốn.',
    },
    {
      title: 'Ban học tập Công nghệ Phần mềm - UIT (MA005)',
      channel: 'BHT CNPM - UIT',
      url: 'https://www.youtube.com/@bhtcnpm/search?query=MA005',
      description: 'Training Cuối kỳ XSTK của BHT CNPM: phân tích từng dạng bài Vector ngẫu nhiên, Ước lượng, Kiểm định & Hồi quy.',
    },
    {
      title: 'Kho đề & Sổ tay công thức MA005 — BHT CNPM',
      channel: 'Kho Đề UIT',
      url: 'https://www.bhtcnpm.com/',
      description: 'Tải bảng tra phân phối chuẩn/Student/Chi-square và bộ đề thi cuối kỳ MA005 các năm gần đây.',
    },
  ],
};
