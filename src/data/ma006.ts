import { SubjectData } from '@/types/course';

export const ma006Data: SubjectData = {
  id: 'ma006',
  code: 'MA006',
  name: 'Giải tích (MA006)',
  shortName: 'Giải tích (MA006)',
  tagline: 'Nhận dạng đề trong 5 giây · Đổi cận Tích phân kép, Cực trị Lagrange, PTVP & Chuỗi chuẩn UIT',
  accent: {
    primary: '#059669',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950/60',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    gradient: 'from-emerald-600 to-teal-600',
  },
  examMeta: {
    duration: '90 phút',
    openBook: false,
    openBookNote: 'KHÔNG sử dụng tài liệu — Được mang máy tính Casio fx-580VN X',
    format: '4–5 Câu Tự luận tính toán (không có trắc nghiệm)',
    finalWeight: '50% tổng điểm môn (Quá trình/Giữa kỳ 50% + Cuối kỳ 50%)',
    focusScope: 'Nửa sau học kỳ: Tích phân kép (đổi thứ tự, tọa độ cực), Thể tích/Tích phân đường Green, Cực trị hàm nhiều biến & Lagrange, PTVP cấp 1 & 2, Chuỗi',
  },
  overallRuleSummary:
    'Đề cuối kỳ Giải tích MA006 UIT (2021–2025) cực kỳ đề cao kỹ năng tính toán thuần thục trên 4 trụ cột cố định: (1) Tích phân kép & Đổi thứ tự lấy tích phân / Tọa độ cực, (2) Ứng dụng tính thể tích khối $\\Omega$ hoặc Tích phân đường loại 2 dùng Công thức Green, (3) Cực trị tự do / Cực trị có điều kiện Lagrange (câu phân loại đôi khi hỏi KKT), và (4) Phương trình vi phân cấp 1 (tuyến tính/Bernoulli) + cấp 2 hệ số hằng (hệ số bất định).',
  oneNightStrategy: {
    targetPass: 'Làm chắc tay 2 câu "máy móc không biến hóa" nhất: Phương trình vi phân cấp 2 hệ số hằng (2.0–2.5đ) + Cực trị tự do hàm 2 biến (2.0đ) + Đổi thứ tự tích phân kép (2.0đ) → vững vàng >= 6.0 điểm.',
    targetHigh: 'Thuần thục Tọa độ cực (không quên Jacobian $r$), thuộc lòng Công thức Green, làm gọn nhân tử Lagrange và kiểm tra ngược mọi tích phân 1 biến bằng Casio fx-580VN X → 8.5–10 điểm.',
    goldenRules: [
      'Đổi thứ tự tích phân kép (mẹo UIT Knowledge): Vẽ miền $D$ bằng 2–3 đường cong cơ bản, muốn đổi sang $dxdy$ thì "bắn mũi tên NGANG từ trái sang phải" để đọc cận $x$!',
      'Chuyển sang Tọa độ cực ($x = r\\cos\\varphi, y = r\\sin\\varphi$): TUYỆT ĐỐI KHÔNG QUÊN nhân thêm định thức Jacobian $r$ trong $dxdy = r\\,dr\\,d\\varphi$!',
      'PTVP cấp 2 $y\'\' + py\' + qy = e^{\\alpha x} P_n(x)$: Kiểm tra ngay $\\alpha$ có trùng nghiệm phương trình đặc trưng $k^2+pk+q=0$ không để nhân thêm $x^s$ ($s = 0, 1, 2$).',
      'Bấm Casio kiểm tra mọi tích phân xác định cuối cùng (phím $\\int$) và giải hệ phương trình điểm dừng (phím `MENU 9`) để loại bỏ 100% lỗi cộng trừ nhầm!',
    ],
  },
  examPatterns: [
    {
      id: 'ma006-p1',
      slot: 'Câu 1 · 2.0 – 2.5 điểm',
      title: 'Tích phân kép: Đổi thứ tự & Chuyển sang Tọa độ cực',
      points: '2.0 – 2.5 điểm',
      frequency: 100,
      priority: 'must-have',
      description:
        'Cho tích phân lặp dạng không lấy nguyên hàm trực tiếp được (như $\\int e^{x^2}dx$, $\\int \\frac{\\sin y}{y}dy$) yêu cầu đổi thứ tự lấy tích phân rồi tính; hoặc tính $\\iint_D f(x^2+y^2)\\,dxdy$ trên miền tròn/vành khăn.',
      subtypes: [
        'Đổi thứ tự $dydx \\leftrightarrow dxdy$ khi miền $D$ là tam giác hoặc giới hạn bởi parabol $y=x^2$ và đường thẳng',
        'Tọa độ cực tâm $O(0,0)$: hình tròn $x^2 + y^2 \\le R^2$, góc phần tư thứ I ($0 \\le \\varphi \\le \\pi/2$)',
        'Tọa độ cực lệch tâm: $x^2 + y^2 \\le 2ax \\Rightarrow r \\le 2a\\cos\\varphi$ ($-\\pi/2 \\le \\varphi \\le \\pi/2$)',
      ],
      yearlyTrend: 'Xuất hiện 100% các kỳ thi cuối kỳ MA006 UIT từ 2021–2025, luôn nằm ở Câu 1.',
      uitKnowledgeTip:
        'Thấy $\\int_0^1 dx \\int_x^1 e^{y^2}dy$: Đừng cố tính nguyên hàm $e^{y^2}$! Cứ vẽ ngay tam giác $0 \\le x \\le y \\le 1$, bắn mũi tên ngang đổi sang $0 \\le y \\le 1, 0 \\le x \\le y$ là ra $y e^{y^2}$ tính trong 3 dòng!',
      bhtTip:
        'BHT CNPM lưu ý: Luôn vẽ hình phác thảo miền $D$ (ghi rõ tọa độ giao điểm) vào bài thi vì barem chấm điểm MA006 UIT cho riêng 0.5 điểm cho hình vẽ & viết đúng bất đẳng thức miền mới!',
    },
    {
      id: 'ma006-p2',
      slot: 'Câu 2 · 2.0 điểm',
      title: 'Thể tích khối $\\Omega$ / Tích phân đường loại 2 (Công thức Green)',
      points: '1.5 – 2.0 điểm',
      frequency: 90,
      priority: 'high-trap',
      description:
        'Tính thể tích vật thể giới hạn bởi các mặt cong $z = f_1(x,y), z = f_2(x,y)$ (paraboloid, mặt phẳng, mặt trụ) hoặc tính tích phân đường khép kín $\\oint_C P\\,dx + Q\\,dy$ bằng Công thức Green.',
      subtypes: [
        'Thể tích: $V = \\iint_D (z_{\\text{trên}} - z_{\\text{dưới}})\\,dxdy$ (tìm $D$ bằng cách cho $z_{\\text{trên}} = z_{\\text{dưới}}$)',
        'Công thức Green: $\\oint_C Pdx + Qdy = \\pm \\iint_D (Q\'_x - P\'_y)\\,dxdy$ (dấu $+$ nếu ngược chiều kim đồng hồ!)',
        'Tích phân đường loại 1 theo cung $ds = \\sqrt{(x\'(t))^2 + (y\'(t))^2}\\,dt$',
      ],
      yearlyTrend: 'Các năm 2022–2024 luân phiên giữa Tính thể tích hình trụ/paraboloid và Tích phân đường Green.',
      uitKnowledgeTip:
        'Gặp Công thức Green, kiểm tra NGAY chiều đường cong $C$: Ngược chiều kim đồng hồ là chiều DƯƠNG ($+$); Cùng chiều kim đồng hồ phải gắn dấu TRỪ ($-$) trước tích phân kép!',
      bhtTip:
        'Trong bài thể tích, luôn ghi rõ câu "Hình chiếu $D$ của $\\Omega$ lên mặt phẳng $Oxy$ là..." rồi mới áp dụng tọa độ cực để không bị trừ điểm lập luận.',
    },
    {
      id: 'ma006-p3',
      slot: 'Câu 3 · 2.0 – 2.5 điểm',
      title: 'Cực trị Hàm nhiều biến (Tự do & Nhân tử Lagrange)',
      points: '2.0 – 2.5 điểm',
      frequency: 98,
      priority: 'must-have',
      description:
        'Tìm cực trị tự do của $f(x,y)$ bằng tiêu chuẩn Hessian ($\\Delta = AC - B^2$), hoặc cực trị có điều kiện $g(x,y) = 0$ bằng hàm Lagrange $\\mathcal{L}(x,y,\\lambda) = f(x,y) + \\lambda g(x,y)$.',
      subtypes: [
        'Cực trị tự do: giải $f\'_x = 0, f\'_y = 0 \\rightarrow$ tính $A = f\'\'_{xx}, B = f\'\'_{xy}, C = f\'\'_{yy}, \\Delta = AC - B^2$',
        'Cực trị có điều kiện Lagrange: lập $\\mathcal{L} = f + \\lambda g$, tìm điểm dừng và xét dấu $d^2\\mathcal{L}$ trên $g\'_x dx + g\'_y dy = 0$',
        'Bài toán tối ưu thực tế / GTLN-GTNN trên miền đóng bị chặn $D$',
      ],
      yearlyTrend: 'Hầu như 100% có 1 câu Cực trị; từ 2023–2025 hay xuất hiện thêm ý cực trị có điều kiện Lagrange hoặc tối ưu KKT lấy điểm 9–10.',
      uitKnowledgeTip:
        'Nhớ mẹo bảng dấu Cực trị tự do: $\\Delta = AC - B^2 > 0$ mới có cực trị! Khi đó $A > 0$ (mặt cười hướng lên) là Cực TIỂU; $A < 0$ (mặt buồn úp xuống) là Cực ĐẠI; $\\Delta < 0$ là KHÔNG đạt cực trị (yên ngựa).',
      bhtTip:
        'Với Lagrange, nếu quên cách xét dấu $d^2\\mathcal{L}$ trực tiếp, có thể rút $dy = -\\frac{g\'_x}{g\'_y}dx$ thế thẳng vào $d^2\\mathcal{L} = \\mathcal{L}\'\'_{xx}dx^2 + 2\\mathcal{L}\'\'_{xy}dxdy + \\mathcal{L}\'\'_{yy}dy^2$ — đảm bảo ra dấu cực kỳ dễ!',
    },
    {
      id: 'ma006-p4',
      slot: 'Câu 4 · 2.5 – 3.0 điểm',
      title: 'Phương trình vi phân cấp 1 & cấp 2 hệ số hằng',
      points: '2.5 – 3.0 điểm',
      frequency: 100,
      priority: 'must-have',
      description:
        'Câu "vàng" giúp qua môn & kéo điểm lên 8+! Gồm 1 ý PTVP cấp 1 (tuyến tính / tách biến / Bernoulli) và 1 ý PTVP cấp 2 hệ số hằng không thuần nhất $y\'\' + py\' + qy = f(x)$.',
      subtypes: [
        'Cấp 1 tuyến tính $y\' + p(x)y = q(x)$: dùng công thức $y = e^{-\\int p\\,dx}\\left(C + \\int q(x)e^{\\int p\\,dx}\\,dx\\right)$',
        'Cấp 1 Bernoulli $y\' + p(x)y = q(x)y^\\alpha$: chia cho $y^\\alpha$ rồi đặt $z = y^{1-\\alpha}$ đưa về tuyến tính',
        'Cấp 2 hệ số hằng $y\'\' + py\' + qy = e^{\\alpha x}P_n(x)$ hoặc $e^{\\alpha x}(A\\cos\\beta x + B\\sin\\beta x)$',
        'Bài toán Cauchy (cho thêm điều kiện ban đầu $y(0) = y_0, y\'(0) = y_1$ để tìm hằng số $C_1, C_2$)',
      ],
      yearlyTrend: '100% các kỳ thi cuối kỳ MA006 đều có từ 2.0 đến 3.5 điểm cho PTVP.',
      uitKnowledgeTip:
        'Đừng bao giờ quên kiểm tra độ bội $s$ khi đoán nghiệm riêng $y^*$! Nếu $\\alpha$ là nghiệm đơn của $k^2+pk+q=0$ thì $s=1$ (nhân thêm $x$); là nghiệm kép thì $s=2$ (nhân thêm $x^2$).',
      bhtTip:
        'Sau khi giải ra $y^*$ (tìm được hệ số $A, B$), hãy đạo hàm nhẩm kiểm tra nhanh lại với vế trái để chắc chắn 100% không nhầm dấu trước khi cộng $y = y_0 + y^*$.',
    },
  ],
  pastExamHistory: [
    {
      year: '2021–2022',
      semester: 'HK1',
      highlights: [
        'Câu 1: Đổi thứ tự tích phân kép trên miền giới hạn bởi $y = x^2$ và $y = 2x$',
        'Câu 2: Tính thể tích khối $\\Omega$ giới hạn bởi $z = x^2 + y^2$ và $z = 4$',
        'Câu 3: Tìm cực trị tự do của $f(x,y) = x^3 + y^3 - 3xy$',
        'Câu 4: PTVP tuyến tính cấp 1 + PTVP cấp 2 $y\'\' - 3y\' + 2y = e^x(2x+1)$',
      ],
      keyTakeaway: 'Đề chuẩn mực 4 câu truyền thống — nghiệm $\\alpha = 1$ trùng nghiệm đơn của PT đặc trưng ($s = 1$).',
    },
    {
      year: '2022–2023',
      semester: 'HK1',
      highlights: [
        'Câu 1: Tích phân kép dùng tọa độ cực trên hình tròn lệch tâm $x^2 + y^2 \\le 2x$',
        'Câu 2: Tích phân đường loại 2 áp dụng Công thức Green trên biên hình chữ nhật/đường tròn',
        'Câu 3: Cực trị có điều kiện bằng nhân tử Lagrange',
        'Câu 4: PTVP Bernoulli cấp 1 & PTVP cấp 2 có vế phải lượng giác $\\cos 2x$',
      ],
      keyTakeaway: 'Chú ý hình tròn lệch tâm ($r \\le 2\\cos\\varphi, -\\pi/2 \\le \\varphi \\le \\pi/2$) làm nhiều bạn lấy nhầm cận $\\varphi \\in [0, 2\\pi]$.',
    },
    {
      year: '2023–2024',
      semester: 'HK1',
      highlights: [
        'Câu 1: Đổi thứ tự tích phân có hàm $e^{y^2}$ + tọa độ cực trên vành khăn',
        'Câu 2: Tìm miền hội tụ chuỗi lũy thừa $\\sum \\frac{(x-1)^n}{n \\cdot 2^n}$',
        'Câu 3: Cực trị tự do + bài toán tối ưu có điều kiện (Lagrange / KKT)',
        'Câu 4: PTVP cấp 2 bài toán Cauchy $y(0) = 1, y\'(0) = 0$',
      ],
      keyTakeaway: 'Chuỗi lũy thừa (nhớ xét 2 đầu mút!) và bài toán Cauchy bắt đầu xuất hiện đều hơn.',
    },
    {
      year: '2024–2025',
      semester: 'HK1',
      highlights: [
        'Câu 1: Đổi thứ tự tích phân kép và tính tích phân trên miền tròn góc phần tư I',
        'Câu 2: Tính tích phân đường loại 2 dùng Green (chiều cùng kim đồng hồ — bẫy dấu trừ!)',
        'Câu 3: Cực trị hàm 2 biến & điều kiện Lagrange/KKT',
        'Câu 4: PTVP cấp 1 tách biến/tuyến tính & PTVP cấp 2 hệ số hằng có nghiệm kép ($s = 2$)',
      ],
      keyTakeaway: 'Bẫy dấu chiều đường cong Green và nghiệm bội $s=2$ trong PTVP cấp 2 là điểm phân loại 8–10.',
    },
  ],
  lessons: [
    {
      id: 'ma006-l1',
      chapter: 'Chuyên đề 1 · Chắc ăn Câu 1 (2.5đ)',
      title: 'Đổi thứ tự Tích phân kép & Tọa độ cực "Không bao giờ sai cận"',
      examWeight: '2.0 – 2.5 điểm (100% ra thi)',
      difficulty: 'Trung bình',
      styleTag: 'UIT Knowledge',
      summary:
        'Quy tắc vẽ nhanh miền $D$, "bắn mũi tên" đổi cận tích phân kép và công thức chuyển sang tọa độ cực chuẩn không quên Jacobian $r$.',
      keyFormulasOrSyntax: [
        {
          label: 'Chuyển sang Tọa độ cực',
          math: '\\begin{cases} x = r\\cos\\varphi \\\\ y = r\\sin\\varphi \\end{cases} \\implies x^2 + y^2 = r^2, \\quad dx\\,dy = r\\,dr\\,d\\varphi',
          note: 'Nhớ hệ số Jacobian $J = r$! Quên chữ $r$ là sai toàn bài.',
        },
        {
          label: '2 Miền cực kinh điển của UIT',
          math: 'x^2 + y^2 \\le R^2 \\Rightarrow \\begin{cases} 0 \\le \\varphi \\le 2\\pi \\\\ 0 \\le r \\le R \\end{cases} \\qquad x^2 + y^2 \\le 2ax \\Rightarrow \\begin{cases} -\\frac{\\pi}{2} \\le \\varphi \\le \\frac{\\pi}{2} \\\\ 0 \\le r \\le 2a\\cos\\varphi \\end{cases}',
        },
      ],
      methodSteps: [
        'Bước 1: Đọc bất đẳng thức miền $D$ từ tích phân ban đầu (cận ngoài là hằng số, cận trong là hàm số).',
        'Bước 2: Vẽ phác thảo các đường biên trên trục $Oxy$, tìm chính xác tọa độ các giao điểm và tô đậm miền $D$.',
        'Bước 3: Để đổi sang thứ tự $dy\\,dx$ (tích phân ngoài theo $x$, trong theo $y$): chiếu $D$ lên $Ox$ tìm $[a,b]$, bắn mũi tên DỌC từ dưới lên trên → vào ở $y_{\\text{dưới}}(x)$, ra ở $y_{\\text{trên}}(x)$.',
        'Bước 4: Để đổi sang thứ tự $dx\\,dy$ (ngoài theo $y$, trong theo $x$): chiếu $D$ lên $Oy$ tìm $[c,d]$, bắn mũi tên NGANG từ trái sang phải → vào ở $x_{\\text{trái}}(y)$, ra ở $x_{\\text{phải}}(y)$.',
      ],
      workedExample: {
        problemTitle: 'Câu 1 chuẩn Đề Cuối kỳ MA006: Đổi thứ tự & Tính tích phân',
        problemStatement: 'Đổi thứ tự lấy tích phân và tính giá trị: $$I = \\int_0^1 dx \\int_x^1 e^{y^2}\\,dy$$',
        steps: [
          {
            title: 'Bước 1: Xác định miền $D$',
            content: 'Từ tích phân đã cho ta có miền $D$: $$0 \\le x \\le 1, \\quad x \\le y \\le 1$$ Đây là tam giác vuông giới hạn bởi 3 đường $x = 0$, $y = 1$ và đường chéo $y = x$.',
          },
          {
            title: 'Bước 2: Bắn mũi tên NGANG để đổi sang $dx\\,dy$',
            content: 'Chiếu $D$ lên trục $Oy$ được $0 \\le y \\le 1$. Bắn mũi tên ngang từ trái sang phải đi vào cạnh $x = 0$ và đi ra ở đường chéo $x = y$. Vậy miền mới là: $$0 \\le y \\le 1, \\quad 0 \\le x \\le y$$',
          },
          {
            title: 'Bước 3: Tính tích phân mới',
            content: '$$I = \\int_0^1 dy \\int_0^y e^{y^2}\\,dx = \\int_0^1 \\left[ x \\cdot e^{y^2} \\right]_0^y dy = \\int_0^1 y e^{y^2}\\,dy$$ Đặt $u = y^2 \\Rightarrow du = 2y\\,dy$: $$I = \\frac{1}{2}\\int_0^1 e^u\\,du = \\frac{e - 1}{2}$$',
          },
        ],
        finalAnswer: '$I = \\dfrac{e - 1}{2} \\approx 0.8591$',
      },
      commonTraps: [
        'Bỏ quên nhân thêm $r$ khi chuyển từ $dx\\,dy$ sang $r\\,dr\\,d\\varphi$.',
        'Với hình tròn lệch tâm $x^2 + y^2 \\le 2x$ (nằm hoàn toàn ở nửa phải $x \\ge 0$), nhiều bạn lấy sai góc $\\varphi \\in [0, 2\\pi]$ thay vì $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$.',
        'Nếu mũi tên bắn qua miền bị gãy khúc (đổi đường biên ra/vào), phải chia $D = D_1 \\cup D_2$ thành tổng 2 tích phân!',
      ],
      channelInsight: {
        uitKnowledge: 'Nhớ mẹo: Khi cận trong chứa biến $x$ mà hàm dưới dấu tích phân có $e^{y^2}, \\sin(y^2), \\frac{\\sin y}{y}$ → 100% KHÔNG lấy được nguyên hàm theo $y$, phải đổi thứ tự trước!',
        bhtCnpm: 'Sau khi đổi thứ tự xong, hãy bấm thử Casio tích phân cuối cùng (1 biến) xem có ra số dương hợp lý với hàm dương trên miền $D$ không.',
      },
    },
    {
      id: 'ma006-l2',
      chapter: 'Chuyên đề 2 · Ăn trọn Câu 3 (2.5đ)',
      title: 'Cực trị Tự do (Hessian) & Cực trị Có điều kiện (Lagrange)',
      examWeight: '2.0 – 2.5 điểm (98% ra thi)',
      difficulty: 'Trung bình',
      styleTag: 'Kết hợp cả 2 kênh',
      summary:
        'Quy trình giải thuật rõ ràng từng bước để không sót điểm dừng và kết luận chính xác cực đại, cực tiểu hay điểm yên ngựa.',
      keyFormulasOrSyntax: [
        {
          label: 'Tiêu chuẩn cực trị tự do của $f(x,y)$',
          math: 'A = f\'\'_{xx}(M_0), \\; B = f\'\'_{xy}(M_0), \\; C = f\'\'_{yy}(M_0), \\quad \\Delta = AC - B^2',
          note: '$\\Delta > 0, A > 0 \\Rightarrow$ Cực tiểu · $\\Delta > 0, A < 0 \\Rightarrow$ Cực đại · $\\Delta < 0 \\Rightarrow$ Không là cực trị.',
        },
        {
          label: 'Hàm nhân tử Lagrange (điều kiện $g(x,y) = 0$)',
          math: '\\mathcal{L}(x, y, \\lambda) = f(x, y) + \\lambda g(x, y), \\qquad \\begin{cases} \\mathcal{L}\'_x = 0 \\\\ \\mathcal{L}\'_y = 0 \\\\ g(x, y) = 0 \\end{cases}',
        },
      ],
      methodSteps: [
        'Bước 1: Tính chính xác các đạo hàm riêng cấp 1 ($f\'_x, f\'_y$) và giải hệ $f\'_x = 0, f\'_y = 0$ tìm TẤT CẢ điểm dừng $M_k(x_k, y_k)$.',
        'Bước 2: Tính 3 đạo hàm riêng cấp 2: $f\'\'_{xx}, f\'\'_{xy}, f\'\'_{yy}$ (kiểm tra $f\'\'_{xy} = f\'\'_{yx}$ để chắc chắn không đạo hàm nhầm!).',
        'Bước 3: Tại TỪNG điểm dừng $M_k$, thế tọa độ vào tính $A, B, C$ và $\\Delta = AC - B^2$, sau đó kết luận rõ ràng kèm giá trị $f(M_k)$.',
      ],
      workedExample: {
        problemTitle: 'Bài kinh điển UIT: Tìm cực trị tự do của $f(x,y) = x^3 + y^3 - 3xy$',
        problemStatement: 'Tìm tất cả các điểm cực trị của hàm số $f(x, y) = x^3 + y^3 - 3xy$.',
        steps: [
          {
            title: 'Bước 1: Tìm điểm dừng',
            content: '$$\\begin{cases} f\'_x = 3x^2 - 3y = 0 \\\\ f\'_y = 3y^2 - 3x = 0 \\end{cases} \\iff \\begin{cases} y = x^2 \\\\ x^4 - x = 0 \\end{cases} \\iff \\begin{cases} y = x^2 \\\\ x(x^3 - 1) = 0 \\end{cases}$$ Ta thu được 2 điểm dừng: $M_1(0, 0)$ và $M_2(1, 1)$.',
          },
          {
            title: 'Bước 2: Tính đạo hàm riêng cấp 2',
            content: '$$f\'\'_{xx} = 6x, \\quad f\'\'_{xy} = -3, \\quad f\'\'_{yy} = 6y$$',
          },
          {
            title: 'Bước 3: Xét dấu tại từng điểm dừng',
            content:
              '- Tại $M_1(0, 0)$: $A = 0, B = -3, C = 0 \\Rightarrow \\Delta = AC - B^2 = -9 < 0 \\Rightarrow M_1(0, 0)$ **không phải là điểm cực trị** (điểm yên ngựa).\n- Tại $M_2(1, 1)$: $A = 6, B = -3, C = 6 \\Rightarrow \\Delta = 36 - 9 = 27 > 0$ và $A = 6 > 0 \\Rightarrow$ hàm đạt **cực tiểu** tại $M_2(1, 1)$ với $f_{\\text{CT}} = 1 + 1 - 3 = -1$.',
          },
        ],
        finalAnswer: 'Hàm đạt cực tiểu tại $M_2(1, 1)$ với $f_{\\text{CT}} = -1$; $M_1(0, 0)$ không phải cực trị.',
      },
      commonTraps: [
        'Chia 2 vế phương trình cho $x$ mà quên xét trường hợp $x = 0$ → mất nghiệm $M_1(0,0)$!',
        'Nhầm dấu $\\Delta = B^2 - AC$ (công thức ngược) thay vì $\\Delta = AC - B^2$.',
        'Trong bài Lagrange, chỉ tìm điểm dừng mà quên bước xét dấu vi phân cấp 2 $d^2\\mathcal{L}$ để kết luận cực đại/cực tiểu.',
      ],
      channelInsight: {
        uitKnowledge: 'Nhớ nguyên tắc vàng giải hệ tìm điểm dừng: ĐẶT NHÂN TỬ CHUNG chứ KHÔNG BAO GIỜ chia hai vế cho biến $x$ hay $y$ kẻo mất sạch nghiệm!',
        bhtCnpm: 'Trình bày kết luận cực trị dưới dạng gạch đầu dòng riêng cho từng điểm dừng kèm giá trị $f(x_0, y_0)$ để ăn đủ điểm từng ý nhỏ.',
      },
    },
    {
      id: 'ma006-l3',
      chapter: 'Chuyên đề 3 · Trụ cột Câu 4 (3.0đ)',
      title: 'Phương trình Vi phân Cấp 1 (Tuyến tính/Bernoulli) & Cấp 2 Hệ số hằng',
      examWeight: '2.5 – 3.0 điểm (100% ra thi)',
      difficulty: 'Trung bình',
      styleTag: 'UIT Knowledge',
      summary:
        'Thuộc đúng 2 công thức thần thánh là giải ngọt mọi đề PTVP MA006 UIT trong vòng 15 phút.',
      keyFormulasOrSyntax: [
        {
          label: 'PTVP Tuyến tính cấp 1: $y\' + p(x)y = q(x)$',
          math: 'y = e^{-\\int p(x)\\,dx} \\left( C + \\int q(x)\\, e^{\\int p(x)\\,dx}\\,dx \\right)',
          note: 'Nếu có hệ số trước $y\'$ (VD: $xy\' + 2y = x^3$), nhớ CHIA 2 vế cho $x$ trước để đưa về hệ số $y\'$ bằng $1$!',
        },
        {
          label: 'PTVP Cấp 2 hệ số hằng: $y\'\' + py\' + qy = f(x)$',
          math: 'y = y_0 + y^* \\qquad \\text{(với PT đặc trưng } k^2 + pk + q = 0 \\text{)}',
          note: 'Vế phải $f(x) = e^{\\alpha x} P_n(x) \\implies y^* = x^s e^{\\alpha x} Q_n(x)$, với $s \\in \\{0, 1, 2\\}$ là số lần $\\alpha$ xuất hiện làm nghiệm của PT đặc trưng!',
        },
      ],
      methodSteps: [
        'Bước 1: Giải phương trình đặc trưng $k^2 + pk + q = 0$ bằng Casio (`MENU 9 → 2 → 2`) tìm $k_1, k_2$.',
        'Bước 2: Viết nghiệm tổng quát thuần nhất $y_0$: (a) $k_1 \\neq k_2$ thực: $C_1 e^{k_1 x} + C_2 e^{k_2 x}$; (b) Nghiệm kép $k$: $(C_1 + C_2 x)e^{kx}$; (c) Nghiệm phức $a \\pm bi$: $e^{ax}(C_1\\cos bx + C_2\\sin bx)$.',
        'Bước 3: Đối chiếu $\\alpha$ (hoặc $\\alpha \\pm i\\beta$) của vế phải $f(x)$ với nghiệm $k_1, k_2$ để chọn độ bội $s$ chính xác, viết dạng nghiệm riêng $y^*$.',
        'Bước 4: Tính $(y^*)\', (y^*)\'\'$, thế vào phương trình ban đầu, đồng nhất hệ số tìm $A, B, \\dots$, rồi kết luận $y = y_0 + y^*$.',
      ],
      workedExample: {
        problemTitle: 'PTVP Cấp 2 có nghiệm cộng hưởng ($s = 1$) — Chuẩn đề UIT 2022–2024',
        problemStatement: 'Giải phương trình vi phân: $$y\'\' - 3y\' + 2y = (2x + 1)e^x$$',
        steps: [
          {
            title: 'Bước 1: Tìm nghiệm thuần nhất $y_0$',
            content: 'Phương trình đặc trưng: $k^2 - 3k + 2 = 0 \\iff k_1 = 1, k_2 = 2$. Vậy: $$y_0 = C_1 e^x + C_2 e^{2x}$$',
          },
          {
            title: 'Bước 2: Chọn dạng nghiệm riêng $y^*$ (Chú ý độ bội $s$!)',
            content: 'Vế phải có dạng $e^{\\alpha x}P_1(x)$ với $\\alpha = 1$, bậc $1$. Vì $\\alpha = 1$ trùng với nghiệm đơn $k_1 = 1$ nên độ bội $s = 1$. Do đó: $$y^* = x(Ax + B)e^x = (Ax^2 + Bx)e^x$$',
          },
          {
            title: 'Bước 3: Đạo hàm, thế vào PT và đồng nhất hệ số',
            content:
              'Ta có:\n- $(y^*)\' = (Ax^2 + (2A+B)x + B)e^x$\n- $(y^*)\'\' = (Ax^2 + (4A+B)x + 2A + 2B)e^x$\nThế vào $y\'\' - 3y\' + 2y = (2x+1)e^x$ và rút gọn $e^x$:\n$$(-2Ax + 2A - B) = 2x + 1 \\iff \\begin{cases} -2A = 2 \\\\ 2A - B = 1 \\end{cases} \\iff \\begin{cases} A = -1 \\\\ B = -3 \\end{cases}$$',
          },
          {
            title: 'Bước 4: Kết luận nghiệm tổng quát',
            content: '$$y = y_0 + y^* = C_1 e^x + C_2 e^{2x} - (x^2 + 3x)e^x$$',
          },
        ],
        finalAnswer: '$y = C_1 e^x + C_2 e^{2x} - (x^2 + 3x)e^x$',
      },
      commonTraps: [
        'Quên nhân thêm $x^s$ khi $\\alpha$ trùng nghiệm phương trình đặc trưng → thế vào ra $0 = 2x + 1$ vô nghiệm!',
        'Trong PTVP tuyến tính cấp 1, quên đưa hệ số trước $y\'$ về $1$ trước khi xác định $p(x)$ và $q(x)$.',
        'Trong bài toán Cauchy cho $y(0), y\'(0)$, lại đem điều kiện ban đầu thay vào $y_0$ thay vì thay vào nghiệm tổng quát $y = y_0 + y^*$!',
      ],
      channelInsight: {
        uitKnowledge: 'Nếu thế $y^*$ vào phương trình mà thấy các số hạng bậc cao nhất tự triệt tiêu về $0$ → DẤU HIỆU NGAY LẬP TỨC bạn đã chọn thiếu $x^s$!',
        bhtCnpm: 'Khi tính đạo hàm $(P(x)e^{\\alpha x})\'$, nhớ công thức nhanh: $(P(x)e^{\\alpha x})\' = (\\alpha P(x) + P\'(x))e^{\\alpha x}$ giúp tiết kiệm nửa thời gian và giảm sai sót.',
      },
    },
  ],
  mockExam: {
    title: 'Đề Thi Thử Cuối Kỳ MA006 — Chuẩn Bộ Môn Toán Lý UIT',
    subtitle: '4 câu tự luận kinh điển phủ 100% quy luật ra đề 2022–2025',
    durationMinutes: 90,
    rules: 'Thời gian 90 phút · KHÔNG sử dụng tài liệu · Được dùng Casio fx-580VN X',
    questions: [
      {
        number: 'Câu 1',
        points: '2.5 điểm',
        topic: 'Tích phân kép — Đổi thứ tự & Tọa độ cực',
        prompt:
          '(a) (1.25đ) Đổi thứ tự lấy tích phân và tính: $$I_1 = \\int_0^2 dx \\int_{x^2}^4 x\\cos(y^2)\\,dy$$\n(b) (1.25đ) Tính $I_2 = \\iint_D \\sqrt{x^2 + y^2}\\,dxdy$, với $D = \\{(x,y) : x^2 + y^2 \\le 4,\\; y \\ge 0\\}$.',
        hint: 'Ý (a) vẽ parabol $y = x^2$ và đường $y = 4$, bắn mũi tên ngang ra $0 \\le x \\le \\sqrt{y}$. Ý (b) nửa hình tròn trên $0 \\le \\varphi \\le \\pi, 0 \\le r \\le 2$, nhớ nhân Jacobian $r$!',
        solutionSteps: [
          {
            title: 'Giải ý (a)',
            content:
              'Miền $D$: $0 \\le x \\le 2, x^2 \\le y \\le 4$. Đổi sang $dx\\,dy$: $0 \\le y \\le 4, 0 \\le x \\le \\sqrt{y}$.\n$$I_1 = \\int_0^4 dy \\int_0^{\\sqrt{y}} x\\cos(y^2)\\,dx = \\int_0^4 \\frac{y}{2}\\cos(y^2)\\,dy = \\left[\\frac{1}{4}\\sin(y^2)\\right]_0^4 = \\frac{\\sin 16}{4}$$',
          },
          {
            title: 'Giải ý (b)',
            content:
              'Đặt $x = r\\cos\\varphi, y = r\\sin\\varphi$ ($J = r$). Miền $D$: $0 \\le \\varphi \\le \\pi, 0 \\le r \\le 2$.\n$$I_2 = \\int_0^\\pi d\\varphi \\int_0^2 r \\cdot r\\,dr = \\pi \\cdot \\left[\\frac{r^3}{3}\\right]_0^2 = \\frac{8\\pi}{3}$$',
          },
        ],
        finalAnswer: '(a) $I_1 = \\dfrac{\\sin 16}{4}$   |   (b) $I_2 = \\dfrac{8\\pi}{3}$',
      },
      {
        number: 'Câu 2',
        points: '2.0 điểm',
        topic: 'Tích phân đường loại 2 — Công thức Green',
        prompt:
          'Tính tích phân đường: $$J = \\oint_C (2xy - x^2)\\,dx + (x^2 + y^3)\\,dy$$ trong đó $C$ là đường tròn $x^2 + y^2 = 9$ định hướng **ngược chiều kim đồng hồ**.',
        hint: 'Tính $P\'_y$ và $Q\'_x$ theo công thức Green $\\iint_D (Q\'_x - P\'_y)\\,dxdy$. Ngạc nhiên chưa: $Q\'_x - P\'_y$ rút gọn siêu đẹp!',
        solutionSteps: [
          {
            title: 'Áp dụng Công thức Green',
            content:
              'Đặt $P = 2xy - x^2 \\Rightarrow P\'_y = 2x$; $Q = x^2 + y^3 \\Rightarrow Q\'_x = 2x$.\nDo $C$ khép kín, trơn từng khúc và ngược chiều kim đồng hồ (chiều dương), theo công thức Green:\n$$J = \\iint_D (Q\'_x - P\'_y)\\,dxdy = \\iint_D (2x - 2x)\\,dxdy = 0$$',
          },
        ],
        finalAnswer: '$J = 0$ (Trường vector bảo toàn vì $Q\'_x = P\'_y$!)',
      },
      {
        number: 'Câu 3',
        points: '2.5 điểm',
        topic: 'Cực trị có điều kiện — Nhân tử Lagrange',
        prompt:
          'Tìm cực trị của hàm $f(x, y) = x^2 + y^2$ với điều kiện $x + y - 4 = 0$ bằng phương pháp nhân tử Lagrange.',
        hint: 'Lập $\\mathcal{L}(x,y,\\lambda) = x^2 + y^2 + \\lambda(x + y - 4)$, giải hệ 3 ẩn và tính $d^2\\mathcal{L} = 2dx^2 + 2dy^2 > 0$.',
        solutionSteps: [
          {
            title: 'Lập hàm Lagrange & Tìm điểm dừng',
            content:
              '$$\\mathcal{L}(x,y,\\lambda) = x^2 + y^2 + \\lambda(x + y - 4)$$\n$$\\begin{cases} \\mathcal{L}\'_x = 2x + \\lambda = 0 \\\\ \\mathcal{L}\'_y = 2y + \\lambda = 0 \\\\ x + y - 4 = 0 \\end{cases} \\iff x = 2, \\; y = 2, \\; \\lambda = -4$$',
          },
          {
            title: 'Xét dấu vi phân cấp 2 $d^2\\mathcal{L}$',
            content:
              'Ta có $\\mathcal{L}\'\'_{xx} = 2, \\mathcal{L}\'\'_{xy} = 0, \\mathcal{L}\'\'_{yy} = 2$.\n$$d^2\\mathcal{L} = 2dx^2 + 2dy^2 > 0 \\quad \\forall (dx, dy) \\neq (0, 0)$$\nVậy hàm đạt **cực tiểu có điều kiện** tại $M(2, 2)$ với $f_{\\text{CT}} = 2^2 + 2^2 = 8$.',
          },
        ],
        finalAnswer: 'Đạt cực tiểu có điều kiện tại $M(2, 2)$ với $f_{\\text{CT}} = 8$.',
      },
      {
        number: 'Câu 4',
        points: '3.0 điểm',
        topic: 'Phương trình vi phân cấp 1 & cấp 2',
        prompt:
          '(a) (1.5đ) Giải PTVP cấp 1: $xy\' + 2y = 4x^2$ với $x > 0$.\n(b) (1.5đ) Giải bài toán Cauchy: $y\'\' - 4y\' + 4y = 2e^{2x}$ biết $y(0) = 1, y\'(0) = 2$.',
        hint: 'Ý (a) chia hai vế cho $x$ trước! Ý (b) chú ý $k^2 - 4k + 4 = 0$ có nghiệm KÉP $k = 2$, trùng với $\\alpha = 2$ nên $s = 2$ ($y^* = A x^2 e^{2x}$)!',
        solutionSteps: [
          {
            title: 'Giải ý (a) — Tuyến tính cấp 1',
            content:
              'Chia cho $x > 0$: $y\' + \\frac{2}{x}y = 4x$. Ta có $p(x) = \\frac{2}{x} \\Rightarrow \\int p(x)\\,dx = 2\\ln x = \\ln(x^2)$.\n$$y = e^{-\\ln(x^2)}\\left(C + \\int 4x \\cdot x^2\\,dx\\right) = \\frac{1}{x^2}\\left(C + x^4\\right) = x^2 + \\frac{C}{x^2}$$',
          },
          {
            title: 'Giải ý (b) — Cấp 2 nghiệm kép ($s = 2$) & Cauchy',
            content:
              '1. PT đặc trưng $k^2 - 4k + 4 = 0 \\iff k = 2$ (nghiệm kép) $\\Rightarrow y_0 = (C_1 + C_2 x)e^{2x}$.\n2. Vế phải $2e^{2x}$ có $\\alpha = 2$ trùng nghiệm kép $\\Rightarrow s = 2 \\Rightarrow y^* = Ax^2 e^{2x}$.\n3. Thế vào PT được $2A e^{2x} = 2e^{2x} \\Rightarrow A = 1 \\Rightarrow y = (C_1 + C_2 x + x^2)e^{2x}$.\n4. Điều kiện đầu: $y(0) = C_1 = 1$; $y\'(0) = 2C_1 + C_2 = 2 \\Rightarrow C_2 = 0$.',
          },
        ],
        finalAnswer: '(a) $y = x^2 + \\dfrac{C}{x^2}$   |   (b) $y = (1 + x^2)e^{2x}$',
      },
    ],
  },
  quizzes: [
    {
      id: 'ma006-q1',
      topic: 'Tọa độ cực',
      trapLabel: 'Bẫy Hình tròn lệch tâm',
      question: 'Miền $D = \\{(x,y) : x^2 + y^2 \\le 4x\\}$ khi chuyển sang tọa độ cực ($x = r\\cos\\varphi, y = r\\sin\\varphi$) có cận nào đúng?',
      options: [
        '$0 \\le \\varphi \\le 2\\pi,\\; 0 \\le r \\le 4\\cos\\varphi$',
        '$-\\frac{\\pi}{2} \\le \\varphi \\le \\frac{\\pi}{2},\\; 0 \\le r \\le 4\\cos\\varphi$',
        '$0 \\le \\varphi \\le \\pi,\\; 0 \\le r \\le 2$',
        '$-\\frac{\\pi}{2} \\le \\varphi \\le \\frac{\\pi}{2},\\; 0 \\le r \\le 2$',
      ],
      correctIndex: 1,
      explanation: 'Thế $x = r\\cos\\varphi$ vào $x^2+y^2 \\le 4x \\iff r^2 \\le 4r\\cos\\varphi \\iff 0 \\le r \\le 4\\cos\\varphi$. Vì $r \\ge 0$ nên $\\cos\\varphi \\ge 0 \\iff -\\frac{\\pi}{2} \\le \\varphi \\le \\frac{\\pi}{2}$.',
    },
    {
      id: 'ma006-q2',
      topic: 'PTVP Cấp 2',
      trapLabel: 'Bẫy Độ bội $s$ khi đoán $y^*$',
      question: 'Cho PTVP $y\'\' - 6y\' + 9y = (x + 2)e^{3x}$. Dạng nghiệm riêng $y^*$ ĐÚNG là:',
      options: [
        '$y^* = (Ax + B)e^{3x}$',
        '$y^* = x(Ax + B)e^{3x}$',
        '$y^* = x^2(Ax + B)e^{3x}$',
        '$y^* = Ax^2 e^{3x}$',
      ],
      correctIndex: 2,
      explanation: 'PT đặc trưng $k^2 - 6k + 9 = (k-3)^2 = 0$ có nghiệm KÉP $k = 3$. Vế phải có $\\alpha = 3$ trùng nghiệm kép nên $s = 2 \\implies y^* = x^2(Ax + B)e^{3x}$.',
    },
    {
      id: 'ma006-q3',
      topic: 'Cực trị tự do',
      trapLabel: 'Bẫy Dấu $\\Delta$ & $A$',
      question: 'Tại điểm dừng $M_0$ của $f(x,y)$, biết $f\'\'_{xx} = -4$, $f\'\'_{xy} = 2$, $f\'\'_{yy} = -5$. Kết luận đúng là:',
      options: [
        '$M_0$ là điểm cực tiểu',
        '$M_0$ là điểm cực đại',
        '$M_0$ là điểm yên ngựa (không phải cực trị)',
        'Chưa đủ điều kiện kết luận',
      ],
      correctIndex: 1,
      explanation: 'Ta tính $\\Delta = AC - B^2 = (-4)(-5) - 2^2 = 20 - 4 = 16 > 0$. Vì $\\Delta > 0$ và $A = -4 < 0$ nên $M_0$ là điểm **cực đại**.',
    },
    {
      id: 'ma006-q4',
      topic: 'Công thức Green',
      trapLabel: 'Bẫy Chiều đường cong',
      question: 'Trong công thức Green, nếu đường cong khép kín $C$ đi **cùng chiều kim đồng hồ**, thì $\\oint_C Pdx + Qdy$ bằng:',
      options: [
        '$\\iint_D (Q\'_x - P\'_y)\\,dxdy$',
        '$-\\iint_D (Q\'_x - P\'_y)\\,dxdy$',
        '$\\iint_D (P\'_x + Q\'_y)\\,dxdy$',
        '$\\iint_D (P\'_x - Q\'_y)\\,dxdy$',
      ],
      correctIndex: 1,
      explanation: 'Chiều dương của biên $C$ là ngược chiều kim đồng hồ. Khi đi cùng chiều kim đồng hồ (chiều âm), phải thêm dấu TRỪ trước $\\iint_D (Q\'_x - P\'_y)\\,dxdy$.',
    },
  ],
  cheatSheetBlocks: [
    {
      title: 'Tích phân kép & Green',
      items: [
        { label: 'Tọa độ cực', math: 'x = r\\cos\\varphi,\\; y = r\\sin\\varphi,\\; dxdy = r\\,dr\\,d\\varphi' },
        { label: 'Công thức Green (+ ngược KĐH)', math: '\\oint_C Pdx + Qdy = \\iint_D (Q\'_x - P\'_y)\\,dxdy' },
      ],
    },
    {
      title: 'Cực trị & PTVP cốt lõi',
      items: [
        { label: 'Hessian 2 biến', math: '\\Delta = AC - B^2 > 0 \\text{ & } A>0 \\Rightarrow \\text{CT};\\; A<0 \\Rightarrow \\text{CĐ}' },
        { label: 'PTVP Tuyến tính cấp 1', math: 'y = e^{-\\int p\\,dx}\\left(C + \\int q\\,e^{\\int p\\,dx}\\,dx\\right)' },
        { label: 'PTVP Cấp 2 ($y^*$)', math: 'f(x) = e^{\\alpha x}P_n(x) \\implies y^* = x^s e^{\\alpha x} Q_n(x)' },
      ],
    },
  ],
  resources: [
    {
      title: 'UIT Knowledge — Ôn thi Cuối kỳ Giải tích (MA006)',
      channel: 'UIT Knowledge',
      url: 'https://www.youtube.com/results?search_query=UIT+Knowledge+giai+tich+MA006',
      description: 'Tóm tắt lấy lại gốc siêu tốc tích phân kép, cực trị hàm nhiều biến, PTVP và giải đề cuối kỳ UIT.',
    },
    {
      title: 'Ban học tập Công nghệ Phần mềm - UIT (MA006)',
      channel: 'BHT CNPM - UIT',
      url: 'https://www.youtube.com/@bhtcnpm/search?query=MA006',
      description: 'Buổi Training Cuối kỳ Giải tích của BHT CNPM: chữa chi tiết đề các năm 2021–2025.',
    },
    {
      title: 'Kho đề & Tài liệu MA006 — BHT CNPM',
      channel: 'Kho Đề UIT',
      url: 'https://www.bhtcnpm.com/',
      description: 'Tải trọn bộ đề thi cuối kỳ Giải tích UIT kèm đáp án chuẩn trình bày.',
    },
  ],
};
