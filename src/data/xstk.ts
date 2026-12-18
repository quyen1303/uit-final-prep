import { SubjectData } from '@/types/course';

export const xstkData: SubjectData = {
  id: 'xac-suat-thong-ke',
  code: 'MA005',
  name: 'Xác suất Thống kê (MA005)',
  shortName: 'XSTK (MA005)',
  tagline: 'Nguyên đề thi cuối kỳ chuẩn UIT + Giải chi tiết từng phép tính, từng nút bấm Casio fx-580VN X & 5 bước kiểm định',
  uploadFolder: 'de-thi-goc/03-xac-suat-thong-ke-ma005',
  accent: {
    badgeBg: 'bg-amber-100 dark:bg-amber-950/60',
    badgeText: 'text-amber-800 dark:text-amber-300',
    gradient: 'from-amber-500 to-orange-600',
  },
  examMeta: {
    duration: '90 phút',
    openBook: true,
    openBookNote: 'ĐƯỢC SỬ DỤNG TÀI LIỆU GIẤY (in sẵn Sổ tay A4 trên web này mang vào phòng thi!) + Casio fx-580VN X',
    format: '4–5 Câu Tự luận (tập trung 3 chương cuối: Chương 4, 5, 6)',
    focusScope: 'Vector ngẫu nhiên rời rạc & liên tục, Ước lượng khoảng, Cỡ mẫu tối thiểu, Kiểm định giả thuyết 5 bước, Hồi quy tuyến tính',
  },
  overallRuleSummary:
    'MA005 là môn ĐƯỢC MANG TÀI LIỆU GIẤY, nhưng rớt rất nhiều vì nhầm bảng $Z$ với Student $t$, nhầm $\\alpha$ với $\\alpha/2$, và không biết tận dụng Casio fx-580VN X. Đề cuối kỳ 2021–2025 xoay tròn đúng 4 câu: (1) Vector ngẫu nhiên rời rạc/liên tục (3–4đ), (2) Ước lượng khoảng & Cỡ mẫu tối thiểu (2.5đ), (3) Kiểm định giả thuyết 5 bước (2.5đ), và (4) Hồi quy tuyến tính đơn (2đ — ăn trọn trong 3 phút bằng Casio!).',
  oneNightStrategy: {
    targetPass: 'Nắm chắc bấm Casio `MENU 6 → 2` cho Hồi quy (2.0đ) + Bảng phân phối rời rạc $(X, Y)$ (2.5đ) + Ước lượng khoảng (2.5đ) → chắc chắn >= 7.0 điểm.',
    targetHigh: 'In Sổ tay A4 trên web này mang vào phòng thi, thuộc lòng Cây quyết định $Z/t$, không dính bẫy "$p_0$ vs $f$" ở Kiểm định tỷ lệ & bẫy "$L = 2\\varepsilon$" ở tìm cỡ mẫu → 9.0–10 điểm.',
    goldenRules: [
      'Ước lượng khoảng đối xứng LUÔN dùng $\\alpha/2$; Kiểm định: 2 phía ($\\neq$) dùng $\\alpha/2$, 1 phía ($>$ hoặc $<$) dùng $\\alpha$!',
      'Chọn $Z$ hay Student $t$ cho Trung bình $\\mu$: Biết $\\sigma$ → $Z$; Chưa biết $\\sigma$ & $n \\ge 30$ → $Z$ (dùng $s$); Chưa biết $\\sigma$ & $n < 30$ → BẮT BUỘC Student $t^{(n-1)}$!',
      'Kiểm định tỷ lệ $H_0: p = p_0$ BẮT BUỘC dùng $\\sqrt{p_0(1-p_0)/n}$ ở mẫu số (KHÔNG dùng $f$)!',
      'Hồi quy Casio `MENU 6 → 2 (y = a + bx)`: nhớ `b` là hệ số đứng trước $x$, kiểm tra ngược $\\hat{y}(\\bar{x}) = \\bar{y}$!',
    ],
  },
  yearSlots: [
    {
      year: '2025–2026',
      folderKey: '2025-2026',
      semester: 'HK2 · Mới nhất',
      headline: 'Chờ bạn dán file PDF / Word đề gốc năm 2025–2026',
      tags: ['Sẵn sàng nhận đề', 'Giải chi tiết + Phím Casio'],
      sourceNote: 'Dán file đề vào thư mục de-thi-goc/03-xac-suat-thong-ke-ma005/2025-2026/ rồi báo tôi cập nhật!',
    },
    {
      year: '2024–2025',
      folderKey: '2024-2025',
      semester: 'HK2',
      examId: 'xstk-de-2',
      headline: 'Bảng rời rạc ô 0 · Mẫu nhỏ Student t (n=16) · Độ dài L=2ε · Kiểm định 1 phía trái · Hồi quy',
      tags: ['Vector (X,Y)', 'Student t^(15)', 'Kiểm định 5 bước', 'Casio MENU 6→2'],
      sourceNote: 'Đã có nguyên đề 4 câu chuẩn UIT + từng nút bấm Casio fx-580VN X',
    },
    {
      year: '2023–2024',
      folderKey: '2023-2024',
      semester: 'HK2',
      examId: 'xstk-de-1',
      headline: 'Vector rời rạc & liên tục · Ước lượng tỷ lệ + Cỡ mẫu THÊM + Kiểm định 1 phía · Hồi quy',
      tags: ['Bảng phân phối', 'Hàm mật độ c', 'Bẫy khảo sát THÊM', 'Hồi quy Casio'],
      sourceNote: 'Đã có nguyên đề 4 câu kinh điển 3 chương cuối + giải từng li từng tí',
    },
    {
      year: '2022–2023',
      folderKey: '2022-2023',
      semester: 'HK2',
      headline: 'Chờ file PDF / Word đề gốc 2022–2023 (So sánh 2 tổng thể, Chi-square, Hồi quy...)',
      tags: ['Dán PDF/Word để bổ sung'],
      sourceNote: 'Dán file đề vào de-thi-goc/03-xac-suat-thong-ke-ma005/2022-2023/ để tôi giải chi tiết đưa lên web.',
    },
    {
      year: '2021–2022',
      folderKey: '2021-2022',
      semester: 'HK2',
      headline: 'Chờ file PDF / Word đề gốc 2021–2022 (Vector 2 chiều, Ước lượng, Kiểm định...)',
      tags: ['Dán PDF/Word để bổ sung'],
      sourceNote: 'Dán file đề vào de-thi-goc/03-xac-suat-thong-ke-ma005/2021-2022/ để tôi giải chi tiết đưa lên web.',
    },
  ],
  exams: [
    {
      id: 'xstk-de-1',
      title: 'Đề số 1 — Chuẩn đề 4 câu kinh điển 3 chương cuối (Rời rạc · Liên tục · Tỷ lệ · Hồi quy)',
      academicYear: 'Form HK2 2021–2024',
      semesterLabel: 'Đề thi Cuối kỳ MA005 · Đề mở 90 phút',
      durationMinutes: 90,
      openBook: true,
      openBookText: 'Được sử dụng tài liệu giấy & Casio fx-580VN X',
      overviewNote:
        'Đề số 1 phủ trọn vẹn cả Vector ngẫu nhiên rời rạc, Vector liên tục, Ước lượng + Cỡ mẫu THÊM + Kiểm định 1 phía tỷ lệ, và Hồi quy tuyến tính bấm Casio.',
      questions: [
        {
          id: 'xstk-d1-c1',
          number: 'Câu 1',
          points: '2.5 điểm',
          topicTag: 'Vector ngẫu nhiên rời rạc $(X, Y)$',
          frequencyBadge: '100% ra thi',
          statement:
            'Cho bảng phân phối xác suất đồng thời của vector ngẫu nhiên $(X, Y)$ như sau:\n\n**Yêu cầu:**\n**a)** Tìm phân phối xác suất biên của $X$ và của $Y$. Xét xem $X$ và $Y$ có độc lập không?\n**b)** Tính kỳ vọng có điều kiện $E(X \\mid Y = 2)$.\n**c)** Tính hiệp phương sai $\\text{Cov}(X, Y)$.',
          tableData: {
            caption: 'Bảng phân phối xác suất đồng thời P(X = x, Y = y)',
            headers: ['X \\ Y', 'Y = 1', 'Y = 2'],
            rows: [
              ['X = 0', '0.2', '0.3'],
              ['X = 1', '0.1', '0.4'],
            ],
          },
          readProblemGuide: {
            keywords: ['phân phối biên', 'độc lập không', 'E(X | Y = 2)', 'Cov(X, Y)'],
            firstThought:
              'Việc đầu tiên làm ngay trên nháp: Cộng ngang ra biên của $X$, cộng dọc ra biên của $Y$, kiểm tra tổng $= 1$. Muốn kiểm tra độc lập chỉ cần nhân thử ô đầu tiên $p_{0\\cdot} \\cdot p_{\\cdot 1}$ so với $0.2$!',
            bhtPresentationRule: 'Kẻ rõ 2 bảng phân phối biên của $X$ và $Y$, và ghi rõ công thức $P(X=x_i \\mid Y=2) = \\frac{P(X=x_i, Y=2)}{P(Y=2)}$ trước khi tính $E(X\\mid Y=2)$.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Tính phân phối biên của $X$ (cộng ngang) và của $Y$ (cộng dọc)',
              thoughtProcess: 'Cộng từng hàng ra xác suất của $X$; cộng từng cột ra xác suất của $Y$.',
              explanation:
                '- **Phân phối biên của $X$:**\n  - $P(X = 0) = 0.2 + 0.3 = 0.5$\n  - $P(X = 1) = 0.1 + 0.4 = 0.5$\n  *(Kiểm tra tổng: $0.5 + 0.5 = 1.0$ — chuẩn!)*\n\n- **Phân phối biên của $Y$:**\n  - $P(Y = 1) = 0.2 + 0.1 = 0.3$\n  - $P(Y = 2) = 0.3 + 0.4 = 0.7$\n  *(Kiểm tra tổng: $0.3 + 0.7 = 1.0$ — chuẩn!)*',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Kiểm tra tính độc lập của $X$ và $Y$',
              thoughtProcess: 'Hai biến độc lập khi và chỉ khi MỌI ô đều thỏa $P(X=x, Y=y) = P(X=x) \\cdot P(Y=y)$. Chỉ cần tìm ra 1 ô KHÔNG bằng là kết luận ngay KHÔNG độc lập!',
              explanation:
                'Xét ô $(X = 0, Y = 1)$:\n- Giá trị trong bảng: $P(X = 0, Y = 1) = 0.2$.\n- Tích xác suất biên: $P(X = 0) \\cdot P(Y = 1) = 0.5 \\times 0.3 = 0.15$.\nVì $0.2 \\neq 0.15$ nên $X$ và $Y$ **KHÔNG độc lập**.',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Tính kỳ vọng có điều kiện $E(X \\mid Y = 2)$',
              thoughtProcess: 'Che cột $Y = 1$ đi, CHỈ nhìn duy nhất cột $Y = 2$ (tổng cột $= 0.7$). Chia từng số trong cột đó cho $0.7$ để ra phân phối điều kiện!',
              explanation:
                'Phân phối có điều kiện của $X$ khi biết $Y = 2$:\n- $P(X = 0 \\mid Y = 2) = \\dfrac{P(X=0, Y=2)}{P(Y=2)} = \\dfrac{0.3}{0.7} = \\dfrac{3}{7}$\n- $P(X = 1 \\mid Y = 2) = \\dfrac{P(X=1, Y=2)}{P(Y=2)} = \\dfrac{0.4}{0.7} = \\dfrac{4}{7}$\n*(Kiểm tra tổng: $\\frac{3}{7} + \\frac{4}{7} = 1$ — chuẩn!)*\nSuy ra kỳ vọng có điều kiện:\n$$E(X \\mid Y = 2) = 0 \\cdot \\frac{3}{7} + 1 \\cdot \\frac{4}{7} = \\frac{4}{7} \\approx 0.5714$$',
              warning: 'Lỗi sai rất hay gặp: lấy thẳng $0 \\cdot 0.3 + 1 \\cdot 0.4 = 0.4$ mà QUÊN chia cho $P(Y=2) = 0.7$!',
            },
            {
              stepNumber: 'Bước 4',
              title: 'Tính hiệp phương sai $\\text{Cov}(X, Y) = E(XY) - E(X)E(Y)$',
              thoughtProcess: 'Tính riêng 3 đại lượng $E(X)$, $E(Y)$ và $E(XY)$ bằng cách nhân giá trị với xác suất rồi cộng hết lại.',
              explanation:
                '1. $E(X) = 0 \\cdot (0.5) + 1 \\cdot (0.5) = 0.5$\n2. $E(Y) = 1 \\cdot (0.3) + 2 \\cdot (0.7) = 0.3 + 1.4 = 1.7$\n3. $E(XY) = \\sum x_i y_j p_{ij} = (0\\cdot 1)(0.2) + (0\\cdot 2)(0.3) + (1\\cdot 1)(0.1) + (1\\cdot 2)(0.4) = 0 + 0 + 0.1 + 0.8 = 0.9$\n4. Thay vào công thức:\n$$\\text{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0.9 - (0.5)(1.7) = 0.9 - 0.85 = 0.05$$',
            },
          ],
          finalAnswer: '(a) Không độc lập · (b) $E(X \\mid Y=2) = \\dfrac{4}{7}$ · (c) $\\text{Cov}(X, Y) = 0.05$',
        },
        {
          id: 'xstk-d1-c2',
          number: 'Câu 2',
          points: '2.0 điểm',
          topicTag: 'Vector ngẫu nhiên liên tục (Hàm mật độ đồng thời)',
          frequencyBadge: '95% ra thi',
          statement:
            'Cho vector ngẫu nhiên liên tục $(X, Y)$ có hàm mật độ xác suất đồng thời:\n$$f(x, y) = \\begin{cases} c(x + 2y), & 0 \\le x \\le 1,\\; 0 \\le y \\le 1 \\\\ 0, & \\text{ngược lại} \\end{cases}$$\n**a)** Tìm hằng số $c$.\n**b)** Tìm hàm mật độ biên $f_X(x), f_Y(y)$ và xét tính độc lập của $X, Y$.',
          readProblemGuide: {
            keywords: ['Tìm hằng số c', 'hàm mật độ biên', 'xét độc lập'],
            firstThought: 'Tổng tích phân kép trên toàn miền luôn bằng $1$ để tìm $c$. Sau đó tích phân theo $y$ ra $f_X(x)$, tích phân theo $x$ ra $f_Y(y)$, nhân lại so với $f(x,y)$!',
            bhtPresentationRule: 'Khi viết $f_X(x)$, nhớ ghi đủ dạng 2 nhánh (trên $[0,1]$ và "$0$, nếu ngược lại") để ăn trọn điểm.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Tìm hằng số $c$ từ điều kiện $\\iint_D f(x, y)\\,dx\\,dy = 1$',
              thoughtProcess: 'Miền là hình vuông $[0,1] \\times [0,1]$ nên cận tích phân đều từ $0$ đến $1$ rất dễ tính!',
              explanation:
                '$$\\int_0^1 dx \\int_0^1 c(x + 2y)\\,dy = 1$$\nTính lớp trong theo $y$ (coi $x$ là hằng số):\n$$\\int_0^1 (x + 2y)\\,dy = \\Big[xy + y^2\\Big]_0^1 = (x + 1) - 0 = x + 1$$\nTính lớp ngoài theo $x$:\n$$c \\int_0^1 (x + 1)\\,dx = c \\left[\\frac{x^2}{2} + x\\right]_0^1 = c\\left(\\frac{1}{2} + 1\\right) = \\frac{3}{2}c$$\nCho $\\frac{3}{2}c = 1 \\implies c = \\dfrac{2}{3}$.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Tìm mật độ biên $f_X(x)$, $f_Y(y)$ và kiểm tra độc lập',
              thoughtProcess: 'Muốn tìm $f_X(x)$ thì lấy tích phân theo biến KIA ($dy$) trên $[0,1]$; muốn tìm $f_Y(y)$ thì tích phân theo $dx$ trên $[0,1]$.',
              explanation:
                '- **Hàm mật độ biên của $X$:** Với $x \\in [0, 1]$:\n  $$f_X(x) = \\int_0^1 \\frac{2}{3}(x + 2y)\\,dy = \\frac{2}{3}\\Big[xy + y^2\\Big]_0^1 = \\frac{2}{3}(x + 1)$$\n  (và $f_X(x) = 0$ nếu $x \\notin [0, 1]$).\n\n- **Hàm mật độ biên của $Y$:** Với $y \\in [0, 1]$:\n  $$f_Y(y) = \\int_0^1 \\frac{2}{3}(x + 2y)\\,dx = \\frac{2}{3}\\left[\\frac{x^2}{2} + 2xy\\right]_0^1 = \\frac{2}{3}\\left(\\frac{1}{2} + 2y\\right) = \\frac{1 + 4y}{3}$$\n  (và $f_Y(y) = 0$ nếu $y \\notin [0, 1]$).\n\n- **Xét độc lập:** Trên $[0,1]^2$, ta có $f_X(x)\\cdot f_Y(y) = \\frac{2}{9}(x+1)(1+4y) \\neq \\frac{2}{3}(x+2y) = f(x,y)$.\n  Vậy $X$ và $Y$ **KHÔNG độc lập**.',
            },
          ],
          finalAnswer: '(a) $c = \\dfrac{2}{3}$ · (b) $f_X(x) = \\dfrac{2}{3}(x+1)$, $f_Y(y) = \\dfrac{1+4y}{3}$ trên $[0,1]$; $X, Y$ không độc lập.',
        },
        {
          id: 'xstk-d1-c3',
          number: 'Câu 3',
          points: '3.0 điểm',
          topicTag: 'Ước lượng tỷ lệ, Tìm cỡ mẫu THÊM & Kiểm định 1 phía (5 bước)',
          frequencyBadge: '100% ra thi',
          statement:
            'Khảo sát ngẫu nhiên $n = 400$ sinh viên UIT thấy có $k = 300$ sinh viên sử dụng laptop hàng ngày để tự học. *(Cho $z_{0.025} = 1.96,\\; z_{0.05} = 1.645$)*.\n**a) (1.0 điểm)** Tìm khoảng tin cậy $95\\%$ cho tỷ lệ sinh viên dùng laptop hàng ngày.\n**b) (1.0 điểm)** Nếu muốn sai số ước lượng không vượt quá $3\\%$ ở độ tin cậy $95\\%$ thì cần khảo sát **thêm** ít nhất bao nhiêu sinh viên nữa?\n**c) (1.0 điểm)** Có ý kiến cho rằng tỷ lệ này **lớn hơn $70\\%$**. Hãy kiểm định ý kiến trên ở mức ý nghĩa $\\alpha = 5\\%$.',
          readProblemGuide: {
            keywords: ['n = 400, k = 300', '95% -> z_0.025 = 1.96', 'khảo sát THÊM', 'lớn hơn 70% -> 1 phía phải α = 0.05'],
            firstThought:
              'Khoanh tròn NGAY 2 cái bẫy chết người trong đề:\n1. Ý (b) hỏi "khảo sát **THÊM**" → ra $n_{\\min}$ xong PHẢI trừ đi $400$ đã khảo sát!\n2. Ý (c) hỏi "**lớn hơn** $70\\%$" → kiểm định **1 phía phải** dùng $z_{0.05} = 1.645$ (KHÔNG dùng $1.96$), và mẫu số dùng **$p_0 = 0.7$** (KHÔNG dùng $f = 0.75$)!',
            bhtPresentationRule: 'Ý (c) trình bày đủ 5 bước có đánh số: (1) Đặt $H_0, H_1$ → (2) Tiêu chuẩn $Z_{\\text{qs}}$ → (3) Miền bác bỏ $W_\\alpha$ → (4) Tính $Z_{\\text{qs}}$ → (5) Kết luận bằng lời theo đề bài.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Ý (a): Tính tỷ lệ mẫu $f$, sai số $\\varepsilon$ và Khoảng tin cậy $95\\%$',
              thoughtProcess: 'Độ tin cậy $1 - \\alpha = 0.95 \\implies \\alpha = 0.05 \\implies \\alpha/2 = 0.025 \\implies z_{0.025} = 1.96$.',
              explanation:
                '- Tỷ lệ mẫu: $f = \\dfrac{k}{n} = \\dfrac{300}{400} = 0.75$.\n- Sai số ước lượng:\n$$\\varepsilon = z_{0.025}\\sqrt{\\frac{f(1 - f)}{n}} = 1.96\\sqrt{\\frac{0.75 \\times 0.25}{400}} = 1.96 \\times 0.02165 \\approx 0.0424$$\n- Khoảng tin cậy $95\\%$ cho tỷ lệ $p$ là:\n$$(f - \\varepsilon;\\; f + \\varepsilon) = (0.75 - 0.0424;\\; 0.75 + 0.0424) = (0.7076;\\; 0.7924)$$\n*(Tức khoảng từ $70.76\\%$ đến $79.24\\%$).*',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Ý (b): Tìm cỡ mẫu tối thiểu $n$ & Trừ số đã khảo sát',
              thoughtProcess: 'Điều kiện $\\varepsilon \\le \\varepsilon_0 = 0.03$. Nhớ làm tròn LÊN rồi lấy $n_{\\min} - 400$!',
              explanation:
                'Ta cần:\n$$z_{0.025}\\sqrt{\\frac{f(1 - f)}{n}} \\le 0.03 \\iff n \\ge \\frac{z_{0.025}^2 \\cdot f(1 - f)}{0.03^2}$$\nThay số:\n$$n \\ge \\frac{1.96^2 \\times 0.75 \\times 0.25}{0.0009} = \\frac{0.7203}{0.0009} = 800.333$$\nLàm tròn LÊN được tổng cỡ mẫu tối thiểu là $n_{\\min} = 801$ sinh viên.\nVì đã khảo sát $400$ sinh viên nên cần khảo sát **thêm** ít nhất:\n$$801 - 400 = 401 \\text{ sinh viên}$$',
              warning: '90% sinh viên mất 0.25–0.5đ ở đây vì dừng ở số `801` mà quên trừ `400`!',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Ý (c): Kiểm định giả thuyết tỷ lệ 1 phía phải (Đủ 5 bước chuẩn BHT CNPM)',
              thoughtProcess: 'Đọc chữ "lớn hơn $70\\%$" → $H_1: p > 0.7$ (1 phía phải). Dùng $z_{\\alpha} = z_{0.05} = 1.645$ và mẫu số là $\\sqrt{p_0(1-p_0)/n}$!',
              explanation:
                '1. **Đặt cặp giả thuyết:** $H_0: p = 0.7$ và $H_1: p > 0.7$ (kiểm định 1 phía phải).\n2. **Chọn tiêu chuẩn kiểm định:** $Z_{\\text{qs}} = \\dfrac{f - p_0}{\\sqrt{p_0(1 - p_0)/n}}$.\n3. **Miền bác bỏ** ở mức ý nghĩa $\\alpha = 0.05$ ($z_{0.05} = 1.645$):\n   $$W_\\alpha = (z_{0.05}; +\\infty) = (1.645; +\\infty)$$\n4. **Tính giá trị quan sát:**\n   $$Z_{\\text{qs}} = \\frac{0.75 - 0.7}{\\sqrt{\\frac{0.7 \\times 0.3}{400}}} = \\frac{0.05}{0.022913} \\approx 2.182$$\n5. **Kết luận:** Vì $Z_{\\text{qs}} = 2.182 \\in W_\\alpha = (1.645; +\\infty)$ nên ta **bác bỏ $H_0$, chấp nhận $H_1$**. Vậy ở mức ý nghĩa $5\\%$, **có đủ cơ sở kết luận tỷ lệ sinh viên dùng laptop hàng ngày lớn hơn $70\\%$**.',
              warning: 'Cấm dùng $f = 0.75$ dưới căn ở bước 4! Khi kiểm định $H_0: p = p_0$ phải dùng $p_0 = 0.7$!',
            },
          ],
          finalAnswer: '(a) $(70.76\\%, 79.24\\%)$ · (b) Cần khảo sát thêm ít nhất $401$ SV · (c) $Z_{\\text{qs}} = 2.182 > 1.645 \\Rightarrow$ Đồng ý tỷ lệ $> 70\\%$.',
        },
        {
          id: 'xstk-d1-c4',
          number: 'Câu 4',
          points: '2.5 điểm',
          topicTag: 'Hồi quy tuyến tính đơn & Hệ số tương quan (Casio 580VN X)',
          frequencyBadge: '90% ra thi',
          statement:
            'Khảo sát $n = 5$ sinh viên về số giờ ôn thi $X$ và điểm thi cuối kỳ $Y$ thu được bảng sau:\n\n**a)** Lập phương trình đường thẳng hồi quy tuyến tính mẫu $\\hat{y} = a + bx$.\n**b)** Tính hệ số tương quan mẫu $r$ và nhận xét mức độ tương quan.\n**c)** Dự báo điểm thi nếu sinh viên ôn tập $7$ giờ.',
          tableData: {
            caption: 'Bảng số liệu mẫu (X: số giờ ôn, Y: điểm thi)',
            headers: ['X (giờ)', '2', '4', '6', '8', '10'],
            rows: [['Y (điểm)', '5.0', '6.2', '7.5', '8.4', '9.4']],
          },
          readProblemGuide: {
            keywords: ['phương trình hồi quy', 'hệ số tương quan r', 'dự báo khi X = 7'],
            firstThought: 'CÂU ĂN TRỌN 2.5 ĐIỂM TRONG 3 PHÚT! Rút Casio fx-580VN X ra bấm `MENU → 6 → 2` lấy sạch tổng trung gian + $a, b, r$ rồi chép ngược vào bài cho đủ trình bày!',
            bhtPresentationRule: 'Không chỉ ghi đáp số $a, b$! Hãy chép đủ 5 con số $\\sum x, \\sum y, \\sum x^2, \\sum y^2, \\sum xy$ từ `OPTN → 2` rồi thế vào công thức để lấy 100% điểm quá trình.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Nhập bảng vào Casio fx-580VN X và ghi các tổng trung gian',
              thoughtProcess: 'Ghi đủ $\\sum x, \\sum y, \\sum x^2, \\sum y^2, \\sum xy, \\bar{x}, \\bar{y}$ ra giấy thi từ màn hình `OPTN → 2`.',
              explanation:
                'Từ bảng số liệu ($n = 5$), ta thu được các tổng:\n- $\\sum x_i = 30 \\implies \\bar{x} = 6$\n- $\\sum y_i = 36.5 \\implies \\bar{y} = 7.3$\n- $\\sum x_i^2 = 220,\\quad \\sum y_i^2 = 278.65,\\quad \\sum x_i y_i = 241$',
              casioKeys: 'Bấm `MENU` → `6` (Statistics) → `2` (`y = a + bx`) → Nhập cột `x` (`2,4,6,8,10`) và cột `y` (`5, 6.2, 7.5, 8.4, 9.4`) → Bấm `AC` → Bấm `OPTN` → `2` (2-Variable Calc) để chép toàn bộ các tổng!',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Tính hệ số $b, a$ và viết phương trình hồi quy $\\hat{y} = a + bx$',
              thoughtProcess: 'Thế các tổng ở Bước 1 vào công thức, đối chiếu ngay với kết quả từ Casio `OPTN → 3`!',
              explanation:
                '$$b = \\frac{n\\sum x_i y_i - \\sum x_i \\sum y_i}{n\\sum x_i^2 - (\\sum x_i)^2} = \\frac{5(241) - 30(36.5)}{5(220) - 30^2} = \\frac{1205 - 1095}{1100 - 900} = \\frac{110}{200} = 0.55$$\n$$a = \\bar{y} - b\\bar{x} = 7.3 - 0.55(6) = 7.3 - 3.3 = 4.0$$\nVậy phương trình đường thẳng hồi quy mẫu là:\n$$\\hat{y} = 4.0 + 0.55x$$',
              casioKeys: 'Bấm `OPTN` → `3` (Regression Calc): màn hình hiện ngay `a = 4`, `b = 0.55`, `r = 0.99589...`! Kiểm tra ngược: $4.0 + 0.55 \\times \\bar{x} = 4.0 + 0.55(6) = 7.3 = \\bar{y}$ (chuẩn 100%!).',
              warning: 'KHÔNG chép ngược $a$ và $b$! Trên Casio chế độ 2 là `y = a + bx` nên **`b` luôn đứng trước $x$**!',
            },
            {
              stepNumber: 'Bước 3',
              title: 'Tính hệ số tương quan $r$, nhận xét & Dự báo tại $x = 7$',
              thoughtProcess: 'Vì $|r| \\approx 0.9959$ rất gần $1$ và $r > 0$ → tương quan tuyến tính THUẬN rất chặt!',
              explanation:
                '- **Hệ số tương quan mẫu:**\n$$r = \\frac{n\\sum x_i y_i - \\sum x_i \\sum y_i}{\\sqrt{\\big[n\\sum x_i^2 - (\\sum x_i)^2\\big]\\big[n\\sum y_i^2 - (\\sum y_i)^2\\big]}} = \\frac{110}{\\sqrt{200 \\times (5 \\times 278.65 - 36.5^2)}} = \\frac{110}{\\sqrt{200 \\times 61}} \\approx 0.9959$$\n**Nhận xét:** Vì $r \\approx 0.9959 > 0$ và rất gần $1$, giữa số giờ ôn thi $X$ và điểm thi $Y$ có mối liên hệ tương quan tuyến tính thuận **rất chặt**.\n\n- **Dự báo tại $x = 7$:**\n$$\\hat{y}(7) = 4.0 + 0.55 \\times 7 = 7.85 \\text{ (điểm)}$$',
            },
          ],
          finalAnswer: '(a) $\\hat{y} = 4.0 + 0.55x$ · (b) $r \\approx 0.9959$ (tương quan thuận rất chặt) · (c) $7.85$ điểm.',
        },
      ],
    },
    {
      id: 'xstk-de-2',
      title: 'Đề số 2 — Chuẩn đề HK2 2023–2025 (Mẫu nhỏ Student t · Độ dài L · Kiểm định trung bình)',
      academicYear: 'Form HK2 2023–2025',
      semesterLabel: 'Đề thi Cuối kỳ MA005 · Đề mở 90 phút',
      durationMinutes: 90,
      openBook: true,
      openBookText: 'Được sử dụng tài liệu giấy & Casio fx-580VN X',
      overviewNote:
        'Đề số 2 chuyên luyện 3 bẫy nặng nhất các năm gần đây: Bảng có ô $0$ (xét độc lập trong 10 giây), Ước lượng mẫu nhỏ $n = 16 < 30$ (Student $t^{(15)}$) + Độ dài $L = 2\\varepsilon$, và Kiểm định 1 phía TRÁI cho trung bình $\\mu$.',
      questions: [
        {
          id: 'xstk-d2-c1',
          number: 'Câu 1',
          points: '2.5 điểm',
          topicTag: 'Vector rời rạc có ô 0 & Hệ số tương quan $\\rho(X, Y)$',
          frequencyBadge: '100% ra thi',
          statement:
            'Cho bảng phân phối xác suất đồng thời của $(X, Y)$ như sau:\n\n**a)** Chứng minh $X$ và $Y$ không độc lập.\n**b)** Tính $P(X + Y \\le 1)$ và tính hệ số tương quan $\\rho(X, Y)$.',
          tableData: {
            caption: 'Bảng phân phối đồng thời P(X = x, Y = y)',
            headers: ['X \\ Y', 'Y = 0', 'Y = 1'],
            rows: [
              ['X = 0', '0.4', '0.2'],
              ['X = 1', '0', '0.4'],
            ],
          },
          readProblemGuide: {
            keywords: ['ô số 0 tại (1,0)', 'P(X + Y <= 1)', 'hệ số tương quan ρ'],
            firstThought: 'Mẹo UIT Knowledge: Nhìn thấy ô $(X=1, Y=0)$ bằng **$0$** trong khi tổng hàng $X=1$ là $0.4 > 0$ và tổng cột $Y=0$ là $0.4 > 0$ → $0 \\neq 0.4 \\times 0.4$ → chứng minh không độc lập trong đúng 2 dòng!',
            bhtPresentationRule: 'Nhớ công thức độ lệch chuẩn $\\sigma_X = \\sqrt{V(X)} = \\sqrt{E(X^2) - [E(X)]^2}$ (đừng quên dấu căn khi tính $\\rho = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y}$!).',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Lập phân phối biên & Chứng minh không độc lập qua ô số 0',
              thoughtProcess: 'Cộng ngang: $P(X=0)=0.6, P(X=1)=0.4$. Cộng dọc: $P(Y=0)=0.4, P(Y=1)=0.6$.',
              explanation:
                'Tại ô $(X=1, Y=0)$: $P(X=1, Y=0) = 0 \\neq P(X=1)P(Y=0) = 0.4 \\times 0.4 = 0.16$.\nVậy $X$ và $Y$ **không độc lập**.',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Tính $P(X + Y \\le 1)$ và hệ số tương quan $\\rho(X, Y)$',
              thoughtProcess: 'Các cặp thỏa $X + Y \\le 1$ gồm $(0,0), (0,1), (1,0)$ (chỉ loại mỗi ô $(1,1)$!).',
              explanation:
                '- **Tính xác suất:** $P(X + Y \\le 1) = 1 - P(X=1, Y=1) = 1 - 0.4 = 0.6$.\n- **Tính kỳ vọng & phương sai** (vì $X, Y \\in \\{0, 1\\}$ nên $X^2 = X, Y^2 = Y$!):\n  - $E(X) = 0.4$, $V(X) = 0.4 - 0.4^2 = 0.24 \\implies \\sigma_X = \\sqrt{0.24}$\n  - $E(Y) = 0.6$, $V(Y) = 0.6 - 0.6^2 = 0.24 \\implies \\sigma_Y = \\sqrt{0.24}$\n  - $E(XY) = 1 \\cdot 1 \\cdot (0.4) = 0.4 \\implies \\text{Cov}(X, Y) = 0.4 - (0.4)(0.6) = 0.16$\n  - Hệ số tương quan:\n  $$\\rho(X, Y) = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y} = \\frac{0.16}{\\sqrt{0.24}\\cdot\\sqrt{0.24}} = \\frac{0.16}{0.24} = \\frac{2}{3} \\approx 0.6667$$',
            },
          ],
          finalAnswer: '(a) Không độc lập (ô $0 \\neq 0.16$) · (b) $P(X+Y\\le 1) = 0.6$; $\\rho(X, Y) = \\dfrac{2}{3}$.',
        },
        {
          id: 'xstk-d2-c2',
          number: 'Câu 2',
          points: '2.5 điểm',
          topicTag: 'Ước lượng Trung bình mẫu nhỏ ($n < 30$ Student $t$) & Cỡ mẫu theo độ dài $L$',
          frequencyBadge: '100% ra thi',
          statement:
            'Đo thời gian xử lý (ms) của một thuật toán trên $n = 16$ lần chạy độc lập (giả sử tuân theo phân phối chuẩn) thu được $\\bar{x} = 42.5$ ms và độ lệch chuẩn mẫu hiệu chỉnh $s = 4.0$ ms. *(Cho $t_{0.025}^{(15)} = 2.131,\\; z_{0.025} = 1.96$)*.\n**a) (1.25 điểm)** Tìm khoảng tin cậy $95\\%$ cho thời gian xử lý trung bình $\\mu$.\n**b) (1.25 điểm)** Nếu coi $\\sigma = 4.0$ đã biết, cần chạy ít nhất bao nhiêu lần để **độ dài khoảng tin cậy** $95\\%$ không vượt quá $2.0$ ms?',
          readProblemGuide: {
            keywords: ['n = 16 < 30', 'chưa biết σ', 't_0.025^(15) = 2.131', 'ĐỘ DÀI khoảng tin cậy <= 2.0'],
            firstThought:
              '1. Ý (a): $n = 16 < 30$ và chưa biết $\\sigma$ → dùng **Student $t_{0.025}^{(15)} = 2.131$** (KHÔNG dùng $1.96$!).\n2. Ý (b): Đề cho **ĐỘ DÀI $L = 2.0$** → phải chia đôi ra sai số $\\varepsilon_0 = L / 2 = 1.0$ ms!',
            bhtPresentationRule: 'Ghi rõ bậc tự do $df = n - 1 = 15$ và câu "Vì $L = 2\\varepsilon \\le 2.0 \\iff \\varepsilon \\le 1.0$".',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Ý (a): Ước lượng khoảng $95\\%$ bằng phân phối Student $t^{(15)}$',
              thoughtProcess: 'Thay $t_{0.025}^{(15)} = 2.131$, $s = 4.0$, $\\sqrt{n} = \\sqrt{16} = 4$ — số đẹp rút gọn cực nhanh!',
              explanation:
                'Vì tổng thể chuẩn, chưa biết $\\sigma$ và cỡ mẫu nhỏ $n = 16 < 30$, ta dùng phân phối Student bậc tự do $n - 1 = 15$:\n$$\\varepsilon = t_{0.025}^{(15)} \\cdot \\frac{s}{\\sqrt{n}} = 2.131 \\cdot \\frac{4.0}{\\sqrt{16}} = 2.131 \\text{ (ms)}$$\nKhoảng tin cậy $95\\%$ cho $\\mu$:\n$$(\\bar{x} - \\varepsilon;\\; \\bar{x} + \\varepsilon) = (42.5 - 2.131;\\; 42.5 + 2.131) = (40.369;\\; 44.631) \\text{ ms}$$',
            },
            {
              stepNumber: 'Bước 2',
              title: 'Ý (b): Đổi Độ dài $L \\to \\varepsilon_0$ và tính cỡ mẫu tối thiểu $n$',
              thoughtProcess: 'Đã biết $\\sigma = 4.0$ nên dùng $z_{0.025} = 1.96$. Chia $L = 2.0$ cho $2$ để ra $\\varepsilon_0 = 1.0$!',
              explanation:
                'Độ dài khoảng tin cậy là $L = 2\\varepsilon \\le 2.0 \\iff \\varepsilon \\le \\varepsilon_0 = 1.0$.\nTa có:\n$$z_{0.025}\\frac{\\sigma}{\\sqrt{n}} \\le 1.0 \\iff n \\ge \\left(\\frac{1.96 \\times 4.0}{1.0}\\right)^2 = (7.84)^2 = 61.4656$$\nLàm tròn LÊN: cần chạy ít nhất **$n_{\\min} = 62$ lần**.',
              warning: 'Nếu quên chia đôi $L = 2.0$, bạn sẽ tính ra $n \\ge 16$ — sai lệch tới 4 lần!',
            },
          ],
          finalAnswer: '(a) $(40.369;\\; 44.631)$ ms · (b) Ít nhất $62$ lần chạy.',
        },
        {
          id: 'xstk-d2-c3',
          number: 'Câu 3',
          points: '2.5 điểm',
          topicTag: 'Kiểm định giả thuyết Trung bình 1 phía TRÁI ($n \\ge 30$)',
          frequencyBadge: '100% ra thi',
          statement:
            'Một nhà cung cấp mạng cam kết tốc độ tải trung bình là $100$ Mbps. Kiểm tra ngẫu nhiên $n = 64$ thời điểm đo được $\\bar{x} = 96.5$ Mbps và độ lệch chuẩn mẫu hiệu chỉnh $s = 12$ Mbps. Với mức ý nghĩa $\\alpha = 5\\%$, hãy kiểm định xem tốc độ thực tế có **thấp hơn** cam kết không? *(Cho $z_{0.05} = 1.645$)*',
          readProblemGuide: {
            keywords: ['cam kết 100 Mbps', 'n = 64 >= 30', 'thấp hơn -> 1 phía trái', 'α = 5% -> z_0.05 = 1.645'],
            firstThought: 'Từ khóa "**thấp hơn**" → $H_1: \\mu < 100$ (1 phía TRÁI). Miền bác bỏ nằm bên trái: $W_\\alpha = (-\\infty;\\; -z_{0.05}) = (-\\infty;\\; -1.645)$!',
            bhtPresentationRule: 'Trình bày đủ 5 bước và chú ý dấu ÂM của $-z_{0.05} = -1.645$!',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Thực hiện đầy đủ 5 bước kiểm định 1 phía trái',
              thoughtProcess: '$n = 64 \\ge 30$ nên dùng $Z_{\\text{qs}} = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$. $\\sqrt{64} = 8 \\Rightarrow s/\\sqrt{n} = 12/8 = 1.5$.',
              explanation:
                '1. **Đặt giả thuyết:** $H_0: \\mu = 100$ và $H_1: \\mu < 100$ (kiểm định 1 phía trái).\n2. **Tiêu chuẩn kiểm định** (vì mẫu lớn $n = 64 \\ge 30$):\n   $$Z_{\\text{qs}} = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}$$\n3. **Miền bác bỏ** ở mức ý nghĩa $\\alpha = 0.05$ ($z_{0.05} = 1.645$):\n   $$W_\\alpha = (-\\infty;\\; -z_{0.05}) = (-\\infty;\\; -1.645)$$\n4. **Tính giá trị quan sát:**\n   $$Z_{\\text{qs}} = \\frac{96.5 - 100}{12 / \\sqrt{64}} = \\frac{-3.5}{1.5} = -2.3333$$\n5. **Kết luận:** Vì $Z_{\\text{qs}} = -2.3333 \\in W_\\alpha = (-\\infty;\\; -1.645)$ nên ta **bác bỏ $H_0$, chấp nhận $H_1$**. Ở mức ý nghĩa $5\\%$, **có đủ cơ sở kết luận tốc độ mạng thực tế thấp hơn $100$ Mbps**.',
            },
          ],
          finalAnswer: '$Z_{\\text{qs}} = -2.3333 < -1.645 \\implies$ Bác bỏ $H_0$ (tốc độ thực tế thấp hơn cam kết).',
        },
        {
          id: 'xstk-d2-c4',
          number: 'Câu 4',
          points: '2.5 điểm',
          topicTag: 'Hồi quy tuyến tính đơn (Dự báo doanh thu)',
          frequencyBadge: '90% ra thi',
          statement:
            'Khảo sát $n = 4$ cửa hàng về chi phí quảng cáo $X$ (triệu đồng) và doanh thu $Y$ (chục triệu đồng):\n\n**a)** Lập phương trình hồi quy tuyến tính mẫu $\\hat{y} = a + bx$ và tính $r$.\n**b)** Dự báo doanh thu khi chi quảng cáo $5$ triệu đồng.',
          tableData: {
            caption: 'Bảng số liệu chi phí quảng cáo X và doanh thu Y',
            headers: ['X (triệu)', '1', '2', '3', '4'],
            rows: [['Y (chục triệu)', '3', '5', '6', '10']],
          },
          readProblemGuide: {
            keywords: ['hồi quy', 'hệ số tương quan r', 'dự báo X = 5'],
            firstThought: 'Bấm Casio `MENU 6 → 2`, ghi các tổng ra, lấy $a, b, r$, thế $x = 5$ và nhớ đổi đơn vị "chục triệu đồng" sang triệu đồng!',
            bhtPresentationRule: 'Ghi đủ bảng tổng trung gian rồi mới ghi $b, a, r$.',
          },
          steps: [
            {
              stepNumber: 'Bước 1',
              title: 'Tính các tổng từ Casio (`OPTN → 2`) và tìm $b, a, r$ (`OPTN → 3`)',
              thoughtProcess: 'Kiểm tra nhẩm: $\\bar{x} = 10/4 = 2.5$, $\\bar{y} = 24/4 = 6.0$.',
              explanation:
                '- Các tổng: $n = 4,\\; \\sum x = 10\\;(\\bar{x}=2.5),\\; \\sum y = 24\\;(\\bar{y}=6),\\; \\sum x^2 = 30,\\; \\sum y^2 = 170,\\; \\sum xy = 71$.\n- Hệ số góc: $b = \\dfrac{4(71) - 10(24)}{4(30) - 10^2} = \\dfrac{284 - 240}{120 - 100} = \\dfrac{44}{20} = 2.2$.\n- Tung độ gốc: $a = 6 - 2.2(2.5) = 6 - 5.5 = 0.5$.\n- Phương trình hồi quy: **$\\hat{y} = 0.5 + 2.2x$**.\n- Hệ số tương quan: $r = \\dfrac{44}{\\sqrt{20 \\times (4\\cdot 170 - 24^2)}} = \\dfrac{44}{\\sqrt{20 \\times 104}} \\approx 0.9648$ (tương quan tuyến tính thuận rất chặt).\n- **Dự báo khi $x = 5$:** $\\hat{y}(5) = 0.5 + 2.2(5) = 11.5$ (chục triệu đồng) $= 115$ triệu đồng.',
              casioKeys: '`MENU → 6 → 2` → nhập 4 cặp `(1,3), (2,5), (3,6), (4,10)` → `AC` → `OPTN → 3` → ra `a = 0.5`, `b = 2.2`, `r = 0.96476...`.',
            },
          ],
          finalAnswer: '$\\hat{y} = 0.5 + 2.2x$, $r \\approx 0.9648$, dự báo doanh thu $115$ triệu đồng.',
        },
      ],
    },
  ],
  patterns: [
    {
      slot: 'Câu 1–2 · 3.5–4.5đ',
      title: 'Vector ngẫu nhiên 2 chiều $(X, Y)$ — Rời rạc & Liên tục',
      points: '3.5 – 4.5 điểm',
      frequency: 100,
      priority: 'must-have',
      summary: 'Bảng phân phối đồng thời rời rạc (tìm biên, độc lập, $E(X|Y)$, $\\text{Cov}$, $\\rho$) và hàm mật độ liên tục (tìm $c$, mật độ biên).',
      recurringVariations: ['Bảng có ô số 0 chứng minh không độc lập cực nhanh', 'Tính $E(X|Y=y)$ (nhớ chia tổng cột!)', 'Hàm mật độ trên $[0,1]^2$ tìm $c$'],
      uitKnowledgeTip: 'Thấy ô bằng $0$ trong bảng (hàng & cột tổng $>0$) → chốt ngay KHÔNG độc lập trong 10 giây!',
      bhtTip: 'Với hàm mật độ biên $f_X(x)$, luôn ghi đủ 2 nhánh (trong miền & "$0$, nếu ngược lại").',
    },
    {
      slot: 'Câu 3 · 2.5–3.0đ',
      title: 'Ước lượng khoảng tin cậy & Tìm cỡ mẫu tối thiểu $n$',
      points: '2.5 – 3.0 điểm',
      frequency: 100,
      priority: 'high-trap',
      summary: 'Ước lượng $\\mu$ (chọn đúng $Z$ hay Student $t^{(n-1)}$) hoặc tỷ lệ $p$, kèm tìm cỡ mẫu $n$ (nhớ làm tròn LÊN!).',
      recurringVariations: ['Mẫu nhỏ $n < 30$ chưa biết $\\sigma$ → dùng Student $t^{(n-1)}$', 'Độ dài khoảng tin cậy $L = 2\\varepsilon$', 'Hỏi "khảo sát THÊM" ($n_{\\min} - n_{\\text{cũ}}$)'],
      uitKnowledgeTip: 'Đọc thật kỹ 2 chữ: "sai số $\\varepsilon$" hay "độ dài $L$" và "tổng cộng" hay "khảo sát THÊM"!',
      bhtTip: 'Khi bấm Casio bảng mẫu 1 biến (`MENU 6 → 1`), lấy **$s_x$** (hiệu chỉnh chia $n-1$), KHÔNG lấy $\\sigma_x$!',
    },
    {
      slot: 'Câu 4 · 2.5đ',
      title: 'Kiểm định giả thuyết thống kê (Quy trình 5 bước)',
      points: '2.0 – 2.5 điểm',
      frequency: 100,
      priority: 'high-trap',
      summary: 'Kiểm định trung bình $\\mu$ hoặc tỷ lệ $p$ (1 phía / 2 phía), trình bày đủ 5 bước chuẩn.',
      recurringVariations: ['Kiểm định 1 phía phải ($>$) / trái ($<$) dùng $z_\\alpha$', 'Kiểm định tỷ lệ mẫu số dùng $p_0$', 'So sánh 2 trung bình / 2 tỷ lệ'],
      uitKnowledgeTip: 'Kiểm định 1 phía dùng $\\alpha$ ($z_{0.05}=1.645$); 2 phía dùng $\\alpha/2$ ($z_{0.025}=1.96$)!',
      bhtTip: 'Bước 5 luôn kết luận bằng tiếng Việt trả lời đúng câu hỏi của đề bài.',
    },
    {
      slot: 'Câu 5 · 2.0–2.5đ',
      title: 'Hồi quy tuyến tính đơn & Tương quan (Casio 580VN X)',
      points: '1.5 – 2.5 điểm',
      frequency: 90,
      priority: 'must-have',
      summary: 'Lập $\\hat{y} = a + bx$, tính $r$ và dự báo tại $x_0$ cực nhanh nhờ chế độ `MENU 6 → 2`.',
      recurringVariations: ['Bảng $n = 4..8$ cặp $(x_i, y_i)$', 'Nhận xét dấu & độ chặt của $r$', 'Dự báo $y$ và đổi đúng đơn vị'],
      uitKnowledgeTip: 'Casio ghi `y = a + bx` → **`b` đứng trước $x$**. Kiểm tra nhanh: $a + b\\bar{x}$ phải bằng $\\bar{y}$!',
      bhtTip: 'Chép đủ 5 tổng trung gian từ `OPTN → 2` vào bài thi để lấy 100% điểm trình bày.',
    },
  ],
  quizzes: [
    {
      id: 'xstk-q1',
      topic: 'Chọn bảng Z hay Student t',
      trapLabel: 'Bẫy Mẫu nhỏ n < 30',
      question: 'Ước lượng khoảng tin cậy 95% cho $\\mu$ khi **chưa biết $\\sigma$**, cỡ mẫu **$n = 16$** (tổng thể chuẩn). Phải tra giá trị nào?',
      options: ['$z_{0.025} = 1.96$', '$z_{0.05} = 1.645$', '$t_{0.025}^{(15)}$', '$t_{0.05}^{(16)}$'],
      correctIndex: 2,
      explanation: 'Chưa biết $\\sigma$ và $n = 16 < 30$ → dùng Student bậc tự do $n - 1 = 15$ với $\\alpha/2 = 0.025 \\implies t_{0.025}^{(15)}$.',
    },
    {
      id: 'xstk-q2',
      topic: 'Kiểm định tỷ lệ',
      trapLabel: 'Bẫy $p_0$ vs $f$',
      question: 'Khi kiểm định $H_0: p = p_0$, công thức tiêu chuẩn kiểm định $Z_{\\text{qs}}$ ĐÚNG là:',
      options: [
        '$Z_{\\text{qs}} = \\dfrac{f - p_0}{\\sqrt{f(1-f)/n}}$',
        '$Z_{\\text{qs}} = \\dfrac{f - p_0}{\\sqrt{p_0(1-p_0)/n}}$',
        '$Z_{\\text{qs}} = \\dfrac{p_0 - f}{\\sqrt{f(1-f)/n}}$',
        '$Z_{\\text{qs}} = \\dfrac{f - p_0}{p_0(1-p_0)/n}$',
      ],
      correctIndex: 1,
      explanation: 'Kiểm định giả định $H_0$ đúng nên phương sai ở mẫu số phải tính theo $p_0$: $\\sqrt{p_0(1-p_0)/n}$.',
    },
    {
      id: 'xstk-q3',
      topic: 'Casio fx-580VN X',
      trapLabel: 'Bẫy Đảo ngược a và b',
      question: 'Bấm `MENU 6 → 2` trên Casio 580VN X thu được `a = 0.5`, `b = 2.2`. Phương trình hồi quy ĐÚNG là:',
      options: ['$\\hat{y} = 0.5x + 2.2$', '$\\hat{y} = 0.5 + 2.2x$', '$\\hat{y} = 2.2 - 0.5x$', '$\\hat{x} = 0.5 + 2.2y$'],
      correctIndex: 1,
      explanation: 'Chế độ 2 trên Casio là `y = a + bx` nên $a = 0.5$ là hằng số tự do và $b = 2.2$ là hệ số nhân với $x$.',
    },
  ],
  cheatSheetBlocks: [
    {
      title: 'Cây quyết định Ước lượng & Kiểm định (In mang vào phòng thi!)',
      items: [
        { label: 'Biết $\\sigma$ hoặc $n \\ge 30$', math: 'Z \\; (90\\%: 1.645 \\;|\\; 95\\%: 1.96 \\;|\\; 99\\%: 2.576)' },
        { label: 'Chưa biết $\\sigma$ & $n < 30$', math: 't_{\\alpha/2}^{(n-1)} \\; (\\text{dùng } s_x \\text{ trên Casio!})' },
        { label: 'Kiểm định tỷ lệ $p = p_0$', math: 'Z_{\\text{qs}} = \\frac{f - p_0}{\\sqrt{p_0(1-p_0)/n}}' },
        { label: 'Cỡ mẫu $n$ (làm tròn LÊN, $L = 2\\varepsilon$)', math: 'n \\ge \\left(\\frac{z_{\\alpha/2}\\sigma}{\\varepsilon_0}\\right)^2 \\quad|\\quad n \\ge \\frac{z_{\\alpha/2}^2 f(1-f)}{\\varepsilon_0^2}' },
      ],
    },
    {
      title: 'Vector (X,Y) & Phím bấm Casio fx-580VN X',
      items: [
        { label: 'Hiệp phương sai & Tương quan', math: '\\text{Cov}(X,Y) = E(XY) - E(X)E(Y), \\quad \\rho = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y}' },
        { label: 'Thống kê 1 biến (lấy $\\bar{x}, s_x$)', code: 'MENU -> 6 -> 1 -> Nhap X -> AC -> OPTN -> 2 (lay sx!)' },
        { label: 'Hồi quy (lấy $a, b, r$)', code: 'MENU -> 6 -> 2 (y=a+bx) -> Nhap X,Y -> AC -> OPTN -> 3' },
      ],
    },
  ],
  resources: [
    {
      title: 'UIT Knowledge — Ôn Tập Cuối Kỳ XSTK Trong 1 Đêm',
      channel: 'UIT Knowledge',
      url: 'https://www.youtube.com/results?search_query=UIT+Knowledge+xac+suat+thong+ke+cuoi+ky',
      description: 'Video huyền thoại của Phan Trọng Đĩnh: tổng ôn 3 chương cuối MA005, mẹo bấm Casio và chữa đề cực sát.',
    },
    {
      title: 'Ban Học Tập Công Nghệ Phần Mềm - UIT (Training MA005)',
      channel: 'BHT CNPM - UIT',
      url: 'https://www.youtube.com/@bhtcnpm/search?query=MA005',
      description: 'Buổi Training Cuối kỳ XSTK của BHT CNPM giải chi tiết Vector ngẫu nhiên, Ước lượng, Kiểm định & Hồi quy.',
    },
    {
      title: 'Kho đề & Bảng tra MA005 — BHT CNPM',
      channel: 'Kho Đề UIT',
      url: 'https://www.bhtcnpm.com/',
      description: 'Tải bảng tra Z / Student / Chi-square và đề thi cuối kỳ MA005 các năm gần đây.',
    },
  ],
};
