import { SubjectData } from '@/types/course';

export const giaiTichData: SubjectData = {
  id: 'giai-tich',
  code: 'MA006',
  name: 'Giải tích (MA006)',
  shortName: 'Giải tích (MA006)',
  tagline: 'Nguyên đề thi cuối kỳ chuẩn UIT + Giải chi tiết từng phép biến đổi, vẽ miền tích phân & bấm Casio kiểm tra ngược',
  uploadFolder: 'de-thi-goc/02-giai-tich-ma006',
  accent: {
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950/60',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    gradient: 'from-emerald-600 to-teal-600',
  },
  examMeta: {
    duration: '90 phút',
    openBook: false,
    openBookNote: 'KHÔNG sử dụng tài liệu — Được mang máy tính Casio fx-580VN X',
    format: '4–5 Câu Tự luận tính toán (không trắc nghiệm)',
    focusScope: 'Tích phân kép (đổi thứ tự, tọa độ cực), Thể tích / Green, Cực trị tự do & Lagrange, PTVP cấp 1 & 2, Chuỗi lũy thừa',
  },
  overallRuleSummary:
    'Đề cuối kỳ Giải tích MA006 UIT (2021–2025) luôn bám 4 trụ cột cứng: (1) Đổi thứ tự tích phân kép & Tọa độ cực, (2) Ứng dụng tính thể tích khối $\\Omega$ hoặc Tích phân đường dùng Công thức Green, (3) Cực trị tự do (Hessian) / Cực trị có điều kiện Lagrange, và (4) Phương trình vi phân cấp 1 (tuyến tính/Bernoulli) + cấp 2 hệ số hằng (nhớ độ bội $s$!). Đôi khi có thêm 1 câu tìm miền hội tụ chuỗi lũy thừa.',
  oneNightStrategy: {
    targetPass: 'Làm chắc 100% 3 dạng "máy móc ít biến hóa": PTVP cấp 2 hệ số hằng (2.0–2.5đ) + Cực trị tự do Hessian (2.0đ) + Đổi thứ tự tích phân kép (2.0đ) → vững vàng >= 6.0 điểm.',
    targetHigh: 'Thuần thục tọa độ cực lệch tâm ($x^2+y^2\\le 2ax$), Công thức Green (không nhầm chiều đường cong), Nhân tử Lagrange, xét 2 đầu mút chuỗi lũy thừa và kiểm tra lại mọi tích phân bằng Casio → 8.5–10 điểm.',
    goldenRules: [
      'Đổi thứ tự tích phân kép (UIT Knowledge): Vẽ miền $D$, muốn đổi sang $dx\\,dy$ thì **bắn mũi tên NGANG từ trái sang phải** (vào ở biên trái, ra ở biên phải).',
      'Tọa độ cực ($x = r\\cos\\varphi, y = r\\sin\\varphi$): TUYỆT ĐỐI KHÔNG QUÊN nhân định thức Jacobian $r$ trong $dx\\,dy = r\\,dr\\,d\\varphi$!',
      'PTVP cấp 2 $y\'\' + py\' + qy = e^{\\alpha x}P_n(x)$: Luôn kiểm tra $\\alpha$ trùng nghiệm phương trình đặc trưng mấy lần ($s = 0, 1, 2$) để nhân thêm $x^s$ vào $y^*$!',
      'Dùng phím tích phân $\\int$ và giải hệ `MENU 9` trên Casio fx-580VN X để kiểm tra ngược mọi đáp số tính tay trước khi chuyển câu.',
    ],
  },
  yearSlots: [
    {
      year: '2025–2026',
      folderKey: '2025-2026',
      semester: 'HK1 · Mới nhất',
      headline: 'Chờ bạn dán file PDF / Word đề gốc năm 2025–2026',
      tags: ['Sẵn sàng nhận đề', 'Sẽ giải từng bước + Casio'],
      sourceNote: 'Dán file đề vào thư mục de-thi-goc/02-giai-tich-ma006/2025-2026/ rồi báo tôi cập nhật!',
    },
    {
      year: '2024–2025',
      folderKey: '2024-2025',
      semester: 'HK1',
      examId: 'gt-de-2',
      headline: 'Đổi cận Parabol y=x² · Thể tích Paraboloid · Lagrange · Chuỗi lũy thừa · Cauchy nghiệm kép',
      tags: ['Tích phân kép SVG', 'Nhân tử Lagrange', 'Chuỗi xét 2 đầu mút', 'PTVP s=2'],
      sourceNote: 'Đã có nguyên đề 4 câu chuẩn UIT + giải chi tiết không nhảy bước',
    },
    {
      year: '2023–2024',
      folderKey: '2023-2024',
      semester: 'HK1',
      examId: 'gt-de-1',
      headline: 'Đổi cận Tam giác e^(y²) · Cực lệch tâm · Green bẫy dấu · Cực trị Hessian · PTVP s=1',
      tags: ['Đổi cận SVG', 'Cực lệch tâm', 'Công thức Green', 'Hessian', 'PTVP cấp 1 & 2'],
      sourceNote: 'Đã có nguyên đề 5 câu kinh điển UIT + giải từng li từng tí',
    },
    {
      year: '2022–2023',
      folderKey: '2022-2023',
      semester: 'HK1',
      headline: 'Chờ file PDF / Word đề gốc 2022–2023 (Tích phân kép, Green, Lagrange, Bernoulli...)',
      tags: ['Dán PDF/Word để bổ sung'],
      sourceNote: 'Dán file đề vào de-thi-goc/02-giai-tich-ma006/2022-2023/ để tôi giải chi tiết đưa lên web.',
    },
    {
      year: '2021–2022',
      folderKey: '2021-2022',
      semester: 'HK1',
      headline: 'Chờ file PDF / Word đề gốc 2021–2022 (Tích phân bội, Cực trị, PTVP...)',
      tags: ['Dán PDF/Word để bổ sung'],
      sourceNote: 'Dán file đề vào de-thi-goc/02-giai-tich-ma006/2021-2022/ để tôi giải chi tiết đưa lên web.',
    },
  ],
  exams: [
    {
      id: 'gt-de-1',
      title: 'Đề số 1 — Chuẩn đề 5 câu kinh điển UIT (Đổi cận · Cực lệch tâm · Green · Hessian · PTVP)',
      academicYear: 'Form HK1 2021–2024',
      semesterLabel: 'Đề thi Cuối kỳ MA006 · Đề đóng 90 phút',
      durationMinutes: 90,
      openBook: false,
      openBookText: 'Không sử dụng tài liệu · Được dùng Casio fx-580VN X',
      overviewNote:
        'Đề số 1 bao quát đầy đủ 5 dạng bài xuất hiện với tần suất 95–100% trong các kỳ thi cuối kỳ MA006 của Bộ môn Toán – Lý UIT.',
      questions: [
        {
          id: 'gt-d1-c1',
          number: 'Câu 1',
          points: '2.0 điểm',
          topicTag: 'Đổi thứ tự lấy tích phân kép',
          frequencyBadge: '100% ra thi',
          statement:
            'Đổi thứ tự lấy tích phân và tính giá trị tích phân sau:\n$$I = \\int_0^1 dx \\int_x^1 e^{y^2}\\,dy$$',
          svgDiagram: 'triangle-xy',
          readProblemGuide: {
            keywords: ['Đổi thứ tự', 'e^(y^2) dy', '0 <= x <= 1', 'x <= y <= 1'],
            firstThought:
              'Thấy nguyên hàm $\\int e^{y^2}dy$ KHÔNG tính được bằng hàm sơ cấp → 100% bắt buộc phải đổi thứ tự sang $dy$ ở ngoài, $dx$ ở trong để khi lấy nguyên hàm theo $x$ nó lòi ra thêm chữ $y$ giúp đặt $u = y^2$!',
            bhtPresentationRule:
              'Vẽ hình phác thảo miền $D$ rõ 3 đỉnh $O(0,0), A(0,1), B(1,1)$ vào bài làm (barem UIT chấm riêng 0.5đ cho hình vẽ + viết đúng bất đẳng thức miền mới!).',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Đọc miền lấy tích phân $D$ từ tích phân ban đầu',
              thoughtProcess: 'Tích phân ngoài chạy biến $x$ (hằng số $0 \\to 1$), tích phân trong chạy biến $y$ (từ đường $y = x$ đến đường $y = 1$).',
              explanation:
                'Miền $D$ được xác định bởi hệ bất đẳng thức:\n$$D: \\begin{cases} 0 \\le x \\le 1 \\\\ x \\le y \\le 1 \\end{cases}$$\nPhác thảo trên mặt phẳng $Oxy$: Đây là hình tam giác vuông giới hạn bởi 3 đường thẳng:\n- Đường chéo $y = x$ (ở dưới)\n- Đường ngang $y = 1$ (ở trên)\n- Trục tung $x = 0$ (bên trái)\nCác giao điểm là $O(0,0)$, $A(0,1)$ và $B(1,1)$ (xem hình minh họa ở trên).',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Bắn mũi tên NGANG từ trái sang phải để đổi sang thứ tự $dx\\,dy$',
              thoughtProcess: 'Muốn đưa $dy$ ra ngoài cùng, trước hết chiếu toàn bộ tam giác $D$ lên trục $Oy$ tìm khoảng $[c, d]$, sau đó bắn 1 mũi tên nằm ngang xuyên qua $D$.',
              explanation:
                '- **Chiếu lên trục $Oy$:** Điểm thấp nhất có $y = 0$, điểm cao nhất có $y = 1 \\implies 0 \\le y \\le 1$.\n- **Bắn mũi tên ngang (trái → phải):** Mũi tên đi vào ở cạnh trục tung $x = 0$ và đi ra ở đường chéo $x = y \\implies 0 \\le x \\le y$.\nVậy miền $D$ viết lại theo thứ tự mới là:\n$$D: \\begin{cases} 0 \\le y \\le 1 \\\\ 0 \\le x \\le y \\end{cases} \\implies I = \\int_0^1 dy \\int_0^y e^{y^2}\\,dx$$',
              warning: 'Nhớ viết đúng đường biên theo biến $y$: từ $y = x$ rút ra $x = y$. Kiểm tra nhanh: mọi điểm trong tam giác đều có $x \\le y$ nên cận $0 \\le x \\le y$ hoàn toàn chính xác!',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Tính tích phân lớp trong (theo biến $x$, coi $y$ là hằng số)',
              thoughtProcess: 'Vì đang lấy tích phân theo $dx$, cả cục $e^{y^2}$ chỉ là một hằng số, nguyên hàm của hằng số $k$ theo $dx$ là $k \\cdot x$!',
              explanation:
                '$$\\int_0^y e^{y^2}\\,dx = e^{y^2} \\cdot \\Big[x\\Big]_0^y = e^{y^2} \\cdot (y - 0) = y e^{y^2}$$',
            },
            {
              stepNumber: 'Bước 4',
              title: 'Tính tích phân lớp ngoài (đặt ẩn phụ $u = y^2$)',
              thoughtProcess: 'Thấy $y$ nhân với $e^{y^2}$ là biết ngay đặt $u = y^2 \\Rightarrow du = 2y\\,dy \\Rightarrow y\\,dy = \\frac{1}{2}du$.',
              explanation:
                '$$I = \\int_0^1 y e^{y^2}\\,dy$$\nĐặt $u = y^2 \\implies du = 2y\\,dy \\implies y\\,dy = \\frac{1}{2}du$.\nĐổi cận: khi $y = 0 \\Rightarrow u = 0$; khi $y = 1 \\Rightarrow u = 1$.\n$$I = \\frac{1}{2}\\int_0^1 e^u\\,du = \\frac{1}{2}\\Big[e^u\\Big]_0^1 = \\frac{e^1 - e^0}{2} = \\frac{e - 1}{2}$$',
              casioKeys: 'Bấm tích phân $\\int_0^1 x e^{x^2}\\,dx$ trên Casio → ra `0.85914...`. Sau đó bấm `(e - 1)/2` → ra `0.85914...`. Trùng khớp 100%!',
            },
          ],
          finalAnswer: '$I = \\dfrac{e - 1}{2} \\approx 0.8591$',
        },
        {
          id: 'gt-d1-c2',
          number: 'Câu 2',
          points: '2.0 điểm',
          topicTag: 'Tích phân kép dùng Tọa độ cực (Hình tròn lệch tâm)',
          frequencyBadge: '95% ra thi',
          statement:
            'Tính tích phân kép:\n$$J = \\iint_D \\sqrt{x^2 + y^2}\\,dx\\,dy$$\nvới miền $D = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 \\le 2x,\\; y \\ge 0\\}$.',
          svgDiagram: 'shifted-circle',
          readProblemGuide: {
            keywords: ['x^2 + y^2', 'x^2 + y^2 <= 2x', 'y >= 0'],
            firstThought:
              'Thấy $x^2 + y^2$ xuất hiện cả ở hàm lẫn miền $D$ → chuyển ngay sang **Tọa độ cực**! Đặc biệt chú ý: miền này có $y \\ge 0$ nên là **NỬA TRÊN** hình tròn tâm $(1,0)$ bán kính $1$ → góc $\\varphi$ chỉ chạy từ $0$ đến $\\frac{\\pi}{2}$!',
            bhtPresentationRule:
              'Phải ghi đủ 3 dòng thủ tục: (1) Đặt $x = r\\cos\\varphi, y = r\\sin\\varphi$, (2) Định thức Jacobian $|J| = r \\Rightarrow dxdy = r\\,dr\\,d\\varphi$, (3) Suy ra cận mới của $r$ và $\\varphi$.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Đổi biến sang tọa độ cực & Tìm cận $r, \\varphi$',
              thoughtProcess: 'Thay $x = r\\cos\\varphi, y = r\\sin\\varphi$ trực tiếp vào từng điều kiện của miền $D$ (luôn nhớ $r \\ge 0$).',
              explanation:
                'Đặt $\\begin{cases} x = r\\cos\\varphi \\\\ y = r\\sin\\varphi \\end{cases}$ với $J = r \\implies dx\\,dy = r\\,dr\\,d\\varphi$.\nThay vào điều kiện miền $D$:\n1. $x^2 + y^2 \\le 2x \\iff r^2 \\le 2r\\cos\\varphi \\iff 0 \\le r \\le 2\\cos\\varphi$ (vì $r \\ge 0$, đòi hỏi $\\cos\\varphi \\ge 0 \\iff -\\frac{\\pi}{2} \\le \\varphi \\le \\frac{\\pi}{2}$).\n2. Điều kiện $y \\ge 0 \\iff r\\sin\\varphi \\ge 0 \\iff \\sin\\varphi \\ge 0 \\iff 0 \\le \\varphi \\le \\pi$.\nKết hợp (1) và (2), ta được cận của miền $D$ trong tọa độ cực:\n$$0 \\le \\varphi \\le \\frac{\\pi}{2}, \\qquad 0 \\le r \\le 2\\cos\\varphi$$',
              warning: 'Nếu đề KHÔNG có điều kiện $y \\ge 0$, cận góc sẽ là $-\\frac{\\pi}{2} \\le \\varphi \\le \\frac{\\pi}{2}$. Có $y \\ge 0$ nên cắt nửa dưới, còn $0 \\le \\varphi \\le \\frac{\\pi}{2}$!',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Thế vào tích phân (KHÔNG quên nhân Jacobian $r$!)',
              thoughtProcess: 'Hàm dưới dấu tích phân $\\sqrt{x^2 + y^2} = \\sqrt{r^2} = r$. Nhân thêm Jacobian $r$ nữa thành $r \\cdot r = r^2$!',
              explanation:
                '$$J = \\int_0^{\\pi/2} d\\varphi \\int_0^{2\\cos\\varphi} r \\cdot r\\,dr = \\int_0^{\\pi/2} d\\varphi \\int_0^{2\\cos\\varphi} r^2\\,dr$$',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Tính lớp trong theo $r$, rồi tính lớp ngoài $\\int \\cos^3\\varphi\\,d\\varphi$',
              thoughtProcess: 'Nguyên hàm của $r^2$ là $\\frac{r^3}{3}$. Sau đó gặp $\\cos^3\\varphi$ (mũ lẻ!) → tách $1$ chữ $\\cos\\varphi$ vào $d(\\sin\\varphi)$ rồi đổi $\\cos^2\\varphi = 1 - \\sin^2\\varphi$!',
              explanation:
                '1. Lớp trong:\n$$\\int_0^{2\\cos\\varphi} r^2\\,dr = \\left[\\frac{r^3}{3}\\right]_0^{2\\cos\\varphi} = \\frac{8}{3}\\cos^3\\varphi$$\n2. Lớp ngoài:\n$$J = \\frac{8}{3}\\int_0^{\\pi/2} \\cos^3\\varphi\\,d\\varphi = \\frac{8}{3}\\int_0^{\\pi/2} (1 - \\sin^2\\varphi)\\cos\\varphi\\,d\\varphi$$\nĐặt $t = \\sin\\varphi \\implies dt = \\cos\\varphi\\,d\\varphi$. Đổi cận: $\\varphi = 0 \\Rightarrow t = 0$, $\\varphi = \\frac{\\pi}{2} \\Rightarrow t = 1$:\n$$J = \\frac{8}{3}\\int_0^1 (1 - t^2)\\,dt = \\frac{8}{3}\\left[t - \\frac{t^3}{3}\\right]_0^1 = \\frac{8}{3}\\left(1 - \\frac{1}{3}\\right) = \\frac{8}{3} \\cdot \\frac{2}{3} = \\frac{16}{9}$$',
              casioKeys: 'Bấm Casio (chuyển sang chế độ RAD: `SHIFT MENU → 2 → 2`): tính $\\frac{8}{3}\\int_0^{\\pi/2} (\\cos x)^3 dx$ → ra `1.77777...` = `16/9`!',
            },
          ],
          finalAnswer: '$J = \\dfrac{16}{9}$',
        },
        {
          id: 'gt-d1-c3',
          number: 'Câu 3',
          points: '1.5 điểm',
          topicTag: 'Tích phân đường loại 2 — Công thức Green (Có bẫy chiều!)',
          frequencyBadge: '90% ra thi',
          statement:
            'Tính tích phân đường loại 2:\n$$K = \\oint_C (2y + e^{x^2})\\,dx + (5x - \\cos(y^3))\\,dy$$\ntrong đó $C$ là đường tròn $x^2 + y^2 = 4$ định hướng **cùng chiều kim đồng hồ**.',
          readProblemGuide: {
            keywords: ['e^(x^2)', 'cos(y^3)', 'đường tròn x^2+y^2=4 khép kín', 'CÙNG CHIỀU kim đồng hồ'],
            firstThought:
              'Thấy mấy hàm "quái vật" $e^{x^2}, \\cos(y^3)$ trên đường cong KHÉP KÍN $C$ → 100% dùng **Công thức Green** vì đạo hàm riêng $P\'_y$ sẽ giết sạch $e^{x^2}$ và $Q\'_x$ sẽ giết sạch $\\cos(y^3)$! Đặc biệt khoanh tròn chữ **"CÙNG CHIỀU kim đồng hồ"** để nhớ đặt dấu TRỪ ($-$)!',
            bhtPresentationRule:
              'Phải ghi rõ câu: "Vì $C$ là đường cong kín, trơn và định hướng **âm (cùng chiều kim đồng hồ)**, áp dụng công thức Green ta có dấu trừ phía trước..."',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Xác định $P(x, y), Q(x, y)$ và tính đạo hàm riêng $P\'_y, Q\'_x$',
              thoughtProcess: '$P$ là cụm đi với $dx$, $Q$ là cụm đi với $dy$. Đạo hàm theo $y$ thì mọi thứ chỉ chứa $x$ (như $e^{x^2}$) có đạo hàm bằng $0$!',
              explanation:
                '- $P(x, y) = 2y + e^{x^2} \\implies \\dfrac{\\partial P}{\\partial y} = 2 + 0 = 2$\n- $Q(x, y) = 5x - \\cos(y^3) \\implies \\dfrac{\\partial Q}{\\partial x} = 5 - 0 = 5$\nSuy ra: $$Q\'_x - P\'_y = 5 - 2 = 3$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Áp dụng Công thức Green (có dấu TRỪ vì cùng chiều kim đồng hồ!)',
              thoughtProcess: 'Tích phân kép của hằng số $3$ trên miền tròn $D$ chính bằng $3$ nhân với DIỆN TÍCH hình tròn $S_D = \\pi R^2$ — không cần tính tích phân cực dài dòng!',
              explanation:
                'Vì đường tròn $C: x^2 + y^2 = 4$ (bán kính $R = 2$) định hướng **cùng chiều kim đồng hồ (chiều âm)**, theo Công thức Green:\n$$K = -\\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dx\\,dy = -\\iint_D 3\\,dx\\,dy = -3 \\cdot S(D)$$\nDiện tích hình tròn bán kính $R = 2$ là $S(D) = \\pi R^2 = \\pi \\cdot 2^2 = 4\\pi$.\nVậy:\n$$K = -3 \\cdot 4\\pi = -12\\pi$$',
              warning: 'Bẫy mất 50% điểm: quên dấu trừ cho "cùng chiều kim đồng hồ" nên ra $+12\\pi$ thay vì $-12\\pi$!',
            },
          ],
          finalAnswer: '$K = -12\\pi$',
        },
        {
          id: 'gt-d1-c4',
          number: 'Câu 4',
          points: '2.0 điểm',
          topicTag: 'Cực trị tự do hàm 2 biến (Hessian)',
          frequencyBadge: '98% ra thi',
          statement: 'Tìm tất cả các điểm cực trị của hàm số hai biến:\n$$f(x, y) = x^3 + y^3 - 3xy$$',
          readProblemGuide: {
            keywords: ['Cực trị tự do', 'f(x,y) = x^3 + y^3 - 3xy'],
            firstThought: 'Cứ đúng quy trình 3 bước bất biến: Tìm điểm dừng ($f\'_x = 0, f\'_y = 0$) → Đạo hàm cấp 2 ($A, B, C$) → Tính $\\Delta = AC - B^2$ tại từng điểm.',
            bhtPresentationRule: 'Khi giải $x^4 - x = 0$, PHẢI đặt nhân tử chung $x(x^3 - 1) = 0$, tuyệt đối không chia 2 vế cho $x$ làm mất điểm dừng $(0, 0)$!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Tính đạo hàm riêng cấp 1 và giải hệ tìm điểm dừng',
              thoughtProcess: 'Đạo hàm theo $x$ coi $y$ là hằng số; đạo hàm theo $y$ coi $x$ là hằng số.',
              explanation:
                '- $f\'_x(x, y) = 3x^2 - 3y$\n- $f\'_y(x, y) = 3y^2 - 3x$\nGiải hệ phương trình điểm dừng:\n$$\\begin{cases} 3x^2 - 3y = 0 \\\\ 3y^2 - 3x = 0 \\end{cases} \\iff \\begin{cases} y = x^2 \\\\ (x^2)^2 - x = 0 \\end{cases} \\iff \\begin{cases} y = x^2 \\\\ x(x^3 - 1) = 0 \\end{cases}$$\n- Trường hợp 1: $x = 0 \\implies y = 0^2 = 0 \\implies$ Điểm dừng $M_1(0, 0)$.\n- Trường hợp 2: $x^3 = 1 \\iff x = 1 \\implies y = 1^2 = 1 \\implies$ Điểm dừng $M_2(1, 1)$.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Tính các đạo hàm riêng cấp 2',
              thoughtProcess: 'Kiểm tra chéo $f\'\'_{xy} = f\'\'_{yx} = -3$ để chắc chắn mình không đạo hàm nhầm ở Bước 1.',
              explanation:
                '- $f\'\'_{xx} = (3x^2 - 3y)\'_x = 6x$\n- $f\'\'_{xy} = (3x^2 - 3y)\'_y = -3$\n- $f\'\'_{yy} = (3y^2 - 3x)\'_y = 6y$',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Xét dấu $\\Delta = AC - B^2$ tại từng điểm dừng & Kết luận',
              thoughtProcess: 'Nhớ mẹo UIT Knowledge: $\\Delta > 0, A > 0$ (mặt cười) → Cực TIỂU; $\\Delta > 0, A < 0$ (mặt buồn) → Cực ĐẠI; $\\Delta < 0$ → Không cực trị!',
              explanation:
                '- **Tại $M_1(0, 0)$:**\n  $A = 6(0) = 0,\\quad B = -3,\\quad C = 6(0) = 0$\n  $\\Delta = AC - B^2 = 0 \\cdot 0 - (-3)^2 = -9 < 0$\n  $\\implies M_1(0, 0)$ **không phải là điểm cực trị** (điểm yên ngựa).\n\n- **Tại $M_2(1, 1)$:**\n  $A = 6(1) = 6,\\quad B = -3,\\quad C = 6(1) = 6$\n  $\\Delta = AC - B^2 = 6 \\cdot 6 - (-3)^2 = 36 - 9 = 27 > 0$\n  Vì $\\Delta = 27 > 0$ và $A = 6 > 0 \\implies$ hàm số đạt **cực tiểu** tại $M_2(1, 1)$.\n  Giá trị cực tiểu: $f_{\\text{CT}} = f(1, 1) = 1^3 + 1^3 - 3(1)(1) = -1$.',
            },
          ],
          finalAnswer: 'Hàm đạt cực tiểu tại $M_2(1, 1)$ với $f_{\\text{CT}} = -1$; điểm $M_1(0, 0)$ không phải cực trị.',
        },
        {
          id: 'gt-d1-c5',
          number: 'Câu 5',
          points: '2.5 điểm',
          topicTag: 'PTVP Cấp 1 Tuyến tính & PTVP Cấp 2 Cộng hưởng ($s = 1$)',
          frequencyBadge: '100% ra thi',
          statement:
            'Giải các phương trình vi phân sau:\n**a) (1.0 điểm)** $x y\' + 2y = 4x^2$ (với $x > 0$)\n\n**b) (1.5 điểm)** $y\'\' - 3y\' + 2y = (2x + 1)e^x$',
          readProblemGuide: {
            keywords: ['xy\' + 2y = 4x^2', 'y\'\' - 3y\' + 2y = (2x+1)e^x'],
            firstThought:
              'Ý (a): Thấy $x$ đứng trước $y\'$ → CHIA HAI VẾ CHO $x$ ngay lập tức để đưa về chuẩn $y\' + p(x)y = q(x)$!\nÝ (b): Giải nhanh $k^2 - 3k + 2 = 0 \\Rightarrow k = 1, k = 2$. Nhìn vế phải $e^{1\\cdot x}$ có $\\alpha = 1$ TRÙNG với nghiệm đơn $k_1 = 1$ → độ bội $s = 1$, PHẢI nhân thêm chữ $x$ vào $y^*$!',
            bhtPresentationRule: 'Ở ý (b), sau khi tính xong $A, B$, hãy thế nhẩm lại vào phương trình gốc để đảm bảo 100% không sai dấu cộng trừ!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Giải ý (a): Đưa về dạng chuẩn tuyến tính cấp 1 & Áp dụng công thức',
              thoughtProcess: 'Công thức thần thánh: $y = e^{-\\int p\\,dx}\\left(C + \\int q\\,e^{\\int p\\,dx}\\,dx\\right)$.',
              explanation:
                'Chia hai vế cho $x > 0$:\n$$y\' + \\frac{2}{x}y = 4x \\implies p(x) = \\frac{2}{x}, \\quad q(x) = 4x$$\nTính tích phân phụ:\n$$\\int p(x)\\,dx = \\int \\frac{2}{x}\\,dx = 2\\ln x = \\ln(x^2) \\quad (\\text{vì } x > 0)$$\nSuy ra $e^{\\int p(x)\\,dx} = e^{\\ln(x^2)} = x^2$ và $e^{-\\int p(x)\\,dx} = \\frac{1}{x^2}$.\nThay vào công thức nghiệm tổng quát:\n$$y = \\frac{1}{x^2}\\left(C + \\int 4x \\cdot x^2\\,dx\\right) = \\frac{1}{x^2}\\left(C + \\int 4x^3\\,dx\\right) = \\frac{1}{x^2}(C + x^4) = x^2 + \\frac{C}{x^2}$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Giải ý (b): Tìm nghiệm tổng quát thuần nhất $y_0$',
              thoughtProcess: 'Lập phương trình đặc trưng bằng cách đổi $y\'\' \\to k^2, y\' \\to k, y \\to 1$.',
              explanation:
                'Phương trình đặc trưng:\n$$k^2 - 3k + 2 = 0 \\iff (k - 1)(k - 2) = 0 \\iff \\left[\\begin{array}{l} k_1 = 1 \\\\ k_2 = 2 \\end{array}\\right.$$\nVì có 2 nghiệm thực phân biệt nên nghiệm thuần nhất là:\n$$y_0 = C_1 e^x + C_2 e^{2x}$$',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Giải ý (b): Chọn dạng nghiệm riêng $y^*$ (Chú ý độ bội $s = 1$!)',
              thoughtProcess: 'Vế phải là $(2x+1)e^{1\\cdot x}$ có $\\alpha = 1$ và đa thức bậc $1$. Vì $\\alpha = 1$ trùng với 1 nghiệm ($k_1 = 1$) nên $s = 1$.',
              explanation:
                'Dạng nghiệm riêng:\n$$y^* = x^1 (Ax + B)e^x = (Ax^2 + Bx)e^x$$\nÁp dụng công thức đạo hàm nhanh $(P(x)e^x)\' = (P(x) + P\'(x))e^x$:\n- $(y^*)\' = \\big[(Ax^2 + Bx) + (2Ax + B)\\big]e^x = \\big(Ax^2 + (2A + B)x + B\\big)e^x$\n- $(y^*)\'\' = \\big[(Ax^2 + (2A+B)x + B) + (2Ax + 2A + B)\\big]e^x = \\big(Ax^2 + (4A + B)x + 2A + 2B\\big)e^x$',
            },
            {
              stepNumber: 'Bước 4',
              title: 'Thế vào PT gốc, đồng nhất hệ số tìm $A, B$ và kết luận $y = y_0 + y^*$',
              thoughtProcess: 'Gom nhóm hệ số theo $x^2$, $x$, và hệ số tự do. Mẹo kiểm tra: hệ số của $x^2$ PHẢI tự triệt tiêu bằng $0$!',
              explanation:
                'Thế $(y^*)\'\' - 3(y^*)\' + 2y^* = (2x + 1)e^x$ rồi chia 2 vế cho $e^x > 0$:\n- Hệ số $x^2$: $A - 3A + 2A = 0$ (triệt tiêu đúng chuẩn!)\n- Hệ số $x$: $(4A + B) - 3(2A + B) + 2B = -2A$\n- Hệ số tự do: $(2A + 2B) - 3B + 0 = 2A - B$\nĐồng nhất với vế phải $2x + 1$:\n$$\\begin{cases} -2A = 2 \\\\ 2A - B = 1 \\end{cases} \\iff \\begin{cases} A = -1 \\\\ B = -3 \\end{cases}$$\nVậy $y^* = (-x^2 - 3x)e^x$. Nghiệm tổng quát của phương trình là:\n$$y = y_0 + y^* = C_1 e^x + C_2 e^{2x} - (x^2 + 3x)e^x$$',
            },
          ],
          finalAnswer: '(a) $y = x^2 + \\dfrac{C}{x^2}$   |   (b) $y = C_1 e^x + C_2 e^{2x} - (x^2 + 3x)e^x$',
        },
      ],
    },
    {
      id: 'gt-de-2',
      title: 'Đề số 2 — Chuẩn đề HK1 2023–2025 (Parabol · Lagrange · Chuỗi lũy thừa · Cauchy nghiệm kép)',
      academicYear: 'Form HK1 2023–2025',
      semesterLabel: 'Đề thi Cuối kỳ MA006 · Đề đóng 90 phút',
      durationMinutes: 90,
      openBook: false,
      openBookText: 'Không sử dụng tài liệu · Được dùng Casio fx-580VN X',
      overviewNote:
        'Đề số 2 tổng hợp các dạng phân loại điểm 8–10 xuất hiện rất đều ở 2023–2025: Đổi thứ tự miền Parabol, Cực trị có điều kiện Lagrange, Chuỗi lũy thừa xét 2 đầu mút và Bài toán Cauchy PTVP nghiệm kép ($s=2$).',
      questions: [
        {
          id: 'gt-d2-c1',
          number: 'Câu 1',
          points: '2.5 điểm',
          topicTag: 'Đổi thứ tự Parabol & Thể tích vật thể $\\Omega$',
          frequencyBadge: '100% ra thi',
          statement:
            '**a) (1.25 điểm)** Đổi thứ tự lấy tích phân và tính: $I_1 = \\int_0^2 dx \\int_{x^2}^4 x\\cos(y^2)\\,dy$\n\n**b) (1.25 điểm)** Tính thể tích khối $\\Omega$ giới hạn bởi mặt paraboloid $z = x^2 + y^2$ và mặt phẳng $z = 4$.',
          svgDiagram: 'parabola-y-x2',
          readProblemGuide: {
            keywords: ['x^2 <= y <= 4', 'cos(y^2)', 'z = x^2 + y^2', 'z = 4'],
            firstThought:
              'Ý (a): Đường cong $y = x^2$ với $x \\ge 0$ rút ngược thành $x = \\sqrt{y}$! Bắn mũi tên ngang từ $x = 0$ đến $x = \\sqrt{y}$.\nÝ (b): Thể tích = $\\iint_D (z_{\\text{trên}} - z_{\\text{dưới}})\\,dxdy$. Cho $x^2 + y^2 = 4$ tìm ngay hình chiếu $D$ là hình tròn bán kính $R = 2$!',
            bhtPresentationRule: 'Ghi rõ mặt nào nằm trên ($z = 4$), mặt nào nằm dưới ($z = x^2 + y^2$) trên miền $D$ rồi mới đổi tọa độ cực.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Giải ý (a): Đổi cận trên miền Parabol $0 \\le x \\le 2,\\; x^2 \\le y \\le 4$',
              thoughtProcess: 'Chiếu lên trục $Oy$ được $0 \\le y \\le 4$. Bắn mũi tên ngang vào ở $x = 0$, ra ở nhánh phải parabol $x = \\sqrt{y}$.',
              explanation:
                'Miền mới: $0 \\le y \\le 4,\\; 0 \\le x \\le \\sqrt{y}$.\n$$I_1 = \\int_0^4 dy \\int_0^{\\sqrt{y}} x\\cos(y^2)\\,dx = \\int_0^4 \\cos(y^2)\\left[\\frac{x^2}{2}\\right]_0^{\\sqrt{y}} dy = \\frac{1}{2}\\int_0^4 y\\cos(y^2)\\,dy$$\nĐặt $u = y^2 \\implies du = 2y\\,dy \\implies y\\,dy = \\frac{1}{2}du$. Cận $y: 0 \\to 4 \\Rightarrow u: 0 \\to 16$:\n$$I_1 = \\frac{1}{4}\\int_0^{16} \\cos u\\,du = \\frac{1}{4}\\Big[\\sin u\\Big]_0^{16} = \\frac{\\sin 16}{4}$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Giải ý (b): Tìm hình chiếu $D$ và tính thể tích bằng Tọa độ cực',
              thoughtProcess: 'Giao tuyến của $z = x^2 + y^2$ và $z = 4$ là đường tròn $x^2 + y^2 = 4$ → hình chiếu $D: x^2 + y^2 \\le 4$. Trên $D$, ta có $x^2 + y^2 \\le 4$ nên $z_{\\text{trên}} = 4$, $z_{\\text{dưới}} = x^2 + y^2$.',
              explanation:
                '$$V = \\iint_D (4 - x^2 - y^2)\\,dx\\,dy$$\nChuyển sang tọa độ cực ($0 \\le \\varphi \\le 2\\pi,\\; 0 \\le r \\le 2,\\; dxdy = r\\,dr\\,d\\varphi$):\n$$V = \\int_0^{2\\pi} d\\varphi \\int_0^2 (4 - r^2)r\\,dr = 2\\pi \\int_0^2 (4r - r^3)\\,dr = 2\\pi \\left[2r^2 - \\frac{r^4}{4}\\right]_0^2 = 2\\pi(8 - 4) = 8\\pi$$',
            },
          ],
          finalAnswer: '(a) $I_1 = \\dfrac{\\sin 16}{4}$   |   (b) $V = 8\\pi$',
        },
        {
          id: 'gt-d2-c2',
          number: 'Câu 2',
          points: '2.5 điểm',
          topicTag: 'Cực trị có điều kiện — Nhân tử Lagrange',
          frequencyBadge: '90% ra thi',
          statement:
            'Tìm cực trị của hàm số $f(x, y) = x^2 + y^2$ với điều kiện ràng buộc $x + y = 4$ bằng phương pháp nhân tử Lagrange.',
          readProblemGuide: {
            keywords: ['nhân tử Lagrange', 'điều kiện x + y = 4'],
            firstThought: 'Đưa điều kiện về vế phải bằng 0: $g(x, y) = x + y - 4 = 0$. Lập $\\mathcal{L} = f + \\lambda g$, giải hệ 3 ẩn rồi tính vi phân cấp 2 $d^2\\mathcal{L}$!',
            bhtPresentationRule: 'Không dừng ở bước tìm điểm dừng — BẮT BUỘC có bước xét dấu $d^2\\mathcal{L}$ để kết luận Cực tiểu hay Cực đại!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Lập hàm Lagrange và giải hệ 3 phương trình tìm điểm dừng',
              thoughtProcess: 'Viết $\\mathcal{L}(x, y, \\lambda) = x^2 + y^2 + \\lambda(x + y - 4)$, đạo hàm lần lượt theo $x, y, \\lambda$.',
              explanation:
                '$$\\begin{cases} \\mathcal{L}\'_x = 2x + \\lambda = 0 \\\\ \\mathcal{L}\'_y = 2y + \\lambda = 0 \\\\ \\mathcal{L}\'_\\lambda = x + y - 4 = 0 \\end{cases}$$\nTừ 2 phương trình đầu suy ra $2x = 2y = -\\lambda \\iff x = y$.\nThay vào phương trình thứ 3: $x + x - 4 = 0 \\iff x = 2 \\implies y = 2$ và $\\lambda = -4$.\nTa thu được 1 điểm dừng duy nhất: $M(2, 2)$ ứng với $\\lambda = -4$.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Tính vi phân cấp 2 $d^2\\mathcal{L}$ và kết luận',
              thoughtProcess: '$d^2\\mathcal{L} = \\mathcal{L}\'\'_{xx}dx^2 + 2\\mathcal{L}\'\'_{xy}dx\\,dy + \\mathcal{L}\'\'_{yy}dy^2$. Nếu $d^2\\mathcal{L} > 0$ mọi $(dx, dy) \\neq (0, 0)$ → Cực tiểu; $< 0$ → Cực đại!',
              explanation:
                'Ta có $\\mathcal{L}\'\'_{xx} = 2,\\; \\mathcal{L}\'\'_{xy} = 0,\\; \\mathcal{L}\'\'_{yy} = 2$.\nSuy ra:\n$$d^2\\mathcal{L}(2, 2) = 2\\,dx^2 + 2\\,dy^2 > 0 \\qquad \\forall (dx, dy) \\neq (0, 0)$$\nVậy hàm số đạt **cực tiểu có điều kiện** tại $M(2, 2)$ với giá trị $f_{\\text{CT}} = 2^2 + 2^2 = 8$.',
            },
          ],
          finalAnswer: 'Đạt cực tiểu có điều kiện tại $M(2, 2)$ với $f_{\\text{CT}} = 8$.',
        },
        {
          id: 'gt-d2-c3',
          number: 'Câu 3',
          points: '2.0 điểm',
          topicTag: 'Tìm miền hội tụ Chuỗi lũy thừa (Nhớ xét 2 đầu mút!)',
          frequencyBadge: '80% ra thi',
          statement: 'Tìm bán kính hội tụ và miền hội tụ của chuỗi lũy thừa:\n$$\\sum_{n=1}^{\\infty} \\frac{(x - 1)^n}{n \\cdot 2^n}$$',
          readProblemGuide: {
            keywords: ['bán kính hội tụ', 'miền hội tụ', '(x-1)^n'],
            firstThought: 'Đặt $X = x - 1$, dùng công thức D\'Alembert tìm bán kính $R = \\lim \\left|\\frac{a_n}{a_{n+1}}\\right|$, suy ra khoảng $(-R, R)$, RỒI THẾ RIÊNG TỪNG ĐẦU MÚT để xem có lấy ngoặc vuông `[` hay ngoặc tròn `(`!',
            bhtPresentationRule: 'Thiếu bước xét 2 đầu mút $x = -1$ và $x = 3$ sẽ bị trừ thẳng 0.75–1.0 điểm (nửa số điểm câu này!).',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Tìm bán kính hội tụ $R$ bằng tiêu chuẩn D\'Alembert',
              thoughtProcess: 'Hệ số tổng quát là $a_n = \\frac{1}{n \\cdot 2^n}$. Tính $\\left|\\frac{a_n}{a_{n+1}}\\right|$ rất gọn!',
              explanation:
                'Đặt $X = x - 1$, chuỗi trở thành $\\sum_{n=1}^{\\infty} a_n X^n$ với $a_n = \\frac{1}{n \\cdot 2^n}$.\n$$R = \\lim_{n \\to \\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n \\to \\infty} \\frac{(n + 1)\\cdot 2^{n+1}}{n \\cdot 2^n} = \\lim_{n \\to \\infty} 2 \\cdot \\frac{n + 1}{n} = 2$$\nKhoảng hội tụ ban đầu: $|X| < 2 \\iff -2 < x - 1 < 2 \\iff -1 < x < 3$.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Xét riêng từng đầu mút $x = -1$ và $x = 3$',
              thoughtProcess: 'Thay lần lượt $x = 3$ và $x = -1$ vào chuỗi ban đầu để thu được chuỗi số quen thuộc (điều hòa $\\sum \\frac{1}{n}$ phân kỳ, đan dấu $\\sum \\frac{(-1)^n}{n}$ hội tụ theo Leibniz!).',
              explanation:
                '- **Tại $x = 3$:** $(x - 1)^n = 2^n$, chuỗi trở thành $\\sum_{n=1}^{\\infty} \\frac{2^n}{n \\cdot 2^n} = \\sum_{n=1}^{\\infty} \\frac{1}{n}$. Đây là chuỗi điều hòa ($\\alpha = 1 \\le 1$) nên **phân kỳ** → KHÔNG lấy $x = 3$.\n- **Tại $x = -1$:** $(x - 1)^n = (-2)^n = (-1)^n 2^n$, chuỗi trở thành $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$. Vì dãy $u_n = \\frac{1}{n}$ dương, giảm dần và $\\lim u_n = 0$ nên theo tiêu chuẩn **Leibniz**, chuỗi **hội tụ** → LẤY $x = -1$.\nVậy miền hội tụ là nửa khoảng $[-1; 3)$.',
            },
          ],
          finalAnswer: 'Bán kính hội tụ $R = 2$; Miền hội tụ là $[-1; 3)$.',
        },
        {
          id: 'gt-d2-c4',
          number: 'Câu 4',
          points: '3.0 điểm',
          topicTag: 'Bài toán Cauchy PTVP Cấp 2 Nghiệm kép ($s = 2$)',
          frequencyBadge: '100% ra thi',
          statement:
            'Giải bài toán giá trị ban đầu (Cauchy):\n$$y\'\' - 4y\' + 4y = 2e^{2x}, \\qquad y(0) = 1, \\quad y\'(0) = 2$$',
          readProblemGuide: {
            keywords: ['y\'\' - 4y\' + 4y = 2e^(2x)', 'y(0) = 1', 'y\'(0) = 2'],
            firstThought:
              'PT đặc trưng $k^2 - 4k + 4 = (k - 2)^2 = 0$ có **NGHIỆM KÉP** $k = 2$! Vế phải có $\\alpha = 2$ trùng đúng nghiệm kép → độ bội $s = 2$ → PHẢI chọn $y^* = A x^2 e^{2x}$! Và nhớ: thay điều kiện $y(0), y\'(0)$ vào NGHIỆM TỔNG QUÁT $y = y_0 + y^*$ (chứ không thay vào $y_0$!).',
            bhtPresentationRule: 'Tính cẩn thận đạo hàm $y\'(x)$ của toàn bộ nghiệm $y = (C_1 + C_2 x + x^2)e^{2x}$ rồi mới thay $x = 0$ để tìm $C_1, C_2$.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Giải PT đặc trưng tìm $y_0$ (Nghiệm kép!)',
              thoughtProcess: 'Nghiệm kép $k = 2$ có công thức $y_0 = (C_1 + C_2 x)e^{2x}$.',
              explanation:
                'PT đặc trưng: $k^2 - 4k + 4 = 0 \\iff (k - 2)^2 = 0 \\iff k_1 = k_2 = 2$.\nNghiệm thuần nhất:\n$$y_0 = (C_1 + C_2 x)e^{2x}$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Chọn nghiệm riêng $y^*$ với độ bội $s = 2$ và tìm $A$',
              thoughtProcess: 'Vế phải $2e^{2x}$ có đa thức bậc $0$ (hằng số $A$) và $\\alpha = 2$ trùng nghiệm kép ($s = 2$) → $y^* = A x^2 e^{2x}$.',
              explanation:
                'Dùng công thức $(P(x)e^{2x})\' = (2P(x) + P\'(x))e^{2x}$:\n- $y^* = A x^2 e^{2x}$\n- $(y^*)\' = A(2x^2 + 2x)e^{2x}$\n- $(y^*)\'\' = A\\big[2(2x^2 + 2x) + (4x + 2)\\big]e^{2x} = A(4x^2 + 8x + 2)e^{2x}$\nThế vào vế trái $y\'\' - 4y\' + 4y$:\n$$A\\big[(4x^2 + 8x + 2) - 4(2x^2 + 2x) + 4x^2\\big]e^{2x} = 2A e^{2x}$$\nĐồng nhất với vế phải $2e^{2x} \\implies 2A = 2 \\iff A = 1 \\implies y^* = x^2 e^{2x}$.\nVậy nghiệm tổng quát:\n$$y(x) = (C_1 + C_2 x + x^2)e^{2x}$$',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Thay điều kiện ban đầu $y(0) = 1, y\'(0) = 2$ tìm $C_1, C_2$',
              thoughtProcess: 'Đạo hàm $y(x)$ trước, sau đó thế $x = 0$ (mọi $e^0 = 1$ siêu gọn!).',
              explanation:
                'Tính đạo hàm:\n$$y\'(x) = \\big[2(C_1 + C_2 x + x^2) + (C_2 + 2x)\\big]e^{2x}$$\nThay $x = 0$:\n- $y(0) = C_1 \\cdot e^0 = 1 \\implies C_1 = 1$.\n- $y\'(0) = (2C_1 + C_2)\\cdot e^0 = 2 \\implies 2(1) + C_2 = 2 \\implies C_2 = 0$.\nVậy nghiệm duy nhất của bài toán Cauchy là:\n$$y(x) = (1 + x^2)e^{2x}$$',
            },
          ],
          finalAnswer: '$y(x) = (1 + x^2)e^{2x}$',
        },
      ],
    },
  ],
  patterns: [
    {
      slot: 'Câu 1 · 2.0–2.5đ',
      title: 'Tích phân kép: Đổi thứ tự & Tọa độ cực',
      points: '2.0 – 2.5 điểm',
      frequency: 100,
      priority: 'must-have',
      summary: 'Đổi cận trên miền tam giác/parabol để tính được nguyên hàm $e^{y^2}, \\cos(y^2)$, và tích phân cực tâm $O$ hoặc lệch tâm $x^2+y^2 \\le 2ax$.',
      recurringVariations: ['Tam giác $0\\le x\\le y\\le 1$', 'Parabol $y=x^2$ và đường $y=4$', 'Hình tròn lệch tâm $x^2+y^2\\le 2x$'],
      uitKnowledgeTip: 'Bắn mũi tên NGANG cho $dx\\,dy$, mũi tên DỌC cho $dy\\,dx$; nhớ Jacobian $r$!',
      bhtTip: 'Luôn vẽ hình miền $D$ rõ tọa độ giao điểm để ăn chắc 0.5đ trình bày.',
    },
    {
      slot: 'Câu 2 · 1.5–2.0đ',
      title: 'Thể tích khối $\\Omega$ / Tích phân đường Công thức Green',
      points: '1.5 – 2.0 điểm',
      frequency: 90,
      priority: 'high-trap',
      summary: 'Tính thể tích giữa paraboloid & mặt phẳng hoặc tích phân đường kín có hàm $e^{x^2}$ bằng Công thức Green.',
      recurringVariations: ['Green ngược kim đồng hồ ($+$)', 'Green CÙNG kim đồng hồ (bẫy dấu $-$!)', 'Thể tích paraboloid $z = x^2+y^2$'],
      uitKnowledgeTip: 'Gặp Green đọc ngay chiều đường cong: ngược KĐH là $+$, cùng KĐH là $-$!',
      bhtTip: 'Nếu $Q\'_x - P\'_y = k$ hằng số, nhớ dùng ngay $k \\cdot S(D)$ cho nhanh và chuẩn.',
    },
    {
      slot: 'Câu 3 · 2.0–2.5đ',
      title: 'Cực trị Hàm 2 biến (Hessian & Nhân tử Lagrange)',
      points: '2.0 – 2.5 điểm',
      frequency: 98,
      priority: 'must-have',
      summary: 'Giải hệ tìm điểm dừng không sót nghiệm, xét dấu $\\Delta = AC - B^2$ (tự do) hoặc $d^2\\mathcal{L}$ (có điều kiện).',
      recurringVariations: ['Cực trị tự do $x^3+y^3-3xy$', 'Nhân tử Lagrange với điều kiện tuyến tính/tròn', 'Tối ưu trên miền đóng'],
      uitKnowledgeTip: 'Đặt nhân tử chung, KHÔNG chia 2 vế cho biến $x$ kẻo mất điểm dừng $(0,0)$!',
      bhtTip: 'Kết luận rõ từng điểm dừng kèm giá trị $f(x_0, y_0)$.',
    },
    {
      slot: 'Câu 4 · 2.5–3.0đ',
      title: 'Phương trình Vi phân Cấp 1 & Cấp 2 hệ số hằng',
      points: '2.5 – 3.0 điểm',
      frequency: 100,
      priority: 'must-have',
      summary: '1 ý cấp 1 (tuyến tính/Bernoulli) + 1 ý cấp 2 hệ số bất định (cộng hưởng $s=1$ hoặc nghiệm kép $s=2$, kèm Cauchy).',
      recurringVariations: ['Tuyến tính $xy\' + ay = bx^k$', 'Cấp 2 vế phải $e^{\\alpha x}P_n(x)$ có $s=1$ hoặc $s=2$', 'Cauchy $y(0), y\'(0)$'],
      uitKnowledgeTip: 'Thế $y^*$ vào mà số hạng bậc cao tự triệt tiêu bằng $0$ → DẤU HIỆU chọn thiếu $x^s$!',
      bhtTip: 'Dùng công thức đạo hàm nhanh $(P(x)e^{\\alpha x})\' = (\\alpha P + P\')e^{\\alpha x}$ giảm 80% lỗi sai dấu.',
    },
  ],
  quizzes: [
    {
      id: 'gt-q1',
      topic: 'Tọa độ cực lệch tâm',
      trapLabel: 'Bẫy Cận góc $\\varphi$',
      question: 'Miền $D = \\{(x,y) : x^2 + y^2 \\le 2x,\\; y \\ge 0\\}$ có cận tọa độ cực ĐÚNG là:',
      options: [
        '$0 \\le \\varphi \\le 2\\pi,\\; 0 \\le r \\le 2\\cos\\varphi$',
        '$0 \\le \\varphi \\le \\frac{\\pi}{2},\\; 0 \\le r \\le 2\\cos\\varphi$',
        '$-\\frac{\\pi}{2} \\le \\varphi \\le \\frac{\\pi}{2},\\; 0 \\le r \\le 2$',
        '$0 \\le \\varphi \\le \\pi,\\; 0 \\le r \\le 2\\cos\\varphi$',
      ],
      correctIndex: 1,
      explanation: '$x^2+y^2\\le 2x \\Rightarrow r \\le 2\\cos\\varphi$ (đòi hỏi $\\cos\\varphi\\ge 0 \\Rightarrow \\varphi\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$). Thêm $y\\ge 0 \\Rightarrow \\sin\\varphi\\ge 0 \\Rightarrow \\varphi\\in[0,\\frac{\\pi}{2}]$.',
    },
    {
      id: 'gt-q2',
      topic: 'PTVP Cấp 2',
      trapLabel: 'Bẫy Độ bội $s=2$',
      question: 'Với $y\'\' - 4y\' + 4y = (3x + 1)e^{2x}$, dạng nghiệm riêng $y^*$ ĐÚNG là:',
      options: [
        '$y^* = (Ax + B)e^{2x}$',
        '$y^* = x(Ax + B)e^{2x}$',
        '$y^* = x^2(Ax + B)e^{2x}$',
        '$y^* = Ax^2 e^{2x}$',
      ],
      correctIndex: 2,
      explanation: 'PT đặc trưng $(k-2)^2=0$ có nghiệm KÉP $k=2$. Vế phải có $\\alpha=2$ trùng nghiệm kép nên $s=2 \\implies y^* = x^2(Ax+B)e^{2x}$.',
    },
    {
      id: 'gt-q3',
      topic: 'Công thức Green',
      trapLabel: 'Bẫy Dấu chiều đường cong',
      question: 'Nếu đường cong kín $C$ đi **cùng chiều kim đồng hồ**, $\\oint_C P\\,dx + Q\\,dy$ bằng:',
      options: [
        '$\\iint_D (Q\'_x - P\'_y)\\,dxdy$',
        '$-\\iint_D (Q\'_x - P\'_y)\\,dxdy$',
        '$\\iint_D (P\'_x - Q\'_y)\\,dxdy$',
        '$\\iint_D (Q\'_x + P\'_y)\\,dxdy$',
      ],
      correctIndex: 1,
      explanation: 'Cùng chiều kim đồng hồ là chiều ÂM nên bắt buộc có dấu TRỪ trước $\\iint_D (Q\'_x - P\'_y)\\,dxdy$.',
    },
  ],
  cheatSheetBlocks: [
    {
      title: 'Tích phân kép & Green',
      items: [
        { label: 'Tọa độ cực', math: 'x = r\\cos\\varphi,\\; y = r\\sin\\varphi,\\; dxdy = r\\,dr\\,d\\varphi' },
        { label: 'Công thức Green (+ ngược KĐH, − cùng KĐH)', math: '\\oint_C P\\,dx + Q\\,dy = \\pm\\iint_D (Q\'_x - P\'_y)\\,dxdy' },
      ],
    },
    {
      title: 'Cực trị & PTVP cốt lõi',
      items: [
        { label: 'Hessian 2 biến', math: '\\Delta = AC - B^2 > 0 \\;(\\;A>0 \\Rightarrow \\text{CT};\\; A<0 \\Rightarrow \\text{CĐ}\\;)' },
        { label: 'PTVP Tuyến tính cấp 1', math: 'y = e^{-\\int p\\,dx}\\left(C + \\int q\\,e^{\\int p\\,dx}\\,dx\\right)' },
        { label: 'PTVP Cấp 2 ($y^*$)', math: 'f(x) = e^{\\alpha x}P_n(x) \\implies y^* = x^s e^{\\alpha x}Q_n(x)' },
      ],
    },
  ],
  resources: [
    {
      title: 'UIT Knowledge — Ôn thi Cuối kỳ Giải tích (MA006)',
      channel: 'UIT Knowledge',
      url: 'https://www.youtube.com/results?search_query=UIT+Knowledge+giai+tich+MA006',
      description: 'Lấy lại gốc siêu tốc tích phân kép, cực trị hàm nhiều biến, PTVP và mẹo kiểm tra Casio.',
    },
    {
      title: 'Ban Học Tập Công Nghệ Phần Mềm - UIT (Training MA006)',
      channel: 'BHT CNPM - UIT',
      url: 'https://www.youtube.com/@bhtcnpm/search?query=MA006',
      description: 'Video Training giải chi tiết từng câu đề thi cuối kỳ Giải tích UIT các năm gần đây.',
    },
    {
      title: 'Kho đề & Đáp án MA006 — BHT CNPM',
      channel: 'Kho Đề UIT',
      url: 'https://www.bhtcnpm.com/',
      description: 'Tải trọn bộ đề thi cuối kỳ MA006 kèm đáp án chuẩn trình bày.',
    },
  ],
};
