import { SubjectData } from '@/types/course';

export const giaiTichData: SubjectData = {
  id: 'giai-tich',
  code: 'MA006',
  name: 'Giải tích (MA006)',
  shortName: 'Giải tích (MA006)',
  tagline: 'Trọn bộ 3 Đề Ôn Tập Cuối Kỳ chính thức UIT (đã giải đủ cả 5 câu: Đổi cận · Thể tích · PTVP · Tối ưu lồi KKT · Gradient Descent Armijo)',
  uploadFolder: 'de-thi-goc/02-giai-tich-ma006/gt',
  accent: {
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950/60',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    gradient: 'from-emerald-600 to-teal-600',
  },
  examMeta: {
    duration: '90 phút',
    openBook: false,
    openBookNote: 'KHÔNG sử dụng tài liệu — Được mang máy tính Casio fx-580VN X (cực quan trọng cho Câu 5 làm tròn 6 chữ số!)',
    format: 'Cố định 5 Câu Tự luận: Câu 1 Đổi cận (2đ) · Câu 2 Thể tích (2đ) · Câu 3 PTVP (3.5đ) · Câu 4 Tối ưu lồi KKT (1.5đ) · Câu 5 Gradient Armijo (1đ)',
    focusScope: 'Tích phân kép ghép 2 miền, Thể tích tọa độ trụ/cầu, PTVP cấp 1 (tuyến tính/Bernoulli) & cấp 2, Tối ưu lồi + KKT, Gradient Descent + Backtracking Line Search',
  },
  overallRuleSummary:
    'Phân tích trực tiếp từ **3 Đề Ôn Tập Cuối Kỳ Giải tích (MA006) chính thức của UIT** bạn vừa cung cấp cho thấy QUY LUẬT RA ĐỀ BẤT BIẾN 100% ở cả 5 câu: **Câu 1 (2đ)** Đổi thứ tự tổng 2 tích phân kép ghép miền; **Câu 2 (2đ)** Tính thể tích khối $\\Omega$ (tọa độ cực/trụ hoặc tọa độ cầu); **Câu 3 (3.5đ)** 1 câu PTVP cấp 1 (tuyến tính hoặc Bernoulli ẩn biến $x(y)$!) + 1 câu PTVP cấp 2 hệ số hằng; **Câu 4 (1.5đ)** Chứng minh Tối ưu lồi bằng ma trận Hessian + giải hệ điều kiện KKT; **Câu 5 (1đ)** 1–2 bước lặp Gradient Descent kết hợp Backtracking Line Search (điều kiện Armijo, $p=0.5, c=10^{-4}$, làm tròn 6 chữ số thập phân)!',
  oneNightStrategy: {
    targetPass: 'Ăn trọn 3 câu "công thức cứng, làm máy móc": Câu 3 PTVP (3.5đ) + Câu 4 Chứng minh lồi & KKT (1.5đ) + Câu 5 Bấm Casio Armijo (1.0đ) = 6.0 điểm chắc tay trước khi xử lý Câu 1–2!',
    targetHigh: 'Làm chủ kỹ năng tìm giao điểm & vẽ phác miền $D$ ở Câu 1 (2đ) + thuộc nằm lòng Jacobian tọa độ cực ($r$) và tọa độ cầu ($\\rho^2\\sin\\theta$) ở Câu 2 (2đ) → 9.0–10 điểm!',
    goldenRules: [
      'Câu 1 (Đổi cận tổng 2 tích phân): Tìm giao điểm của CÁC ĐƯỜNG BIÊN trước → Vẽ nháp hình miền $D$ → Chiếu lên trục còn lại và bắn mũi tên NGANG (cho $dx\\,dy$) hoặc DỌC (cho $dy\\,dx$).',
      'Câu 2 (Thể tích $\\Omega$): Thấy mặt cầu $x^2+y^2+z^2 \\le R^2$ cắt mặt nón → dùng **Tọa độ cầu** ($|J| = \\rho^2\\sin\\theta$) nhanh gấp 3 lần! Thấy paraboloid cắt trụ tròn → dùng **Tọa độ cực** ($|J| = r$).',
      'Câu 3 (PTVP): Cẩn thận bẫy Đề 3 Câu 3a ($x\' - 2xy = x^4 y^3$) — ở đây **$x$ là hàm theo biến $y$** ($x\' = dx/dy$), là PTVP Bernoulli theo $x(y)$!',
      'Câu 4 (Tối ưu lồi + KKT): Nếu hàm mục tiêu $f$ **lồi chặt** (ma trận Hessian xác định dương) thì bài toán có **NGHIỆM DUY NHẤT** → tìm được 1 trường hợp $\\lambda$ thỏa mãn hết mọi điều kiện là ĐƯỢC DỪNG NGAY!',
      'Câu 5 (Armijo): Lưu hàm $f(x)$ và $f\'(x)$ vào Casio fx-580VN X (phím `CALC`), luôn thử $t = 1$ trước; nếu sai Armijo thì nhân $t \\leftarrow p \\cdot t = 0.5$ rồi thử tiếp, làm tròn đủ **6 chữ số thập phân**!',
    ],
  },
  yearSlots: [
    {
      year: 'Đề Ôn Số 1',
      folderKey: 'de-on-1',
      semester: 'File gốc: ĐỀ ON CK GT SO 1.pdf',
      examId: 'gt-real-1',
      headline: 'Đổi cận √(x/3) & 2−x · Thể tích trụ lệch tâm · PTVP ln(x) & cấp 2 · KKT −ln(x)−ln(y)+z² · Armijo 2 biến',
      tags: ['5 câu giải full 100%', 'Đổi cận 2 miền', 'Tọa độ cực', 'KKT', 'Armijo ℝ²'],
      sourceNote: 'Trích xuất nguyên văn từ de-thi-goc/02-giai-tich-ma006/gt/ĐỀ ON CK GT SO 1.pdf + bổ sung giải chi tiết Câu 1, 2, 3!',
    },
    {
      year: 'Đề Ôn Số 2',
      folderKey: 'de-on-2',
      semester: 'File gốc: ĐỀ ÔN GIẢI TÍCH SỐ 2.pdf',
      examId: 'gt-real-2',
      headline: 'Đổi cận 2x² & 3−x · Thể tích nón-cầu (tọa độ cầu) · PTVP e^(3x²) & s=1 · KKT e^x+e^y+z²/2 · Armijo 1 biến',
      tags: ['5 câu giải full 100%', 'Gộp thành 1 tích phân', 'Tọa độ cầu', 'PTVP s=1', 'KKT & Armijo'],
      sourceNote: 'Trích xuất nguyên văn từ de-thi-goc/02-giai-tich-ma006/gt/ĐỀ ÔN GIẢI TÍCH SỐ 2.pdf + giải full 5 câu!',
    },
    {
      year: 'Đề Ôn Số 3',
      folderKey: 'de-on-3',
      semester: 'File gốc: ĐỀ ÔN CK GT SỐ 3.pdf',
      examId: 'gt-real-3',
      headline: 'Đổi cận cung tròn 1+√(2y−y²) · Thể tích nón-cầu R=2 · Bẫy Bernoulli x(y) · KKT Hessian không chéo · Armijo 2 bước',
      tags: ['5 câu giải full 100%', 'Cung tròn lệch tâm', 'Bẫy x\'=dx/dy', 'Hessian 3×3', 'Armijo 2 bước'],
      sourceNote: 'Trích xuất nguyên văn từ de-thi-goc/02-giai-tich-ma006/gt/ĐỀ ÔN CK GT SỐ 3.pdf + giải full 5 câu!',
    },
  ],
  exams: [
    // ===================== ĐỀ ÔN TẬP GIẢI TÍCH SỐ 1 =====================
    {
      id: 'gt-real-1',
      title: 'Đề Ôn Tập Giải Tích Số 1 (Nguyên bản PDF UIT — Giải đủ 5/5 câu)',
      academicYear: 'Đề Ôn Tập Số 1',
      semesterLabel: 'File gốc: ĐỀ ON CK GT SO 1.pdf · 90 phút',
      durationMinutes: 90,
      openBook: false,
      openBookText: 'Không sử dụng tài liệu · Được dùng Casio fx-580VN X',
      overviewNote:
        'Nguyên văn 5 câu từ file PDF của bạn. File gốc chỉ có đáp án Câu 4 & 5 — tại đây đã bổ sung đầy đủ lời giải từng li từng tí cho cả Câu 1, Câu 2, Câu 3 và trình bày siêu dễ hiểu Câu 4, Câu 5!',
      questions: [
        {
          id: 'gt-r1-c1',
          number: 'Câu 1',
          points: '2.0 điểm',
          topicTag: 'Đổi thứ tự lấy tích phân kép (Ghép 2 miền parabol & đường thẳng)',
          frequencyBadge: '100% ra thi',
          statement:
            'Đổi thứ tự lấy tích phân sau:\n$$I = \\int_0^1 dx \\int_{\\sqrt{\\frac{x}{3}}}^{\\sqrt{x}} f(x, y)\\,dy + \\int_1^{\\frac{4}{3}} dx \\int_{\\sqrt{\\frac{x}{3}}}^{2 - x} f(x, y)\\,dy$$',
          readProblemGuide: {
            keywords: ['y = √(x/3) <=> x = 3y²', 'y = √x <=> x = y²', 'y = 2 - x <=> x = 2 - y', 'x = 4/3'],
            firstThought:
              'Bước tối quan trọng: Rút $x$ theo $y$ cho TẤT CẢ 3 đường biên và tìm tọa độ giao điểm! Tại $x = 1$: $\\sqrt{1} = 2 - 1 = 1 \\Rightarrow (1, 1)$. Tại $x = \\frac{4}{3}$: $\\sqrt{\\frac{4}{9}} = \\frac{2}{3} = 2 - \\frac{4}{3} \\Rightarrow (\\frac{4}{3}, \\frac{2}{3})$!',
            bhtPresentationRule:
              'Vẽ phác 3 đường $x = y^2$, $x = 3y^2$ và $x = 2 - y$ trên mặt phẳng $Oxy$, đánh dấu rõ mốc $y = \\frac{2}{3}$ nơi biên bên phải đổi từ parabol $x = 3y^2$ sang đường thẳng $x = 2 - y$!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Xác định các đường biên của miền $D = D_1 \\cup D_2$ và rút $x$ theo $y$',
              thoughtProcess: 'Vì mọi $x \\ge 0, y \\ge 0$, bình phương 2 vế phương trình căn để rút $x$ theo $y$ rất gọn.',
              explanation:
                '- **Miền $D_1$:** $0 \\le x \\le 1,\\; \\sqrt{\\dfrac{x}{3}} \\le y \\le \\sqrt{x}$.\n- **Miền $D_2$:** $1 \\le x \\le \\dfrac{4}{3},\\; \\sqrt{\\dfrac{x}{3}} \\le y \\le 2 - x$.\nĐổi phương trình các đường biên sang dạng $x = g(y)$ (với $y \\ge 0$):\n1. $y = \\sqrt{x} \\iff x = y^2$ (biên trên của $D_1$).\n2. $y = \\sqrt{\\dfrac{x}{3}} \\iff x = 3y^2$ (biên dưới chung của cả $D_1$ và $D_2$).\n3. $y = 2 - x \\iff x = 2 - y$ (biên trên của $D_2$).',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Tìm chính xác 3 giao điểm để xác định tung độ chia miền $y$',
              thoughtProcess: 'Giao điểm sẽ cho ta biết hình chiếu của $D$ lên trục $Oy$ chạy từ đâu đến đâu và đổi biên tại giá trị $y$ nào!',
              explanation:
                '- Giao của $x = y^2$ và $x = 3y^2$: $y^2 = 3y^2 \\iff y = 0 \\implies O(0, 0)$.\n- Giao của $x = y^2$ và $x = 2 - y$: $y^2 + y - 2 = 0 \\iff y = 1$ (vì $y \\ge 0$) $\\implies A(1, 1)$.\n- Giao của $x = 3y^2$ và $x = 2 - y$: $3y^2 + y - 2 = 0 \\iff (3y - 2)(y + 1) = 0 \\iff y = \\dfrac{2}{3} \\implies B\\left(\\dfrac{4}{3}, \\dfrac{2}{3}\\right)$.\nNhư vậy hình chiếu của toàn miền $D$ lên trục $Oy$ là $0 \\le y \\le 1$, và tại $y = \\dfrac{2}{3}$ biên bên phải chuyển từ $x = 3y^2$ sang $x = 2 - y$.',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Bắn mũi tên NGANG (trái → phải) trên từng đoạn $y$ để viết lại tích phân',
              thoughtProcess: 'Thử 1 điểm ở đoạn $y \\in [0, 2/3]$ (VD $y = 0.5$): $y^2 = 0.25 < 3y^2 = 0.75$. Thử ở đoạn $y \\in [2/3, 1]$ (VD $y = 0.8$): $y^2 = 0.64 < 2 - 0.8 = 1.2$. Khớp 100%!',
              explanation:
                '- **Đoạn 1 ($0 \\le y \\le \\dfrac{2}{3}$):** Mũi tên ngang đi vào ở parabol $x = y^2$, đi ra ở parabol $x = 3y^2$.\n- **Đoạn 2 ($\\dfrac{2}{3} \\le y \\le 1$):** Mũi tên ngang đi vào ở parabol $x = y^2$, đi ra ở đường thẳng $x = 2 - y$.\nVậy kết quả đổi thứ tự là:\n$$I = \\int_0^{\\frac{2}{3}} dy \\int_{y^2}^{3y^2} f(x, y)\\,dx + \\int_{\\frac{2}{3}}^1 dy \\int_{y^2}^{2 - y} f(x, y)\\,dx$$',
            },
          ],
          finalAnswer: '$I = \\displaystyle\\int_0^{2/3} dy \\int_{y^2}^{3y^2} f(x, y)\\,dx + \\int_{2/3}^1 dy \\int_{y^2}^{2-y} f(x, y)\\,dx$',
        },
        {
          id: 'gt-r1-c2',
          number: 'Câu 2',
          points: '2.0 điểm',
          topicTag: 'Tính thể tích khối $\\Omega$ (Paraboloid & Mặt trụ lệch tâm $x^2+y^2 \\le 2y$)',
          frequencyBadge: '100% ra thi',
          statement:
            'Tính thể tích khối $\\Omega$ giới hạn bởi:\n$$\\begin{cases} x^2 + y^2 - 2z \\ge 0,\\; z \\ge 0 \\\\ x^2 + y^2 - 2y \\le 0 \\end{cases}$$',
          readProblemGuide: {
            keywords: ['0 <= z <= (x²+y²)/2', 'x² + y² <= 2y', 'tọa độ cực lệch tâm theo Oy'],
            firstThought:
              'Rút $z$ từ bất đẳng thức đầu: $0 \\le z \\le \\frac{x^2 + y^2}{2}$. Hình chiếu $D$ lên $Oxy$ là hình tròn $x^2 + y^2 \\le 2y$ (nằm hoàn toàn ở nửa trên $y \\ge 0$) → đổi tọa độ cực với $0 \\le \\varphi \\le \\pi,\\; 0 \\le r \\le 2\\sin\\varphi$!',
            bhtPresentationRule: 'Ghi rõ bước chuyển tích phân bội ba về tích phân kép $V = \\iint_D \\frac{x^2+y^2}{2}\\,dxdy$, rồi ghi đủ Jacobian $J = r$.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Rút cận $z$ và xác định hình chiếu $D$ trên $Oxy$',
              thoughtProcess: 'Từ $x^2 + y^2 - 2z \\ge 0$ chuyển vế được $2z \\le x^2 + y^2 \\iff z \\le \\frac{x^2 + y^2}{2}$.',
              explanation:
                'Ta có $0 \\le z \\le \\dfrac{x^2 + y^2}{2}$ và hình chiếu $D$ của $\\Omega$ lên $Oxy$ là:\n$$D = \\{(x, y) : x^2 + y^2 \\le 2y\\} = \\{(x, y) : x^2 + (y - 1)^2 \\le 1\\}$$\nDo đó thể tích khối $\\Omega$ là:\n$$V = \\iiint_\\Omega dx\\,dy\\,dz = \\iint_D \\left(\\frac{x^2 + y^2}{2} - 0\\right)dx\\,dy = \\frac{1}{2}\\iint_D (x^2 + y^2)\\,dx\\,dy$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Chuyển sang Tọa độ cực & Tìm cận $(r, \\varphi)$',
              thoughtProcess: 'Thay $x = r\\cos\\varphi, y = r\\sin\\varphi$ vào $x^2 + y^2 \\le 2y$: được $r^2 \\le 2r\\sin\\varphi \\iff 0 \\le r \\le 2\\sin\\varphi$. Vì $r \\ge 0 \\implies \\sin\\varphi \\ge 0 \\implies 0 \\le \\varphi \\le \\pi$!',
              explanation:
                'Đặt $x = r\\cos\\varphi,\\; y = r\\sin\\varphi$ ($|J| = r \\Rightarrow dx\\,dy = r\\,dr\\,d\\varphi$).\nCận miền $D$: $0 \\le \\varphi \\le \\pi,\\; 0 \\le r \\le 2\\sin\\varphi$.\nThay vào tích phân (nhớ nhân Jacobian $r$ thành $r^2 \\cdot r = r^3$!):\n$$V = \\frac{1}{2}\\int_0^\\pi d\\varphi \\int_0^{2\\sin\\varphi} r^3\\,dr = \\frac{1}{2}\\int_0^\\pi \\left[\\frac{r^4}{4}\\right]_0^{2\\sin\\varphi} d\\varphi = \\frac{1}{2}\\int_0^\\pi 4\\sin^4\\varphi\\,d\\varphi = 2\\int_0^\\pi \\sin^4\\varphi\\,d\\varphi$$',
              warning: 'Nhớ $x^2 + y^2 = r^2$ nhân thêm Jacobian $r$ thành $r^3$ (không phải $r^2$)! Và $(2\\sin\\varphi)^4 / 4 = 16\\sin^4\\varphi / 4 = 4\\sin^4\\varphi$.',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Hạ bậc tính $\\int_0^\\pi \\sin^4\\varphi\\,d\\varphi$',
              thoughtProcess: 'Dùng $\\sin^2\\varphi = \\frac{1 - \\cos 2\\varphi}{2}$ hai lần; nhớ tích phân của $\\cos(2\\varphi)$ và $\\cos(4\\varphi)$ trên $[0, \\pi]$ đều bằng $0$!',
              explanation:
                '$$\\sin^4\\varphi = \\left(\\frac{1 - \\cos 2\\varphi}{2}\\right)^2 = \\frac{1 - 2\\cos 2\\varphi + \\cos^2 2\\varphi}{4} = \\frac{1}{4}\\left(1 - 2\\cos 2\\varphi + \\frac{1 + \\cos 4\\varphi}{2}\\right) = \\frac{3}{8} - \\frac{1}{2}\\cos 2\\varphi + \\frac{1}{8}\\cos 4\\varphi$$\nLấy tích phân từ $0$ đến $\\pi$:\n$$V = 2\\left[\\frac{3}{8}\\varphi - \\frac{1}{4}\\sin 2\\varphi + \\frac{1}{32}\\sin 4\\varphi\\right]_0^\\pi = 2 \\cdot \\frac{3\\pi}{8} = \\frac{3\\pi}{4}$$',
              casioKeys: 'Chuyển máy sang RAD (`SHIFT MENU → 2 → 2`), bấm $2\\int_0^\\pi (\\sin x)^4 dx$ → ra `2.356194...`, bấm `3π/4` → ra đúng `2.356194...`!',
            },
          ],
          finalAnswer: '$V = \\dfrac{3\\pi}{4}$',
        },
        {
          id: 'gt-r1-c3',
          number: 'Câu 3',
          points: '3.5 điểm',
          topicTag: 'PTVP Cấp 1 Tuyến tính Cauchy ($y(2) = \\ln 2$) & PTVP Cấp 2 Nghiệm kép',
          frequencyBadge: '100% ra thi',
          statement:
            'Giải các phương trình vi phân sau:\n**a)** $y\' - \\dfrac{1}{x\\ln x}y = x e^x \\ln x$, với $y(2) = \\ln 2$.\n\n**b)** $y\'\' + 2y\' + y = 2x e^x$.',
          readProblemGuide: {
            keywords: ['p(x) = -1/(x ln x)', 'đặt u = ln x', 'y(2) = ln 2', 'k² + 2k + 1 = 0 -> k = -1 ≠ α = 1'],
            firstThought:
              'Ý (a): Nhìn thấy $\\frac{1}{x\\ln x}$ là biết ngay $\\int \\frac{dx}{x\\ln x} = \\ln|\\ln x|$ → nhân thừa số tích phân $\\frac{1}{\\ln x}$ nó triệt tiêu luôn chữ $\\ln x$ bên vế phải, chỉ còn $\\int x e^x dx$ siêu đẹp!\nÝ (b): $k = -1$ (nghiệm kép), còn vế phải có $\\alpha = +1 \\neq -1$ nên độ bội $s = 0$ (KHÔNG nhân thêm $x$)!',
            bhtPresentationRule: 'Ở ý (a), đừng quên bước cuối thay $y(2) = \\ln 2$ để tìm hằng số $C = 1 - e^2$!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Giải ý (a): Tuyến tính cấp 1 & Tìm hằng số $C$ từ $y(2) = \\ln 2$',
              thoughtProcess: 'Áp dụng công thức $y = e^{-\\int p\\,dx}\\left(C + \\int q\\,e^{\\int p\\,dx}\\,dx\\right)$ với $x > 1$ (vì đề cho tại $x = 2$).',
              explanation:
                'Ta có $p(x) = -\\dfrac{1}{x\\ln x}$ và $q(x) = x e^x \\ln x$.\nTính tích phân phụ (đặt $u = \\ln x \\Rightarrow du = \\frac{dx}{x}$):\n$$\\int p(x)\\,dx = -\\int \\frac{dx}{x\\ln x} = -\\ln(\\ln x)$$\nSuy ra $e^{\\int p(x)\\,dx} = e^{-\\ln(\\ln x)} = \\dfrac{1}{\\ln x}$ và $e^{-\\int p(x)\\,dx} = \\ln x$.\nThế vào công thức nghiệm tổng quát:\n$$y = \\ln x \\left(C + \\int (x e^x \\ln x)\\cdot \\frac{1}{\\ln x}\\,dx\\right) = \\ln x \\left(C + \\int x e^x\\,dx\\right)$$\nTích phân từng phần $\\int x e^x\\,dx$ (đặt $u = x, dv = e^x dx \\Rightarrow du = dx, v = e^x$):\n$$\\int x e^x\\,dx = x e^x - \\int e^x\\,dx = (x - 1)e^x$$\nDo đó nghiệm tổng quát: $y = \\big(C + (x - 1)e^x\\big)\\ln x$.\nThay điều kiện $y(2) = \\ln 2$:\n$$\\ln 2 = \\big(C + (2 - 1)e^2\\big)\\ln 2 \\iff 1 = C + e^2 \\iff C = 1 - e^2$$\nVậy nghiệm riêng là: $$y = \\big(1 - e^2 + (x - 1)e^x\\big)\\ln x$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Giải ý (b): PTVP cấp 2 $y\'\' + 2y\' + y = 2x e^x$',
              thoughtProcess: 'Giải PT đặc trưng ra $k_1 = k_2 = -1$. Vế phải có $\\alpha = 1 \\neq -1$ → chọn thẳng $y^* = (Ax + B)e^x$ ($s = 0$).',
              explanation:
                '1. **Nghiệm thuần nhất $y_0$:** PT đặc trưng $k^2 + 2k + 1 = (k + 1)^2 = 0 \\iff k_1 = k_2 = -1$ (nghiệm kép).\n   $$y_0 = (C_1 + C_2 x)e^{-x}$$\n2. **Nghiệm riêng $y^*$:** Vế phải $2x e^{1\\cdot x}$ có $\\alpha = 1$ không trùng $k = -1$ ($s = 0$), đa thức bậc 1:\n   $$y^* = (Ax + B)e^x$$\n   Đạo hàm bằng công thức nhanh $(Pe^x)\' = (P + P\')e^x$:\n   - $(y^*)\' = (Ax + A + B)e^x$\n   - $(y^*)\'\' = (Ax + 2A + B)e^x$\n3. **Thế vào PT ban đầu và rút gọn $e^x$:**\n   $$(Ax + 2A + B) + 2(Ax + A + B) + (Ax + B) = 2x$$\n   $$\\iff 4Ax + (4A + 4B) = 2x + 0 \\iff \\begin{cases} 4A = 2 \\\\ 4A + 4B = 0 \\end{cases} \\iff \\begin{cases} A = \\frac{1}{2} \\\\ B = -\\frac{1}{2} \\end{cases}$$\n   Vậy $y^* = \\dfrac{1}{2}(x - 1)e^x$.\n4. **Kết luận:** $y = (C_1 + C_2 x)e^{-x} + \\dfrac{1}{2}(x - 1)e^x$.',
            },
          ],
          finalAnswer: '(a) $y = \\big(1 - e^2 + (x - 1)e^x\\big)\\ln x$   |   (b) $y = (C_1 + C_2 x)e^{-x} + \\dfrac{1}{2}(x - 1)e^x$',
        },
        {
          id: 'gt-r1-c4',
          number: 'Câu 4',
          points: '1.5 điểm',
          topicTag: 'Chứng minh Tối ưu lồi & Điều kiện Karush-Kuhn-Tucker (KKT)',
          frequencyBadge: '100% ra thi',
          statement:
            'Cho bài toán tối ưu $(\\mathcal{P})$:\n$$\\min f(x, y, z) = -\\ln(x) - \\ln(y) + z^2$$\nthỏa mãn các điều kiện: $x + y = 4;\\; z - 1 \\le 0;\\; x - y - 2 \\le 0$.\n**a)** Chứng minh $(\\mathcal{P})$ là bài toán tối ưu lồi.\n**b)** Sử dụng điều kiện Karush-Kuhn-Tucker (KKT) để xác định nghiệm tối ưu của bài toán $(\\mathcal{P})$.',
          readProblemGuide: {
            keywords: ['Chứng minh tối ưu lồi (Hessian xác định dương)', 'Hàm Lagrange L', 'Hệ KKT', 'Xét trường hợp λ₁, λ₂'],
            firstThought:
              'Ý (a) chứng minh đủ 3 ý: (1) Tập xác định $D$ lồi, (2) Ma trận Hessian $H_f$ xác định dương (đường chéo toàn số dương $\\Rightarrow f$ lồi chặt), (3) Ràng buộc đẳng thức $h$ là hàm Affine, các ràng buộc $g_i \\le 0$ là hàm lồi.\nÝ (b) vì $f$ **lồi chặt** nên bài toán có **NGHIỆM DUY NHẤT** — cứ thử trường hợp dễ nhất $\\lambda_1 = 0, \\lambda_2 = 0$ trước!',
            bhtPresentationRule: 'Viết đủ 6 phương trình trong hệ KKT (3 đạo hàm riêng = 0, đẳng thức, và 2 cặp điều kiện bù $\\lambda_i g_i = 0, \\lambda_i \\ge 0, g_i \\le 0$).',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Ý (a): Chứng minh $(\\mathcal{P})$ là bài toán tối ưu lồi',
              thoughtProcess: 'Tính các đạo hàm riêng cấp 2 để lập ma trận Hessian $H_f$ (đây là ma trận đường chéo nên xét xác định dương cực nhanh!).',
              explanation:
                '- **Tập xác định:** $D = \\{(x, y, z) \\mid x > 0, y > 0\\}$ là tập lồi.\n- **Hàm mục tiêu $f(x, y, z)$:** Các đạo hàm riêng cấp 2 là $f_{xx} = \\frac{1}{x^2},\\; f_{yy} = \\frac{1}{y^2},\\; f_{zz} = 2$; các đạo hàm hỗn hợp đều bằng $0$:\n$$H_f = \\begin{bmatrix} \\frac{1}{x^2} & 0 & 0 \\\\ 0 & \\frac{1}{y^2} & 0 \\\\ 0 & 0 & 2 \\end{bmatrix}$$\nVới mọi $x > 0, y > 0$, các phần tử trên đường chéo chính đều dương ($\\frac{1}{x^2}>0, \\frac{1}{y^2}>0, 2>0$) $\\implies H_f$ xác định dương $\\implies f$ là **hàm lồi chặt**.\n- **Các hàm ràng buộc:**\n  - $h(x, y, z) = x + y - 4 = 0$ là hàm Affine.\n  - $g_1(x, y, z) = z - 1$ và $g_2(x, y, z) = x - y - 2$ là các hàm bậc nhất nên đều là hàm lồi.\nVậy $(\\mathcal{P})$ là **bài toán tối ưu lồi**.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Ý (b): Lập hàm Lagrange và viết hệ điều kiện KKT',
              thoughtProcess: 'Gắn nhân tử $\\nu$ cho ràng buộc dấu bằng ($h=0$) và nhân tử $\\lambda_1, \\lambda_2 \\ge 0$ cho các ràng buộc $\\le 0$.',
              explanation:
                'Hàm Lagrange:\n$$L(x, y, z, \\nu, \\lambda_1, \\lambda_2) = -\\ln x - \\ln y + z^2 + \\nu(x + y - 4) + \\lambda_1(z - 1) + \\lambda_2(x - y - 2)$$\nHệ điều kiện KKT:\n$$\\begin{cases} \\nabla_x L = -\\frac{1}{x} + \\nu + \\lambda_2 = 0 \\iff \\frac{1}{x} = \\nu + \\lambda_2 & (1) \\\\ \\nabla_y L = -\\frac{1}{y} + \\nu - \\lambda_2 = 0 \\iff \\frac{1}{y} = \\nu - \\lambda_2 & (2) \\\\ \\nabla_z L = 2z + \\lambda_1 = 0 \\iff z = -\\frac{\\lambda_1}{2} & (3) \\\\ x + y = 4 & (4) \\\\ \\lambda_1(z - 1) = 0,\\; \\lambda_1 \\ge 0,\\; z \\le 1 & (5) \\\\ \\lambda_2(x - y - 2) = 0,\\; \\lambda_2 \\ge 0,\\; x - y \\le 2 & (6) \\end{cases}$$',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Xét các trường hợp của $\\lambda_1, \\lambda_2$ & Kết luận nghiệm tối ưu',
              thoughtProcess: 'Tách riêng $\\lambda_1$ (vì chỉ dính tới $z$) rồi xét tiếp $\\lambda_2$ (dính tới $x, y$).',
              explanation:
                '- **Xét $\\lambda_1$:**\n  - Nếu $\\lambda_1 > 0 \\implies z = 1$ (từ (5)). Thay vào (3): $1 = -\\frac{\\lambda_1}{2} \\implies \\lambda_1 = -2 < 0$ (Vô lý — Loại!).\n  - Vậy bắt buộc **$\\lambda_1 = 0 \\implies z = 0$** (thỏa $z \\le 1$).\n\n- **Xét $\\lambda_2$ (với $z = 0, \\lambda_1 = 0$):**\n  - **TH1 ($\\lambda_2 = 0$):** Từ (1) và (2) suy ra $\\frac{1}{x} = \\frac{1}{y} \\iff x = y$. Thế vào (4): $x + x = 4 \\iff x = 2, y = 2$. Kiểm tra (6): $x - y - 2 = 2 - 2 - 2 = -2 \\le 0$ (**Thỏa mãn!**).\n  - **TH2 ($\\lambda_2 > 0$):** Từ (6) suy ra $x - y = 2$. Kết hợp $x + y = 4$ được $x = 3, y = 1$. Trừ (1) cho (2): $2\\lambda_2 = \\frac{1}{3} - 1 = -\\frac{2}{3} \\implies \\lambda_2 = -\\frac{1}{3} < 0$ (Vô lý — Loại!).\n\nVậy điểm tối ưu duy nhất là **$x^* = 2,\\; y^* = 2,\\; z^* = 0$**, giá trị tối ưu **$f^* = -\\ln 2 - \\ln 2 + 0 = -2\\ln 2$**.',
            },
          ],
          finalAnswer: '$x^* = (2, 2, 0)$ với giá trị tối ưu $f^* = -2\\ln 2$.',
        },
        {
          id: 'gt-r1-c5',
          number: 'Câu 5',
          points: '1.0 điểm',
          topicTag: 'Gradient Descent + Backtracking Line Search (Điều kiện Armijo)',
          frequencyBadge: '100% ra thi',
          statement:
            'Thực hiện 01 bước lặp theo phương pháp hướng giảm Gradient kết hợp Backtracking Line Search để tìm nghiệm xấp xỉ $x^{(1)}$ của bài toán:\n$$f(x_1, x_2) = e^{x_1} + x_1^2 + 2x_2^2 - 2x_1 - 2x_1 x_2$$\nở đó $x = (x_1, x_2) \\in \\mathbb{R}^2$, với điểm xuất phát $x^{(0)} = (0, 0),\\; p = 0.5,\\; c = 10^{-4}$, các phép tính làm tròn đến **6 chữ số thập phân**.',
          readProblemGuide: {
            keywords: ['∇f(x₁, x₂)', 'Điều kiện Armijo', 't = 1 -> t = 0.5', 'làm tròn 6 chữ số thập phân'],
            firstThought: 'Cứ áp dụng đúng công thức Armijo: $f(x^{(0)} - t\\nabla f(x^{(0)})) \\le f(x^{(0)}) - c t \\|\\nabla f(x^{(0)})\\|^2$. Luôn kiểm tra $t = 1$ trước; sai thì lấy $t = p \\cdot 1 = 0.5$ kiểm tra tiếp!',
            bhtPresentationRule: 'Giữ đúng **6 chữ số sau dấu phẩy** ở mọi kết quả trung gian để khớp 100% barem!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Tính Gradient $\\nabla f(x_1, x_2)$, $f(x^{(0)})$ và $\\|\\nabla f(x^{(0)})\\|^2$',
              thoughtProcess: 'Đạo hàm riêng theo $x_1$ và $x_2$, rồi thế $x^{(0)} = (0, 0)$.',
              explanation:
                '- $\\nabla f(x_1, x_2) = \\left(e^{x_1} + 2x_1 - 2 - 2x_2,\\; 4x_2 - 2x_1\\right)$.\n- Tại $x^{(0)} = (0, 0)$:\n  - $f(0, 0) = e^0 + 0 + 0 - 0 - 0 = 1$.\n  - $\\nabla f(0, 0) = (e^0 - 2,\\; 0) = (-1,\\; 0)$.\n  - $\\|\\nabla f(0, 0)\\|^2 = (-1)^2 + 0^2 = 1$.\n- Điều kiện Armijo cần kiểm tra: $$f\\big(x^{(0)} - t\\nabla f(x^{(0)})\\big) \\le f(x^{(0)}) - c t \\|\\nabla f(x^{(0)})\\|^2$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Kiểm tra $t = 1$ (không thỏa) → Giảm $t = 0.5$ (thỏa mãn!)',
              thoughtProcess: 'Vì $\\nabla f(0,0) = (-1, 0)$ nên $x^{(0)} - t\\nabla f(0,0) = (t, 0)$ tính siêu gọn!',
              explanation:
                '- **Thử $t = 1$:**\n  - Điểm thử: $x^{(0)} - 1\\cdot(-1, 0) = (1, 0)$.\n  - Vế trái: $f(1, 0) = e^1 + 1^2 - 2(1) = e - 1 \\approx 1.718282$.\n  - Vế phải: $1 - 10^{-4} \\times 1 \\times 1 = 0.999900$.\n  - Vì $1.718282 > 0.999900 \\implies t = 1$ **KHÔNG thỏa** Armijo. Cập nhật $t = p \\cdot 1 = 0.5$.\n\n- **Thử $t = 0.5$:**\n  - Điểm thử: $x^{(1)} = x^{(0)} - 0.5(-1, 0) = (0.5,\\; 0)$.\n  - Vế trái: $f(0.5, 0) = e^{0.5} + 0.5^2 - 2(0.5) \\approx 0.898721$.\n  - Vế phải: $1 - 10^{-4} \\times 0.5 \\times 1 = 0.999950$.\n  - Vì $0.898721 \\le 0.999950 \\implies$ **Chấp nhận $t = 0.5$**!',
              casioKeys: 'Bấm thẳng `e^0.5 + 0.5^2 - 2*0.5` trên Casio → `0.89872127...` → làm tròn 6 chữ số: `0.898721`.',
            },
          ],
          finalAnswer: '$x^{(1)} = (0.500000,\\; 0)$ (chấp nhận bước nhảy $t = 0.5$).',
        },
      ],
    },

    // ===================== ĐỀ ÔN TẬP GIẢI TÍCH SỐ 2 =====================
    {
      id: 'gt-real-2',
      title: 'Đề Ôn Tập Giải Tích Số 2 (Nguyên bản PDF UIT — Giải đủ 5/5 câu)',
      academicYear: 'Đề Ôn Tập Số 2',
      semesterLabel: 'File gốc: ĐỀ ÔN GIẢI TÍCH SỐ 2.pdf · 90 phút',
      durationMinutes: 90,
      openBook: false,
      openBookText: 'Không sử dụng tài liệu · Được dùng Casio fx-580VN X',
      overviewNote:
        'Nguyên văn 5 câu từ file PDF Đề số 2: Đổi cận gộp gọn thành 1 tích phân, Thể tích nón-cầu bằng tọa độ cầu, PTVP cấp 1 $e^{3x^2}$ & cấp 2 cộng hưởng $s=1$, KKT & Armijo 1 biến.',
      questions: [
        {
          id: 'gt-r2-c1',
          number: 'Câu 1',
          points: '2.0 điểm',
          topicTag: 'Đổi thứ tự tích phân kép (Gộp 2 miền thành DUY NHẤT 1 tích phân!)',
          frequencyBadge: '100% ra thi',
          statement:
            'Đổi thứ tự lấy tích phân sau:\n$$I = \\int_0^1 dx \\int_0^{2x^2} f(x, y)\\,dy + \\int_1^3 dx \\int_0^{3 - x} f(x, y)\\,dy$$',
          readProblemGuide: {
            keywords: ['y = 2x² <=> x = √(y/2)', 'y = 3 - x <=> x = 3 - y', 'giao điểm (1, 2)'],
            firstThought:
              'Tại $x = 1$, cả $y = 2(1)^2 = 2$ lẫn $y = 3 - 1 = 2$ đều gặp nhau ở đỉnh $(1, 2)$! Nên khi bắn mũi tên NGANG từ $y = 0$ lên $y = 2$, biên trái LUÔN là $x = \\sqrt{y/2}$, biên phải LUÔN là $x = 3 - y$ → gộp thành **1 tích phân duy nhất**!',
            bhtPresentationRule: 'Nhớ kiểm tra nhánh $x \\ge 0$ để rút $y = 2x^2 \\iff x = +\\sqrt{\\frac{y}{2}}$ (dấu cộng vì miền nằm ở góc phần tư I).',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Phân tích miền $D = D_1 \\cup D_2$ và rút $x$ theo $y$',
              thoughtProcess: 'Cả hai miền đều có đáy chung là trục hoành $y = 0$ (từ $x = 0$ đến $x = 3$).',
              explanation:
                '- $D_1$: $0 \\le x \\le 1,\\; 0 \\le y \\le 2x^2$ (trên là parabol $y = 2x^2 \\iff x = \\sqrt{\\frac{y}{2}}$ vì $x \\ge 0$).\n- $D_2$: $1 \\le x \\le 3,\\; 0 \\le y \\le 3 - x$ (trên là đường thẳng $y = 3 - x \\iff x = 3 - y$).\nGiao điểm đỉnh của 2 đường cong: $2x^2 = 3 - x$ với $x \\in [0,3] \\implies x = 1, y = 2$ (đỉnh $A(1, 2)$).',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Bắn mũi tên NGANG để viết lại thành 1 tích phân duy nhất',
              thoughtProcess: 'Chiếu lên trục $Oy$: điểm thấp nhất $y = 0$, cao nhất là đỉnh $A(1, 2)$ nên $0 \\le y \\le 2$.',
              explanation:
                'Với mọi $y \\in [0, 2]$, mũi tên ngang đi vào ở parabol $x = \\sqrt{\\dfrac{y}{2}}$ và đi ra ở đường thẳng $x = 3 - y$:\n$$I = \\int_0^2 dy \\int_{\\sqrt{\\frac{y}{2}}}^{3 - y} f(x, y)\\,dx$$',
            },
          ],
          finalAnswer: '$I = \\displaystyle\\int_0^2 dy \\int_{\\sqrt{y/2}}^{3-y} f(x, y)\\,dx$',
        },
        {
          id: 'gt-r2-c2',
          number: 'Câu 2',
          points: '2.0 điểm',
          topicTag: 'Tính thể tích khối Nón–Cầu (Dùng Tọa độ cầu siêu nhanh!)',
          frequencyBadge: '100% ra thi',
          statement:
            'Tính thể tích khối $\\Omega$ giới hạn bởi:\n$$\\begin{cases} \\sqrt{x^2 + y^2} \\le z \\\\ x^2 + y^2 + z^2 \\le 1 \\end{cases}$$',
          readProblemGuide: {
            keywords: ['mặt nón √(x²+y²) <= z', 'mặt cầu x²+y²+z² <= 1', 'tọa độ cầu |J| = ρ² sinθ'],
            firstThought:
              'Thấy mặt nón + mặt cầu tâm $O$ → dùng **Tọa độ cầu** là chân ái! Góc mở của nón $z = \\sqrt{x^2+y^2}$ là $\\tan\\theta = 1 \\iff \\theta = \\frac{\\pi}{4}$!',
            bhtPresentationRule: 'Ghi đủ 3 công thức tọa độ cầu ($x, y, z$) và định thức Jacobian $|J| = \\rho^2\\sin\\theta$.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Đổi biến sang Tọa độ cầu và tìm cận $(\\rho, \\theta, \\varphi)$',
              thoughtProcess: 'Trong tọa độ cầu: $x^2 + y^2 + z^2 = \\rho^2$ và $\\sqrt{x^2 + y^2} = \\rho\\sin\\theta$, $z = \\rho\\cos\\theta$.',
              explanation:
                'Đặt $\\begin{cases} x = \\rho\\sin\\theta\\cos\\varphi \\\\ y = \\rho\\sin\\theta\\sin\\varphi \\\\ z = \\rho\\cos\\theta \\end{cases}$ với $|J| = \\rho^2\\sin\\theta$.\nThay vào điều kiện khối $\\Omega$:\n- Mặt cầu $x^2 + y^2 + z^2 \\le 1 \\iff \\rho^2 \\le 1 \\iff 0 \\le \\rho \\le 1$.\n- Mặt nón $\\sqrt{x^2 + y^2} \\le z \\iff \\rho\\sin\\theta \\le \\rho\\cos\\theta \\iff \\tan\\theta \\le 1$ (vì $z \\ge 0$) $\\iff 0 \\le \\theta \\le \\dfrac{\\pi}{4}$.\n- Góc quay quanh $Oz$: $0 \\le \\varphi \\le 2\\pi$.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Tính tích phân bội ba (tách thành tích 3 tích phân độc lập!)',
              thoughtProcess: 'Cả 3 cận đều là hằng số nên tách thành tích của 3 tích phân 1 biến — tính trong 2 dòng!',
              explanation:
                '$$V = \\int_0^{2\\pi} d\\varphi \\int_0^{\\frac{\\pi}{4}} \\sin\\theta\\,d\\theta \\int_0^1 \\rho^2\\,d\\rho = (2\\pi) \\cdot \\Big[-\\cos\\theta\\Big]_0^{\\frac{\\pi}{4}} \\cdot \\left[\\frac{\\rho^3}{3}\\right]_0^1$$\n$$= 2\\pi \\left(1 - \\frac{\\sqrt{2}}{2}\\right)\\cdot\\frac{1}{3} = \\frac{\\pi(2 - \\sqrt{2})}{3}$$',
            },
          ],
          finalAnswer: '$V = \\dfrac{\\pi(2 - \\sqrt{2})}{3}$',
        },
        {
          id: 'gt-r2-c3',
          number: 'Câu 3',
          points: '3.5 điểm',
          topicTag: 'PTVP Cấp 1 Tuyến tính ($e^{3x^2}$) & PTVP Cấp 2 Cộng hưởng ($s = 1$, bậc 2)',
          frequencyBadge: '100% ra thi',
          statement:
            'Giải các phương trình vi phân sau:\n**a)** $y\' - 6xy = e^{3x^2}(3x^2 + 1)$.\n\n**b)** $y\'\' - 2y\' - 3y = e^{3x}(x^2 + 1)$.',
          readProblemGuide: {
            keywords: ['p(x) = -6x => ∫p = -3x²', 'k² - 2k - 3 = 0 => k = -1, k = 3', 'α = 3 trùng nghiệm đơn (s = 1)'],
            firstThought:
              'Ý (a): $e^{\\int (-6x)dx} = e^{-3x^2}$ nhân vào $q(x) = e^{3x^2}(3x^2 + 1)$ nó TRIỆT TIÊU SẠCH $e^{3x^2}$, còn đúng $\\int (3x^2+1)dx = x^3 + x$!\nÝ (b): $k = 3$ trùng với $\\alpha = 3$ → $s = 1$ → chọn $y^* = x(Ax^2 + Bx + C)e^{3x}$!',
            bhtPresentationRule: 'Ở ý (b), đặt $P(x) = Ax^3 + Bx^2 + Cx$ rồi dùng mẹo đạo hàm $y\'\' - 2y\' - 3y = (4P\' + P\'\')e^{3x}$ để tránh sai dấu khi khai triển đa thức bậc 3!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Giải ý (a): Tuyến tính cấp 1 siêu gọn',
              thoughtProcess: 'Thay trực tiếp $p(x) = -6x$ vào công thức nghiệm tổng quát.',
              explanation:
                'Ta có $\\int p(x)\\,dx = \\int (-6x)\\,dx = -3x^2 \\implies e^{\\int p\\,dx} = e^{-3x^2},\\; e^{-\\int p\\,dx} = e^{3x^2}$.\n$$y = e^{3x^2}\\left(C + \\int e^{3x^2}(3x^2 + 1)\\cdot e^{-3x^2}\\,dx\\right) = e^{3x^2}\\left(C + \\int (3x^2 + 1)\\,dx\\right) = (x^3 + x + C)e^{3x^2}$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Giải ý (b): Nghiệm thuần nhất $y_0$ & Nghiệm riêng $y^*$ độ bội $s = 1$',
              thoughtProcess: 'PT đặc trưng $k^2 - 2k - 3 = 0 \\iff k = -1, k = 3$. Vì $\\alpha = 3$ trùng nghiệm đơn $k = 3$ nên $s = 1$.',
              explanation:
                '1. **Nghiệm thuần nhất:** $y_0 = C_1 e^{-x} + C_2 e^{3x}$.\n2. **Chọn $y^*$:** $y^* = x(Ax^2 + Bx + C)e^{3x} = P(x)e^{3x}$ với $P(x) = Ax^3 + Bx^2 + Cx$.\n3. **Đạo hàm rút gọn nhanh:**\n   - $(y^*)\' = (3P + P\')e^{3x}$\n   - $(y^*)\'\' = (9P + 6P\' + P\'\')e^{3x}$\n   - Thế vào vế trái: $y\'\' - 2y\' - 3y = \\big[(9 - 6 - 3)P + (6 - 2)P\' + P\'\'\\big]e^{3x} = (4P\' + P\'\')e^{3x}$.\n4. **Đồng nhất hệ số** với $P\' = 3Ax^2 + 2Bx + C$ và $P\'\' = 6Ax + 2B$:\n   $$4P\' + P\'\' = 12Ax^2 + (8B + 6A)x + (4C + 2B) = x^2 + 0x + 1$$\n   $$\\iff \\begin{cases} 12A = 1 \\\\ 8B + 6A = 0 \\\\ 4C + 2B = 1 \\end{cases} \\iff \\begin{cases} A = \\frac{1}{12} \\\\ B = -\\frac{1}{16} \\\\ C = \\frac{9}{32} \\end{cases}$$\n5. **Kết luận:** $y = C_1 e^{-x} + C_2 e^{3x} + \\left(\\dfrac{1}{12}x^3 - \\dfrac{1}{16}x^2 + \\dfrac{9}{32}x\\right)e^{3x}$.',
            },
          ],
          finalAnswer: '(a) $y = (x^3 + x + C)e^{3x^2}$   |   (b) $y = C_1 e^{-x} + C_2 e^{3x} + \\left(\\dfrac{1}{12}x^3 - \\dfrac{1}{16}x^2 + \\dfrac{9}{32}x\\right)e^{3x}$',
        },
        {
          id: 'gt-r2-c4',
          number: 'Câu 4',
          points: '1.5 điểm',
          topicTag: 'Tối ưu lồi & KKT ($\\min e^x + e^y + \\frac{1}{2}z^2$)',
          frequencyBadge: '100% ra thi',
          statement:
            'Cho bài toán tối ưu $(\\mathcal{P})$:\n$$\\min f(x, y, z) = e^x + e^y + \\frac{1}{2}z^2$$\nthỏa mãn: $x + y = 2;\\; z^2 - 1 \\le 0;\\; -x \\le 0$.\n**a)** Chứng minh $(\\mathcal{P})$ là bài toán tối ưu lồi.\n**b)** Sử dụng điều kiện KKT để giải bài toán $(\\mathcal{P})$.',
          readProblemGuide: {
            keywords: ['Hessian diag(e^x, e^y, 1)', 'g₁ = z² - 1 lồi', 'f lồi chặt => nghiệm duy nhất'],
            firstThought: 'Hàm $f$ lồi chặt trên $\\mathbb{R}^3$! Thử ngay TH1 ($\\lambda_1 = 0, \\lambda_2 = 0$) ra $x=1, y=1, z=0$ thỏa hết mọi ràng buộc → vì lồi chặt nên nghiệm DUY NHẤT!',
            bhtPresentationRule: 'Ghi đủ ma trận Hessian $H_f$, kiểm tra $g_1\'\' = 2 > 0$ (lồi) và ghi rõ nhận xét "vì $f$ lồi chặt nên bài toán có nghiệm duy nhất" (hoặc xét đủ 4 TH đều được!).',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Ý (a): Chứng minh bài toán tối ưu lồi',
              thoughtProcess: 'Tập xác định $D = \\mathbb{R}^3$ lồi; $H_f = \\text{diag}(e^x, e^y, 1)$ có đường chéo toàn số dương với mọi $(x, y, z) \\in \\mathbb{R}^3$.',
              explanation:
                '- $D = \\mathbb{R}^3$ là tập lồi.\n- Ma trận Hessian: $H_f = \\begin{bmatrix} e^x & 0 & 0 \\\\ 0 & e^y & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$. Vì $e^x > 0, e^y > 0, 1 > 0\\; \\forall x, y, z$ nên $H_f$ xác định dương $\\implies f$ **lồi chặt**.\n- Ràng buộc: $h = x + y - 2 = 0$ là Affine; $g_1 = z^2 - 1$ có $g_1\'\' = 2 > 0$ (hàm lồi); $g_2 = -x$ là hàm bậc nhất (hàm lồi).\nVậy $(\\mathcal{P})$ là bài toán tối ưu lồi.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Ý (b): Hệ KKT và xét trường hợp $\\lambda_1, \\lambda_2$',
              thoughtProcess: 'Viết $L = e^x + e^y + \\frac{1}{2}z^2 + \\nu(x+y-2) + \\lambda_1(z^2 - 1) + \\lambda_2(-x)$.',
              explanation:
                'Hệ điều kiện KKT:\n$$\\begin{cases} e^x + \\nu - \\lambda_2 = 0 & (1) \\\\ e^y + \\nu = 0 \\implies \\nu = -e^y & (2) \\\\ z(1 + 2\\lambda_1) = 0 & (3) \\\\ x + y = 2 & (4) \\\\ z^2 \\le 1,\\; \\lambda_1 \\ge 0,\\; \\lambda_1(z^2 - 1) = 0 & (5) \\\\ -x \\le 0,\\; \\lambda_2 \\ge 0,\\; \\lambda_2(-x) = 0 & (6) \\end{cases}$$\n- **Nhận xét nhanh từ (3):** Vì $\\lambda_1 \\ge 0 \\implies 1 + 2\\lambda_1 \\ge 1 > 0 \\implies$ bắt buộc **$z = 0$**, kéo theo $z^2 - 1 = -1 \\neq 0 \\implies$ từ (5) bắt buộc **$\\lambda_1 = 0$**! (Loại ngay lập tức TH3 & TH4!)\n- **TH1 ($\\lambda_1 = 0, \\lambda_2 = 0$):** Từ (1) & (2): $e^x - e^y = 0 \\iff x = y$. Thế vào (4) được $x = 1, y = 1$. Kiểm tra: $z^2 = 0 \\le 1$ và $-x = -1 \\le 0$ (**Thỏa mãn!**).\n- **TH2 ($\\lambda_1 = 0, \\lambda_2 > 0$):** Từ (6) $\\Rightarrow x = 0 \\Rightarrow y = 2$. Từ (1),(2) $\\Rightarrow \\lambda_2 = e^0 - e^2 = 1 - e^2 < 0$ (Loại!).\nVậy điểm tối ưu duy nhất: **$x^* = (1, 1, 0)$**, giá trị tối ưu **$f^* = e^1 + e^1 + 0 = 2e$**.',
            },
          ],
          finalAnswer: '$x^* = (1, 1, 0)$ với giá trị tối ưu $f^* = 2e$.',
        },
        {
          id: 'gt-r2-c5',
          number: 'Câu 5',
          points: '1.0 điểm',
          topicTag: 'Gradient Descent + Backtracking Armijo 1 biến',
          frequencyBadge: '100% ra thi',
          statement:
            'Thực hiện 1 bước lặp theo phương pháp hướng giảm Gradient kết hợp Backtracking Line Search tìm $x^{(1)}$ của:\n$$f(x) = e^x + x^2 - (e^{0.4} + 0.8)x$$\nvới $x^{(0)} = 0,\\; p = 0.5,\\; c = 10^{-4}$, làm tròn đến 6 chữ số thập phân.',
          readProblemGuide: {
            keywords: ['f\'(x) = e^x + 2x - e^0.4 - 0.8', 'x^(0) = 0', 'thử t = 1 -> t = 0.5'],
            firstThought: '1 biến còn dễ bấm Casio hơn nữa! Gõ sẵn $f(x)$ vào máy dùng `CALC` tính tức thì ở $t = 1$ và $t = 0.5$!',
            bhtPresentationRule: 'Ghi rõ công thức Armijo 1 biến $f(x^{(k)} - t f\'(x^{(k)})) \\le f(x^{(k)}) - c t |f\'(x^{(k)})|^2$.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Tính $f(x^{(0)})$ và $f\'(x^{(0)})$ tại $x^{(0)} = 0$',
              thoughtProcess: 'Đạo hàm $f\'(x) = e^x + 2x - e^{0.4} - 0.8$.',
              explanation:
                '- $f(0) = e^0 = 1$.\n- $f\'(0) = 1 - e^{0.4} - 0.8 = 0.2 - e^{0.4} \\approx -1.291825$.\n- $|f\'(0)|^2 \\approx 1.668811$.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Kiểm tra Armijo tại $t = 1$ (loại) và $t = 0.5$ (nhận)',
              thoughtProcess: 'Thay lần lượt $t = 1$ rồi $t = 0.5$ vào công thức Armijo.',
              explanation:
                '- **Với $t = 1$:** $x_{\\text{thử}} = 0 - 1(-1.291825) = 1.291825 \\implies f(1.291825) \\approx 2.347597$.\n  Vế phải Armijo: $1 - 10^{-4}(1)(1.668811) = 0.999833$. Vì $2.347597 > 0.999833$ nên **loại $t = 1$**.\n- **Với $t = 0.5$:** $x^{(1)} = 0 - 0.5(-1.291825) = 0.645912 \\implies f(0.645912) \\approx 0.844612$.\n  Vế phải Armijo: $1 - 10^{-4}(0.5)(1.668811) = 0.999917$. Vì $0.844612 \\le 0.999917$ nên **chấp nhận $t = 0.5$**!',
            },
          ],
          finalAnswer: '$x^{(1)} = 0.645912$',
        },
      ],
    },

    // ===================== ĐỀ ÔN TẬP GIẢI TÍCH SỐ 3 =====================
    {
      id: 'gt-real-3',
      title: 'Đề Ôn Tập Giải Tích Số 3 (Nguyên bản PDF UIT — Có bẫy cực hiểm Bernoulli $x\'(y)$!)',
      academicYear: 'Đề Ôn Tập Số 3',
      semesterLabel: 'File gốc: ĐỀ ÔN CK GT SỐ 3.pdf · 90 phút',
      durationMinutes: 90,
      openBook: false,
      openBookText: 'Không sử dụng tài liệu · Được dùng Casio fx-580VN X',
      overviewNote:
        'Đề số 3 là đề khó và hay nhất trong 3 đề: Đổi cận cung tròn lệch tâm, Tọa độ cầu nón-cầu $R=2$, bẫy Bernoulli coi $x$ là hàm theo $y$ ($x\' = dx/dy$), Hessian 3×3 không chéo và Armijo 2 bước lặp!',
      questions: [
        {
          id: 'gt-r3-c1',
          number: 'Câu 1',
          points: '2.0 điểm',
          topicTag: 'Đổi thứ tự tích phân kép (Cung tròn lệch tâm $x = 1 + \\sqrt{2y - y^2}$)',
          frequencyBadge: '100% ra thi',
          statement:
            'Đổi thứ tự lấy tích phân:\n$$I = \\int_0^{\\frac{1}{2}} dy \\int_1^{1 + \\sqrt{2y - y^2}} f(x, y)\\,dx + \\int_{\\frac{1}{2}}^1 dy \\int_{2y}^{1 + \\sqrt{2y - y^2}} f(x, y)\\,dx$$',
          readProblemGuide: {
            keywords: ['x = 1 + √(2y - y²) <=> (x-1)² + (y-1)² = 1', 'x = 2y <=> y = x/2', 'bắn mũi tên DỌC dy dx'],
            firstThought:
              'Bình phương đường biên phải thấy ngay đường tròn tâm $(1, 1)$ bán kính $1$! Với $0 \\le y \\le 1$ và $x \\ge 1$, đây là 1/4 đường tròn phía dưới-phải → rút ngược $y = 1 - \\sqrt{2x - x^2}$! Chiếu lên $Ox$ được $1 \\le x \\le 2$, gộp thành **1 tích phân duy nhất**!',
            bhtPresentationRule: 'Khi rút $y$ từ $(y - 1)^2 = 1 - (x - 1)^2$, PHẢI chọn dấu TRỪ ($y = 1 - \\sqrt{2x - x^2}$) vì miền nằm hoàn toàn dưới đường $y = 1$!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Nhận diện đường tròn $(x - 1)^2 + (y - 1)^2 = 1$ và rút $y$ theo $x$',
              thoughtProcess: 'Ta có $2y - y^2 = 1 - (y - 1)^2$. Chuyển số $1$ sang trái rồi bình phương!',
              explanation:
                '- Biên phải: $x = 1 + \\sqrt{2y - y^2} \\iff (x - 1)^2 = 2y - y^2 \\iff (x - 1)^2 + (y - 1)^2 = 1$ (với $x \\in [1, 2],\\; y \\in [0, 1]$).\n  Rút $y$ theo $x$: vì $y \\le 1$ nên lấy dấu trừ:\n  $$y = 1 - \\sqrt{1 - (x - 1)^2} = 1 - \\sqrt{2x - x^2}$$\n- Biên trái của $D_1$: $x = 1$ (với $0 \\le y \\le \\frac{1}{2}$).\n- Biên trái của $D_2$: $x = 2y \\iff y = \\dfrac{x}{2}$ (với $\\frac{1}{2} \\le y \\le 1$, đi từ $(1, \\frac{1}{2})$ đến $(2, 1)$).',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Bắn mũi tên DỌC (dưới → trên) trên $1 \\le x \\le 2$',
              thoughtProcess: 'Tại $x = 1$: biên dưới $y = 0$, biên trên $y = 1/2$. Tại $x = 2$: cả hai gặp nhau ở $(2, 1)$. Mọi đường dọc trên $[1, 2]$ đều đi vào ở cung tròn và đi ra ở đường thẳng $y = x/2$!',
              explanation:
                'Chiếu miền $D = D_1 \\cup D_2$ lên trục $Ox$ được $1 \\le x \\le 2$.\nBắn mũi tên dọc từ dưới lên trên: vào ở cung tròn $y = 1 - \\sqrt{2x - x^2}$, ra ở đường thẳng $y = \\dfrac{x}{2}$.\nVậy:\n$$I = \\int_1^2 dx \\int_{1 - \\sqrt{2x - x^2}}^{\\frac{x}{2}} f(x, y)\\,dy$$',
            },
          ],
          finalAnswer: '$I = \\displaystyle\\int_1^2 dx \\int_{1 - \\sqrt{2x - x^2}}^{x/2} f(x, y)\\,dy$',
        },
        {
          id: 'gt-r3-c2',
          number: 'Câu 2',
          points: '2.0 điểm',
          topicTag: 'Tính thể tích khối Nón–Cầu ($R = 2$, góc nón $\\frac{\\pi}{6}$)',
          frequencyBadge: '100% ra thi',
          statement:
            'Tính thể tích khối vật thể được giới hạn bởi:\n$$\\begin{cases} x^2 + y^2 \\le \\dfrac{z^2}{3},\\; z \\ge 0 \\\\ x^2 + y^2 + z^2 \\le 4 \\end{cases}$$',
          readProblemGuide: {
            keywords: ['x² + y² <= z²/3', 'x² + y² + z² <= 4 (R = 2)', 'tanθ <= 1/√3 => θ <= π/6'],
            firstThought: 'Y hệt Đề 2 nhưng bán kính $R = 2$ và góc nón $\\tan\\theta \\le \\frac{1}{\\sqrt{3}} \\iff 0 \\le \\theta \\le \\frac{\\pi}{6}$!',
            bhtPresentationRule: 'Ghi rõ $|J| = \\rho^2\\sin\\theta$ và tính chuẩn $\\cos(\\frac{\\pi}{6}) = \\frac{\\sqrt{3}}{2}$.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Đổi sang Tọa độ cầu và tính tích phân',
              thoughtProcess: '$\\rho \\in [0, 2]$, $\\theta \\in [0, \\frac{\\pi}{6}]$, $\\varphi \\in [0, 2\\pi]$.',
              explanation:
                'Đặt tọa độ cầu ($|J| = \\rho^2\\sin\\theta$):\n- $x^2 + y^2 + z^2 \\le 4 \\iff 0 \\le \\rho \\le 2$.\n- $x^2 + y^2 \\le \\frac{z^2}{3} \\iff \\rho^2\\sin^2\\theta \\le \\frac{\\rho^2\\cos^2\\theta}{3} \\iff \\tan\\theta \\le \\frac{1}{\\sqrt{3}} \\iff 0 \\le \\theta \\le \\frac{\\pi}{6}$ (vì $z \\ge 0$).\nTính thể tích:\n$$V = \\int_0^{2\\pi} d\\varphi \\int_0^{\\frac{\\pi}{6}} \\sin\\theta\\,d\\theta \\int_0^2 \\rho^2\\,d\\rho = (2\\pi)\\cdot\\Big[-\\cos\\theta\\Big]_0^{\\frac{\\pi}{6}}\\cdot\\left[\\frac{\\rho^3}{3}\\right]_0^2$$\n$$= 2\\pi\\left(1 - \\frac{\\sqrt{3}}{2}\\right)\\cdot\\frac{8}{3} = \\frac{8\\pi(2 - \\sqrt{3})}{3}$$',
            },
          ],
          finalAnswer: '$V = \\dfrac{8\\pi(2 - \\sqrt{3})}{3}$',
        },
        {
          id: 'gt-r3-c3',
          number: 'Câu 3',
          points: '3.5 điểm',
          topicTag: 'Bẫy cực hiểm Bernoulli theo hàm $x(y)$ ($x\' = dx/dy$) & PTVP Cấp 2 $s = 1$',
          frequencyBadge: '100% ra thi',
          statement:
            'Giải các phương trình vi phân:\n**a)** $x\' - 2xy = x^4 y^3$.\n\n**b)** $y\'\' - 5y\' + 6y = 3x e^{2x}$.',
          readProblemGuide: {
            keywords: ['x\' = dx/dy (x là hàm theo biến y!)', 'Bernoulli bậc α = 4', 'k² - 5k + 6 = 0 => k = 2, 3', 's = 1'],
            firstThought:
              '**CẢNH BÁO BẪY SIÊU HIỂM CÂU 3a:** Đề viết $x\'$ (KHÔNG phải $y\'$)! Nghĩa là **$x$ là hàm số theo biến độc lập $y$** ($x\' = \\frac{dx}{dy}$), dạng Bernoulli $x\' + P(y)x = Q(y)x^4$! Chia cho $x^4$ rồi đặt $z = x^{-3}$ sẽ ra tích phân sơ cấp siêu đẹp!',
            bhtPresentationRule: 'Ghi rõ nhận xét "Xem $x = x(y)$ là hàm theo biến $y$; kiểm tra nghiệm tầm thường $x = 0$" trước khi chia cho $x^4$!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Giải ý (a): PTVP Bernoulli theo hàm $x(y)$',
              thoughtProcess: 'Chia 2 vế cho $x^4$ (sau khi ghi nhận nghiệm $x = 0$), đặt $z = x^{1-4} = x^{-3}$.',
              explanation:
                '- Nhận xét $x = 0$ là một nghiệm của phương trình.\n- Với $x \\neq 0$, chia 2 vế cho $x^4$:\n$$x^{-4} x\' - 2y x^{-3} = y^3$$\n- Đặt $z = x^{-3} \\implies z\' = -3 x^{-4} x\' \\implies x^{-4} x\' = -\\dfrac{1}{3}z\'$.\n- Thay vào phương trình:\n$$-\\frac{1}{3}z\' - 2yz = y^3 \\iff z\' + 6yz = -3y^3$$\n- Đây là PTVP tuyến tính cấp 1 theo $z(y)$ với $P(y) = 6y \\implies \\int P(y)\\,dy = 3y^2$:\n$$z = e^{-3y^2}\\left(C - 3\\int y^3 e^{3y^2}\\,dy\\right)$$\n- Tính $\\int y^3 e^{3y^2}\\,dy$ bằng cách đặt $u = 3y^2 \\implies du = 6y\\,dy$ (và $y^2 = \\frac{u}{3}$):\n$$-3\\int y^3 e^{3y^2}\\,dy = -3\\int \\frac{u}{3} e^u \\frac{du}{6} = -\\frac{1}{6}\\int u e^u\\,du = -\\frac{1}{6}(u - 1)e^u = -\\frac{3y^2 - 1}{6}e^{3y^2}$$\n- Thế ngược lại:\n$$z = \\frac{1}{x^3} = C e^{-3y^2} - \\frac{3y^2 - 1}{6}$$',
              warning: 'Nếu lỡ đọc nhầm $x\'$ thành $y\'$, bạn sẽ gặp tích phân $\\int x^4 e^{2x^2}dx$ KHÔNG TÍNH ĐƯỢC bằng hàm sơ cấp! Đọc kỹ biến trong đề nhé!',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Giải ý (b): PTVP cấp 2 $y\'\' - 5y\' + 6y = 3x e^{2x}$ ($s = 1$)',
              thoughtProcess: 'PT đặc trưng $k^2 - 5k + 6 = 0 \\iff k = 2, k = 3$. Vế phải có $\\alpha = 2$ trùng nghiệm đơn $k = 2 \\implies s = 1$.',
              explanation:
                '1. $y_0 = C_1 e^{2x} + C_2 e^{3x}$.\n2. Chọn $y^* = x(Ax + B)e^{2x} = P(x)e^{2x}$ với $P(x) = Ax^2 + Bx$.\n3. Rút gọn nhanh: $y\'\' - 5y\' + 6y = \\big[(4 - 10 + 6)P + (4 - 5)P\' + P\'\'\\big]e^{2x} = (-P\' + P\'\')e^{2x}$.\n4. Với $P\' = 2Ax + B,\\; P\'\' = 2A$:\n   $$-2Ax + (2A - B) = 3x + 0 \\iff \\begin{cases} -2A = 3 \\\\ 2A - B = 0 \\end{cases} \\iff \\begin{cases} A = -\\frac{3}{2} \\\\ B = -3 \\end{cases}$$\n5. Kết luận: $y = C_1 e^{2x} + C_2 e^{3x} - \\left(\\dfrac{3}{2}x^2 + 3x\\right)e^{2x}$.',
            },
          ],
          finalAnswer: '(a) $\\dfrac{1}{x^3} = C e^{-3y^2} - \\dfrac{3y^2 - 1}{6}$ (và $x = 0$)   |   (b) $y = C_1 e^{2x} + C_2 e^{3x} - \\left(\\dfrac{3}{2}x^2 + 3x\\right)e^{2x}$',
        },
        {
          id: 'gt-r3-c4',
          number: 'Câu 4',
          points: '1.5 điểm',
          topicTag: 'Tối ưu lồi (Hessian 3×3 không chéo — Tiêu chuẩn Sylvester) & KKT',
          frequencyBadge: '100% ra thi',
          statement:
            'Cho bài toán tối ưu $(\\mathcal{P})$:\n$$\\min f(x, y, z) = x^2 + y^2 + 2z^2 - xy$$\nthỏa mãn: $x + y + z = 1;\\; 2x - 1 \\le 0;\\; z \\le 0$.\n**a)** Chứng minh $(\\mathcal{P})$ là bài toán tối ưu lồi.\n**b)** Sử dụng điều kiện KKT để giải bài toán $(\\mathcal{P})$.',
          readProblemGuide: {
            keywords: ['có số hạng -xy => Hessian KHÔNG phải ma trận chéo', 'định thức con chính Sylvester D1, D2, D3 > 0', 'rút ν = x - 2y'],
            firstThought: 'Vì có $-xy$ nên ma trận Hessian có phần tử ngoài đường chéo $f_{xy} = -1$ → BẮT BUỘC tính các định thức con chính ($D_1 = 2, D_{12} = 3, \\det(H_f) = 12$ đều $> 0$) để kết luận xác định dương!',
            bhtPresentationRule: 'Tính rõ cả định thức con cấp 1, cấp 2, cấp 3 theo tiêu chuẩn Sylvester rồi mới kết luận $f$ lồi chặt.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Ý (a): Chứng minh Hessian xác định dương bằng định thức con chính',
              thoughtProcess: 'Tính $f_{xx}=2, f_{yy}=2, f_{zz}=4, f_{xy}=-1, f_{xz}=f_{yz}=0$.',
              explanation:
                'Ma trận Hessian:\n$$H_f = \\begin{bmatrix} 2 & -1 & 0 \\\\ -1 & 2 & 0 \\\\ 0 & 0 & 4 \\end{bmatrix}$$\nCác định thức con chính:\n- Cấp 1: $D_1 = 2 > 0$.\n- Cấp 2: $D_2 = \\begin{vmatrix} 2 & -1 \\\\ -1 & 2 \\end{vmatrix} = 4 - 1 = 3 > 0$.\n- Cấp 3: $D_3 = \\det(H_f) = 4 \\cdot 3 = 12 > 0$.\nVậy $H_f$ xác định dương $\\implies f$ **lồi chặt** trên $D = \\mathbb{R}^3$. Các ràng buộc đều bậc nhất (Affine/lồi) $\\implies (\\mathcal{P})$ là bài toán tối ưu lồi.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Ý (b): Giải hệ KKT (Rút $\\nu = x - 2y$ thế vào 2 PT còn lại)',
              thoughtProcess: 'Từ $L_y = 2y - x + \\nu = 0$ rút ngay $\\nu = x - 2y$ để rút gọn hệ cực nhanh!',
              explanation:
                'Hàm Lagrange: $L = x^2 + y^2 + 2z^2 - xy + \\nu(x+y+z-1) + \\lambda_1(2x-1) + \\lambda_2 z$.\nHệ KKT sau khi thế $\\nu = x - 2y$ vào $L_x = 0$ và $L_z = 0$:\n- $(\\star)\\; 3x - 3y + 2\\lambda_1 = 0$\n- $(\\star\\star)\\; 4z + x - 2y + \\lambda_2 = 0$\n- Cùng $x + y + z = 1$, $2x \\le 1, \\lambda_1 \\ge 0, \\lambda_1(2x-1)=0$ và $z \\le 0, \\lambda_2 \\ge 0, \\lambda_2 z = 0$.\n\n- **TH1 ($\\lambda_1 = 0, \\lambda_2 = 0$):** Từ $(\\star) \\Rightarrow x = y$; từ $(\\star\\star) \\Rightarrow 4z - x = 0 \\Rightarrow x = y = 4z$. Thay vào $x+y+z=1 \\Rightarrow 9z = 1 \\Rightarrow z = \\frac{1}{9} > 0$ (Vi phạm $z \\le 0$ — Loại!).\n- **TH2 ($\\lambda_1 = 0, \\lambda_2 > 0$):** Do $\\lambda_2 > 0 \\Rightarrow z = 0$. Từ $(\\star) \\Rightarrow x = y$. Thay vào $x+y+0=1 \\Rightarrow x = 0.5, y = 0.5$.\n  - Kiểm tra $2x - 1 = 0 \\le 0$ (Thỏa!).\n  - Từ $(\\star\\star)$: $0 + 0.5 - 1 + \\lambda_2 = 0 \\implies \\lambda_2 = 0.5 > 0$ (**Thỏa mãn!**).\nVì $f$ lồi chặt nên bài toán có nghiệm duy nhất: **$x^* = (0.5,\\; 0.5,\\; 0)$**, **$f^* = 0.25$**.',
            },
          ],
          finalAnswer: '$x^* = (0.5,\\; 0.5,\\; 0)$ với giá trị tối ưu $f^* = 0.25$.',
        },
        {
          id: 'gt-r3-c5',
          number: 'Câu 5',
          points: '1.0 điểm',
          topicTag: 'Gradient Descent + Backtracking Armijo (2 bước lặp tìm $x^{(2)}$)',
          frequencyBadge: '100% ra thi',
          statement:
            'Thực hiện **2 bước lặp** theo phương pháp hướng giảm Gradient kết hợp Backtracking Line Search tìm $x^{(2)}$ của:\n$$\\min f(x) = \\ln(e^x - 1) - 4\\ln(x + 1)$$\nvới $x^{(0)} = 1,\\; p = 0.5,\\; c = 10^{-4}$, làm tròn đến 6 chữ số thập phân.',
          readProblemGuide: {
            keywords: ['2 bước lặp -> tìm x^(1) rồi tìm x^(2)', 'f\'(x) = e^x/(e^x - 1) - 4/(x+1)'],
            firstThought: 'Lập 2 khối rõ ràng: Lặp bước 1 ($x^{(0)} \\to x^{(1)}$) và Lặp bước 2 ($x^{(1)} \\to x^{(2)}$). Nhập sẵn $f(x)$ và $f\'(x)$ vào Casio để `CALC` không bị gõ sai!',
            bhtPresentationRule: 'Làm tròn đúng 6 chữ số thập phân ở mỗi bước lặp như hướng dẫn.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Bước lặp 1: Từ $x^{(0)} = 1$ tìm $x^{(1)}$',
              thoughtProcess: 'Tính $f\'(x) = \\frac{e^x}{e^x - 1} - \\frac{4}{x + 1}$. Thử $t = 1$ ngay!',
              explanation:
                '- Tại $x^{(0)} = 1$: $f(1) = \\ln(e - 1) - 4\\ln 2 \\approx -2.231264$.\n- $f\'(1) = \\dfrac{e}{e - 1} - 2 \\approx -0.418023 \\implies |f\'(1)|^2 \\approx 0.174743$.\n- **Thử $t = 1$:** $x_{\\text{thử}} = 1 - (-0.418023) = 1.418023 \\implies f(1.418023) \\approx -2.391104$.\n- Vế phải Armijo: $-2.231264 - 10^{-4}(1)(0.174743) = -2.231281$.\n- Vì $-2.391104 \\le -2.231281 \\implies$ **Chấp nhận $t = 1$**! Vậy **$x^{(1)} = 1.418023$**.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Bước lặp 2: Từ $x^{(1)} = 1.418023$ tìm $x^{(2)}$',
              thoughtProcess: 'Lặp lại y hệt quy trình tại $x^{(1)} = 1.418023$, nhớ bắt đầu thử lại từ $t = 1$!',
              explanation:
                '- Tại $x^{(1)} = 1.418023$: $f(x^{(1)}) \\approx -2.391104$.\n- $f\'(1.418023) = \\dfrac{e^{1.418023}}{e^{1.418023} - 1} - \\dfrac{4}{2.418023} \\approx -0.334648 \\implies |f\'(x^{(1)})|^2 \\approx 0.111989$.\n- **Thử $t = 1$:** $x_{\\text{thử}} = 1.418023 - (-0.334648) = 1.752671 \\implies f(1.752671) \\approx -2.487942$.\n- Vế phải Armijo: $-2.391104 - 10^{-4}(1)(0.111989) = -2.391115$.\n- Vì $-2.487942 \\le -2.391115 \\implies$ **Chấp nhận $t = 1$**! Vậy **$x^{(2)} = 1.752671$**.',
            },
          ],
          finalAnswer: '$x^{(2)} = 1.752671$',
        },
      ],
    },
  ],
  patterns: [
    {
      slot: 'Câu 1 · 2.0 điểm',
      title: 'Đổi thứ tự lấy tích phân kép (Ghép 2 miền)',
      points: '2.0 điểm',
      frequency: 100,
      priority: 'must-have',
      summary: 'Đề UIT mới luôn cho **tổng 2 tích phân lặp** (giới hạn bởi parabol, đường thẳng, cung tròn lệch tâm) yêu cầu vẽ miền và đổi thứ tự $dy\\,dx \\leftrightarrow dx\\,dy$.',
      recurringVariations: ['Ghép 2 parabol & đường thẳng (Đề 1)', 'Gộp 2 miền thành 1 tích phân (Đề 2)', 'Cung tròn $1+\\sqrt{2y-y^2}$ (Đề 3)'],
      uitKnowledgeTip: 'Luôn tìm chính xác giao điểm giữa các đường biên trước, sau đó kiểm tra ngược bằng cách thế 1 điểm mẫu nằm giữa miền!',
      bhtTip: 'Vẽ hình phác thảo miền $D$ ghi rõ tọa độ mọi giao điểm để lấy trọn điểm barem.',
    },
    {
      slot: 'Câu 2 · 2.0 điểm',
      title: 'Tính thể tích khối $\\Omega$ (Tọa độ Cực / Trụ / Cầu)',
      points: '2.0 điểm',
      frequency: 100,
      priority: 'high-trap',
      summary: 'Hệ 2 bất đẳng thức mô tả khối 3D: Paraboloid cắt trụ tròn lệch tâm ($|J|=r$) hoặc Mặt nón cắt Mặt cầu ($|J|=\\rho^2\\sin\\theta$).',
      recurringVariations: ['Paraboloid & trụ lệch tâm $x^2+y^2\\le 2y$ (Đề 1)', 'Mặt nón $\\theta=\\pi/4$ & cầu $R=1$ (Đề 2)', 'Mặt nón $\\theta=\\pi/6$ & cầu $R=2$ (Đề 3)'],
      uitKnowledgeTip: 'Thấy mặt cầu + mặt nón → dùng Tọa độ cầu tính trong 4 dòng; đừng dùng tọa độ trụ lấy căn rất dễ nhầm!',
      bhtTip: 'Bấm Casio kiểm tra tích phân 1 biến cuối cùng (nhớ bật chế độ RAD!).',
    },
    {
      slot: 'Câu 3 · 3.5 điểm',
      title: 'Phương trình Vi phân Cấp 1 & Cấp 2 hệ số hằng',
      points: '3.5 điểm',
      frequency: 100,
      priority: 'must-have',
      summary: 'Câu chiếm điểm CAO NHẤT đề (3.5đ)! Gồm 1 câu cấp 1 (tuyến tính hoặc Bernoulli — coi chừng bẫy hàm $x(y)$!) và 1 câu cấp 2 hệ số hằng.',
      recurringVariations: ['Tuyến tính cấp 1 Cauchy (Đề 1)', 'Tuyến tính cấp 1 $e^{3x^2}$ (Đề 2)', 'Bẫy Bernoulli $x\' - 2xy = x^4 y^3$ hàm theo $y$ (Đề 3)', 'Cấp 2 cộng hưởng $s = 1$'],
      uitKnowledgeTip: 'Nhìn thật kỹ đề viết $y\'$ hay $x\'$! Nếu viết $x\'$ thì xem $x$ là hàm theo $y$ ($dx/dy$)!',
      bhtTip: 'Với PTVP cấp 2 có đa thức bậc 2–3, dùng công thức $(P e^{\\alpha x})\' = (\\alpha P + P\')e^{\\alpha x}$ để rút gọn trước khi đồng nhất hệ số.',
    },
    {
      slot: 'Câu 4 · 1.5 điểm',
      title: 'Chứng minh Tối ưu lồi (Hessian) & Giải điều kiện KKT',
      points: '1.5 điểm',
      frequency: 100,
      priority: 'must-have',
      summary: '100% xuất hiện ở mọi đề MA006 UIT mới! Luôn chia 2 ý: (a) Chứng minh lồi bằng ma trận Hessian xác định dương, (b) Giải hệ KKT.',
      recurringVariations: ['Hessian đường chéo (Đề 1, 2)', 'Hessian 3×3 không chéo dùng tiêu chuẩn Sylvester (Đề 3)', 'Dừng sớm khi $f$ lồi chặt tìm được 1 nghiệm thỏa mãn'],
      uitKnowledgeTip: 'Chứng minh được $f$ lồi chặt thì bài toán có NGHIỆM DUY NHẤT → tìm được 1 TH thỏa mãn hết hệ KKT là kết luận ngay!',
      bhtTip: 'Viết đủ 3 yếu tố ở ý (a): tập xác định $D$ lồi, $H_f$ xác định dương, $h$ affine và $g_i$ lồi.',
    },
    {
      slot: 'Câu 5 · 1.0 điểm',
      title: 'Gradient Descent + Backtracking Line Search (Armijo)',
      points: '1.0 điểm',
      frequency: 100,
      priority: 'high-trap',
      summary: '100% xuất hiện ở Câu 5 với $p = 0.5, c = 10^{-4}$, làm tròn 6 chữ số thập phân (1 hoặc 2 bước lặp).',
      recurringVariations: ['Hàm 2 biến $f(x_1, x_2)$ (Đề 1)', 'Hàm 1 biến $f(x)$ 1 bước (Đề 2)', 'Hàm 1 biến $\\ln$ 2 bước lặp (Đề 3)'],
      uitKnowledgeTip: 'Luôn thử $t = 1$ trước; nếu vế trái > vế phải thì mới giảm $t = 0.5$. Lưu hàm vào Casio bấm `CALC` cho chuẩn tới 6 chữ số!',
      bhtTip: 'Không bỏ qua bước kiểm tra $t = 1$ dù biết $t = 0.5$ mới thỏa — phải trình bày bước loại $t = 1$ mới có đủ 1.0 điểm!',
    },
  ],
  quizzes: [
    {
      id: 'gt-q1',
      topic: 'Tọa độ cầu',
      trapLabel: 'Bẫy Góc nón Câu 2',
      question: 'Trong tọa độ cầu, bất đẳng thức mặt nón $x^2 + y^2 \\le \\dfrac{z^2}{3}$ với $z \\ge 0$ cho cận góc $\\theta$ là:',
      options: ['$0 \\le \\theta \\le \\frac{\\pi}{4}$', '$0 \\le \\theta \\le \\frac{\\pi}{6}$', '$0 \\le \\theta \\le \\frac{\\pi}{3}$', '$\\frac{\\pi}{6} \\le \\theta \\le \\frac{\\pi}{2}$'],
      correctIndex: 1,
      explanation: '$\\rho^2\\sin^2\\theta \\le \\frac{\\rho^2\\cos^2\\theta}{3} \\iff \\tan\\theta \\le \\frac{1}{\\sqrt{3}} \\iff 0 \\le \\theta \\le \\frac{\\pi}{6}$.',
    },
    {
      id: 'gt-q2',
      topic: 'PTVP Bernoulli biến $x(y)$',
      trapLabel: 'Bẫy Câu 3a Đề 3',
      question: 'Với phương trình $x\' - 2xy = x^4 y^3$ (xem $x = x(y)$), phép đổi biến đúng để đưa về PTVP tuyến tính cấp 1 là:',
      options: ['$z = y^{-2}$', '$z = x^{-3}$', '$z = x^3$', '$z = x^{-4}$'],
      correctIndex: 1,
      explanation: 'Đây là PTVP Bernoulli cho hàm $x(y)$ với bậc $\\alpha = 4$, nên đặt $z = x^{1-4} = x^{-3}$ để ra phương trình tuyến tính $z\' + 6yz = -3y^3$.',
    },
    {
      id: 'gt-q3',
      topic: 'Điều kiện Armijo',
      trapLabel: 'Câu 5 Backtracking Line Search',
      question: 'Trong Backtracking Line Search, điều kiện Armijo để chấp nhận bước nhảy $t$ là:',
      options: [
        '$f(x^{(k)} - t\\nabla f) \\ge f(x^{(k)}) - ct\\|\\nabla f\\|^2$',
        '$f(x^{(k)} - t\\nabla f) \\le f(x^{(k)}) - ct\\|\\nabla f\\|^2$',
        '$f(x^{(k)} + t\\nabla f) \\le f(x^{(k)}) + ct\\|\\nabla f\\|^2$',
        '$\\|\\nabla f(x^{(k)} - t\\nabla f)\\| \\le c t$',
      ],
      correctIndex: 1,
      explanation: 'Ta đi ngược hướng Gradient ($x^{(k)} - t\\nabla f$) và yêu cầu giá trị hàm mới phải giảm đủ mạnh: $\\le f(x^{(k)}) - ct\\|\\nabla f\\|^2$.',
    },
  ],
  cheatSheetBlocks: [
    {
      title: 'Tích phân bội (Câu 1 & 2)',
      items: [
        { label: 'Tọa độ cực / trụ', math: 'x=r\\cos\\varphi,\\; y=r\\sin\\varphi,\\; |J|=r' },
        { label: 'Tọa độ cầu (Nón cắt Cầu!)', math: 'x=\\rho\\sin\\theta\\cos\\varphi,\\; y=\\rho\\sin\\theta\\sin\\varphi,\\; z=\\rho\\cos\\theta,\\; |J|=\\rho^2\\sin\\theta' },
      ],
    },
    {
      title: 'PTVP · KKT · Armijo (Câu 3, 4, 5)',
      items: [
        { label: 'Tuyến tính cấp 1', math: 'y = e^{-\\int p\\,dx}\\left(C + \\int q\\,e^{\\int p\\,dx}\\,dx\\right)' },
        { label: 'Hàm Lagrange KKT', math: 'L = f + \\nu h + \\sum \\lambda_i g_i \\; (\\lambda_i \\ge 0,\\; g_i \\le 0,\\; \\lambda_i g_i = 0)' },
        { label: 'Điều kiện Armijo', math: 'f(x^{(k)} - t\\nabla f(x^{(k)})) \\le f(x^{(k)}) - c t \\|\\nabla f(x^{(k)})\\|^2' },
      ],
    },
  ],
  resources: [
    {
      title: 'UIT Knowledge — Ôn thi Cuối kỳ Giải tích (MA006)',
      channel: 'UIT Knowledge',
      url: 'https://www.youtube.com/results?search_query=UIT+Knowledge+giai+tich+MA006',
      description: 'Tóm tắt lấy gốc siêu tốc đổi cận tích phân kép, thể tích tọa độ cầu, PTVP và tối ưu KKT.',
    },
    {
      title: 'Ban Học Tập Công Nghệ Phần Mềm - UIT (Training MA006)',
      channel: 'BHT CNPM - UIT',
      url: 'https://www.youtube.com/@bhtcnpm/search?query=MA006',
      description: 'Video chữa đề cuối kỳ Giải tích UIT sát 100% ma trận 5 câu (gồm cả KKT & Gradient Descent).',
    },
    {
      title: 'Kho tài liệu MA006 — BHT CNPM',
      channel: 'Kho Đề UIT',
      url: 'https://www.bhtcnpm.com/',
      description: 'Tổng hợp slide bài giảng và bộ đề ôn cuối kỳ MA006.',
    },
  ],
};
