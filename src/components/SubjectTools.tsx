'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { SubjectId } from '@/types/course';
import { MathFormula, RichText } from './RichText';
import { CodeBlock } from './CodeBlock';

// ---------------- OOP: Virtual & Destructor Simulator ----------------
function OOPPolymorphismTool() {
  const [virtualMethod, setVirtualMethod] = useState(true);
  const [virtualDtor, setVirtualDtor] = useState(true);
  const [useBasePointer, setUseBasePointer] = useState(true);

  const outputTokens = useMemo(() => {
    const out: { text: string; reason: string; warn?: boolean }[] = [];
    out.push({ text: 'Base()', reason: 'Constructor Cha luôn chạy trước.' });
    out.push({ text: 'Derived()', reason: 'Constructor Con chạy sau Cha.' });
    if (useBasePointer) {
      if (virtualMethod) {
        out.push({ text: 'Derived::show()', reason: 'Có `virtual` → Liên kết động theo đối tượng thật (Derived).' });
      } else {
        out.push({ text: 'Base::show()', reason: 'KHÔNG `virtual` → Liên kết tĩnh theo kiểu con trỏ (Base*).', warn: true });
      }
      if (virtualDtor) {
        out.push({ text: '~Derived()', reason: 'Có `virtual ~Base()` → gọi Destructor Con trước!' });
        out.push({ text: '~Base()', reason: 'Sau đó mới gọi Destructor Cha.' });
      } else {
        out.push({
          text: '~Base()',
          reason: 'NGUY HIỂM: Thiếu `virtual ~Base()` nên BỎ QUA `~Derived()` → Memory Leak!',
          warn: true,
        });
      }
    } else {
      out.push({ text: 'Derived::show()', reason: 'Gọi trực tiếp qua biến `Derived d` nên luôn gọi của Derived.' });
      out.push({ text: '~Derived()', reason: 'Hủy đối tượng cục bộ: Con trước...' });
      out.push({ text: '~Base()', reason: '...Cha sau.' });
    }
    return out;
  }, [virtualMethod, virtualDtor, useBasePointer]);

  const codePreview = `class Base {
public:
    Base() { cout << "Base() "; }
    ${virtualMethod ? 'virtual ' : ''}void show() { cout << "Base::show() "; }
    ${virtualDtor ? 'virtual ' : ''}~Base() { cout << "~Base() "; }
};
class Derived : public Base {
public:
    Derived() { cout << "Derived() "; }
    void show() { cout << "Derived::show() "; }
    ~Derived() { cout << "~Derived() "; }
};
int main() {
${useBasePointer ? '    Base *p = new Derived();\n    p->show();\n    delete p;' : '    Derived d;\n    d.show();\n    // tu dong huy khi ket thuc main()'}
}`;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <input
            type="checkbox"
            checked={virtualMethod}
            onChange={(e) => setVirtualMethod(e.target.checked)}
            className="mt-1 h-4 w-4 accent-violet-600"
          />
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">Gắn `virtual` cho `show()`</div>
            <div className="text-[11px] text-slate-500">Bật/tắt liên kết động (Đa hình)</div>
          </div>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <input
            type="checkbox"
            checked={virtualDtor}
            onChange={(e) => setVirtualDtor(e.target.checked)}
            className="mt-1 h-4 w-4 accent-violet-600"
          />
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">Gắn `virtual` cho `~Base()`</div>
            <div className="text-[11px] text-slate-500">Tránh rò rỉ bộ nhớ khi `delete p`</div>
          </div>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <input
            type="checkbox"
            checked={useBasePointer}
            onChange={(e) => setUseBasePointer(e.target.checked)}
            className="mt-1 h-4 w-4 accent-violet-600"
          />
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">Dùng con trỏ `Base *p`</div>
            <div className="text-[11px] text-slate-500">So sánh `Base* p = new Derived()` vs biến thường</div>
          </div>
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeBlock code={codePreview} title="virtual_simulator.cpp" />
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Thứ tự thực thi &amp; Kết quả in ra màn hình
            </div>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-emerald-400">
              {outputTokens.map((t) => t.text).join(' ')}
            </div>
            <div className="space-y-2 pt-1">
              {outputTokens.map((t, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2 rounded-lg px-3 py-2 text-xs ${
                    t.warn
                      ? 'bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200'
                      : 'bg-slate-50 text-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
                  }`}
                >
                  <span className="font-mono font-bold">{i + 1}. {t.text}</span>
                  <span className="text-slate-500 dark:text-slate-400">→ {t.reason}</span>
                </div>
              ))}
            </div>
          </div>
          {useBasePointer && !virtualDtor && (
            <div className="flex items-center gap-2 rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Bẫy Câu 1 đề UIT: Quên `virtual ~Base()` khiến `~Derived()` bị bỏ qua hoàn toàn!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- Giải tích: ODE Order 2 & Hessian Solver ----------------
function GiaiTichSolverTool() {
  const [p, setP] = useState(-3);
  const [q, setQ] = useState(2);
  const [alpha, setAlpha] = useState(1);
  const [deg, setDeg] = useState(1);

  const [hA, setHA] = useState(6);
  const [hB, setHB] = useState(-3);
  const [hC, setHC] = useState(6);

  const odeAnalysis = useMemo(() => {
    const disc = p * p - 4 * q;
    let charText = '';
    let y0 = '';
    let mult = 0;

    if (disc > 0) {
      const k1 = (-p - Math.sqrt(disc)) / 2;
      const k2 = (-p + Math.sqrt(disc)) / 2;
      const f1 = Number(k1.toFixed(3));
      const f2 = Number(k2.toFixed(3));
      charText = `2 nghiệm thực phân biệt: $k_1 = ${f1},\\; k_2 = ${f2}$`;
      y0 = `y_0 = C_1 e^{${f1}x} + C_2 e^{${f2}x}`;
      if (Math.abs(alpha - k1) < 1e-6 || Math.abs(alpha - k2) < 1e-6) mult = 1;
    } else if (Math.abs(disc) < 1e-9) {
      const k = Number((-p / 2).toFixed(3));
      charText = `Nghiệm kép: $k_1 = k_2 = ${k}$`;
      y0 = `y_0 = (C_1 + C_2 x)e^{${k}x}`;
      if (Math.abs(alpha - k) < 1e-6) mult = 2;
    } else {
      const re = Number((-p / 2).toFixed(3));
      const im = Number((Math.sqrt(-disc) / 2).toFixed(3));
      charText = `Nghiệm phức: $k = ${re} \\pm ${im}i$`;
      y0 = `y_0 = e^{${re}x}(C_1\\cos(${im}x) + C_2\\sin(${im}x))`;
      mult = 0;
    }

    const polyStr = deg === 0 ? 'A' : deg === 1 ? '(Ax + B)' : '(Ax^2 + Bx + C)';
    const xs = mult === 0 ? '' : mult === 1 ? 'x' : 'x^2';
    const expStr = alpha === 0 ? '' : alpha === 1 ? 'e^{x}' : `e^{${alpha}x}`;
    const yStar = `y^* = ${xs}${polyStr}${expStr}`;

    return { charText, y0, mult, yStar };
  }, [p, q, alpha, deg]);

  const hessianDelta = hA * hC - hB * hB;
  const hessianVerdict =
    hessianDelta > 0
      ? hA > 0
        ? { label: 'CỰC TIỂU (Local Minimum)', color: 'text-emerald-600 dark:text-emerald-400' }
        : { label: 'CỰC ĐẠI (Local Maximum)', color: 'text-blue-600 dark:text-sky-400' }
      : hessianDelta < 0
      ? { label: 'KHÔNG LÀ CỰC TRỊ (Điểm Yên Ngựa)', color: 'text-rose-600 dark:text-rose-400' }
      : { label: 'CHƯA KẾT LUẬN ĐƯỢC (Δ = 0)', color: 'text-amber-600 dark:text-amber-400' };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Calculator className="h-4 w-4 text-emerald-600" />
          <span>Nhận dạng PTVP Cấp 2 &amp; Độ bội s</span>
        </div>
        <div className="rounded-lg bg-slate-50 px-3 py-2 text-center dark:bg-slate-950">
          <MathFormula math={`y'' + (${p})y' + (${q})y = e^{${alpha}x} P_${deg}(x)`} />
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <label className="space-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Hệ số p</span>
            <input type="number" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-950" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Hệ số q</span>
            <input type="number" value={q} onChange={(e) => setQ(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-950" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Số mũ α</span>
            <input type="number" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-950" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Bậc n</span>
            <select value={deg} onChange={(e) => setDeg(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-950">
              <option value={0}>0 (Hằng số)</option>
              <option value={1}>1 (Ax + B)</option>
              <option value={2}>2 (Ax² + Bx + C)</option>
            </select>
          </label>
        </div>

        <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="text-slate-700 dark:text-slate-200">
            <RichText text={`**PT đặc trưng:** $k^2 + (${p})k + (${q}) = 0$ → ${odeAnalysis.charText}`} />
          </div>
          <MathFormula math={odeAnalysis.y0} display />
          <div className="flex items-center justify-between rounded-lg bg-white/80 px-3 py-2 dark:bg-slate-900/80">
            <span className="font-semibold text-emerald-700 dark:text-emerald-300">Độ bội cộng hưởng: s = {odeAnalysis.mult}</span>
            <span className="text-[11px] text-slate-500">
              {odeAnalysis.mult === 0 ? 'α không trùng nghiệm' : odeAnalysis.mult === 1 ? 'α trùng nghiệm ĐƠN!' : 'α trùng nghiệm KÉP!'}
            </span>
          </div>
          <MathFormula math={odeAnalysis.yStar} display />
        </div>
      </div>

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Sparkles className="h-4 w-4 text-emerald-600" />
          <span>Kiểm tra nhanh Cực trị Hàm 2 biến (Hessian)</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Nhập giá trị đạo hàm riêng cấp 2 tại điểm dừng M₀ để tính nhanh Δ = AC − B²:
        </p>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-400">A = f&apos;&apos;xx</span>
            <input type="number" value={hA} onChange={(e) => setHA(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-950" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-400">B = f&apos;&apos;xy</span>
            <input type="number" value={hB} onChange={(e) => setHB(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-950" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-400">C = f&apos;&apos;yy</span>
            <input type="number" value={hC} onChange={(e) => setHC(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-950" />
          </label>
        </div>

        <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <MathFormula math={`\\Delta = AC - B^2 = (${hA})(${hC}) - (${hB})^2 = ${hessianDelta}`} display />
          <div className={`text-center text-sm font-extrabold ${hessianVerdict.color}`}>→ {hessianVerdict.label}</div>
        </div>
      </div>
    </div>
  );
}

// ---------------- XSTK: Z/T Decision Tree + Regression Casio ----------------
function XSTKSolverTool() {
  const [target, setTarget] = useState<'mean' | 'prop'>('mean');
  const [knowSigma, setKnowSigma] = useState(false);
  const [nVal, setNVal] = useState(64);
  const [xbar, setXbar] = useState(96.5);
  const [sVal, setSVal] = useState(12);
  const [mu0, setMu0] = useState(100);
  const [conf, setConf] = useState<'90' | '95' | '99'>('95');

  const [regInput, setRegInput] = useState('2, 5.0\n4, 6.2\n6, 7.5\n8, 8.4\n10, 9.4');
  const [xPred, setXPred] = useState(7);

  const zMap = { '90': 1.645, '95': 1.96, '99': 2.576 };
  const zCrit = zMap[conf];

  const formulaDecision = useMemo(() => {
    if (target === 'prop') {
      return {
        dist: 'Phân phối Chuẩn Z',
        badge: 'Tỷ lệ p',
        ciFormula: 'f \\pm z_{\\alpha/2}\\sqrt{\\frac{f(1-f)}{n}}',
        testFormula: 'Z_{\\text{qs}} = \\frac{f - p_0}{\\sqrt{p_0(1-p_0)/n}}',
        note: 'Lưu ý: Kiểm định dùng p0 dưới mẫu số, Ước lượng dùng f!',
      };
    }
    if (knowSigma) {
      return {
        dist: 'Phân phối Chuẩn Z (Biết σ)',
        badge: 'Trung bình μ · Z-test',
        ciFormula: '\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}',
        testFormula: 'Z_{\\text{qs}} = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}',
        note: 'Đã biết phương sai tổng thể σ² nên luôn dùng Z với mọi cỡ mẫu n.',
      };
    }
    if (nVal >= 30) {
      return {
        dist: 'Phân phối Chuẩn Z (n ≥ 30, thay σ bằng s)',
        badge: 'Trung bình μ · Mẫu lớn',
        ciFormula: '\\bar{x} \\pm z_{\\alpha/2}\\frac{s}{\\sqrt{n}}',
        testFormula: 'Z_{\\text{qs}} = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}',
        note: 'Mẫu lớn n ≥ 30: xấp xỉ chuẩn, lấy sx từ Casio 580VN X.',
      };
    }
    return {
      dist: `Phân phối Student t bậc tự do df = ${Math.max(1, nVal - 1)}`,
      badge: 'Trung bình μ · Mẫu nhỏ n < 30',
      ciFormula: `\\bar{x} \\pm t_{\\alpha/2}^{(${Math.max(1, nVal - 1)})}\\frac{s}{\\sqrt{n}}`,
      testFormula: 'T_{\\text{qs}} = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}',
      note: 'BẪY KINH ĐIỂN: Chưa biết σ và n < 30 BẮT BUỘC tra bảng Student t^(n-1)!',
    };
  }, [target, knowSigma, nVal]);

  const meanCalc = useMemo(() => {
    const safeN = Math.max(1, nVal);
    const se = sVal / Math.sqrt(safeN);
    const eps = zCrit * se;
    const stat = se > 0 ? (xbar - mu0) / se : 0;
    return { low: (xbar - eps).toFixed(4), high: (xbar + eps).toFixed(4), eps: eps.toFixed(4), stat: stat.toFixed(4) };
  }, [nVal, sVal, xbar, mu0, zCrit]);

  const regResult = useMemo(() => {
    const pts = regInput
      .split('\n')
      .map((line) => line.trim().split(/[\s,;]+/).map(Number))
      .filter((arr) => arr.length >= 2 && !Number.isNaN(arr[0]) && !Number.isNaN(arr[1]));
    const n = pts.length;
    if (n < 2) return null;
    let sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    for (const [x, y] of pts) {
      sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y;
    }
    const denomX = n * sxx - sx * sx;
    const denomY = n * syy - sy * sy;
    if (denomX === 0) return null;
    const b = (n * sxy - sx * sy) / denomX;
    const a = sy / n - b * (sx / n);
    const r = denomY > 0 ? (n * sxy - sx * sy) / Math.sqrt(denomX * denomY) : 0;
    return { n, sx, sy, sxx, syy, sxy, a, b, r, yHat: a + b * xPred };
  }, [regInput, xPred]);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <CheckCircle2 className="h-4 w-4 text-amber-600" />
            <span>Cây Quyết Định Chọn Bảng Z / Student t</span>
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
            {formulaDecision.badge}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <button type="button" onClick={() => setTarget('mean')} className={`rounded-lg border px-3 py-2 font-semibold ${target === 'mean' ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'}`}>
            Trung bình (μ)
          </button>
          <button type="button" onClick={() => setTarget('prop')} className={`rounded-lg border px-3 py-2 font-semibold ${target === 'prop' ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'}`}>
            Tỷ lệ (p)
          </button>
        </div>

        {target === 'mean' && (
          <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
            <label className="flex items-center gap-2 rounded-lg border border-slate-200 p-2 dark:border-slate-800">
              <input type="checkbox" checked={knowSigma} onChange={(e) => setKnowSigma(e.target.checked)} className="accent-amber-600" />
              <span className="font-semibold">Biết σ tổng thể?</span>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-500">Cỡ mẫu n</span>
              <input type="number" min={2} value={nVal} onChange={(e) => setNVal(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-950" />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-500">Độ tin cậy</span>
              <select value={conf} onChange={(e) => setConf(e.target.value as '90' | '95' | '99')} className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-950">
                <option value="90">90% (z=1.645)</option>
                <option value="95">95% (z=1.96)</option>
                <option value="99">99% (z=2.576)</option>
              </select>
            </label>
          </div>
        )}

        <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs dark:border-amber-900/50 dark:bg-amber-950/20">
          <div className="font-bold text-amber-800 dark:text-amber-300">→ Dùng: {formulaDecision.dist}</div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg bg-white/80 p-2 text-center dark:bg-slate-900/80">
              <div className="mb-1 text-[10px] font-semibold uppercase text-slate-500">Ước lượng khoảng</div>
              <MathFormula math={formulaDecision.ciFormula} />
            </div>
            <div className="rounded-lg bg-white/80 p-2 text-center dark:bg-slate-900/80">
              <div className="mb-1 text-[10px] font-semibold uppercase text-slate-500">Tiêu chuẩn kiểm định</div>
              <MathFormula math={formulaDecision.testFormula} />
            </div>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">{formulaDecision.note}</p>
        </div>

        {target === 'mean' && (
          <div className="space-y-2 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
            <div className="grid grid-cols-3 gap-2">
              <label className="space-y-1">
                <span className="text-slate-500">x̄ mẫu</span>
                <input type="number" step="0.1" value={xbar} onChange={(e) => setXbar(Number(e.target.value))} className="w-full rounded border border-slate-300 px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-950" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-500">s (hoặc σ)</span>
                <input type="number" step="0.1" value={sVal} onChange={(e) => setSVal(Number(e.target.value))} className="w-full rounded border border-slate-300 px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-950" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-500">μ0 kiểm định</span>
                <input type="number" step="0.1" value={mu0} onChange={(e) => setMu0(Number(e.target.value))} className="w-full rounded border border-slate-300 px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-950" />
              </label>
            </div>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-emerald-400">
              <div>KTC {conf}% (Z): ({meanCalc.low} ; {meanCalc.high})  [ε = {meanCalc.eps}]</div>
              <div className="text-amber-300">Giá trị quan sát (Zqs/Tqs): {meanCalc.stat}</div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Calculator className="h-4 w-4 text-amber-600" />
          <span>Máy tính Hồi quy tuyến tính &amp; Casio fx-580VN X</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-1 text-xs sm:col-span-2">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Nhập các cặp (x, y) — mỗi dòng 1 cặp:</span>
            <textarea rows={5} value={regInput} onChange={(e) => setRegInput(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white p-2.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950" />
          </label>
          <label className="space-y-1 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Dự báo tại x0:</span>
            <input type="number" step="0.5" value={xPred} onChange={(e) => setXPred(Number(e.target.value))} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-950" />
            <div className="mt-2 rounded-lg bg-slate-50 p-2 text-[11px] text-slate-500 dark:bg-slate-950">
              <div className="font-bold text-slate-700 dark:text-slate-300">Casio 580VN X:</div>
              <code>MENU → 6 → 2</code><br />
              <code>OPTN → 3</code>
            </div>
          </label>
        </div>

        {regResult && (
          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
            <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-slate-600 dark:text-slate-300">
              <div>n = {regResult.n}</div>
              <div>Σx = {regResult.sx.toFixed(2)}</div>
              <div>Σy = {regResult.sy.toFixed(2)}</div>
              <div>Σx² = {regResult.sxx.toFixed(2)}</div>
              <div>Σy² = {regResult.syy.toFixed(2)}</div>
              <div>Σxy = {regResult.sxy.toFixed(2)}</div>
            </div>
            <div className="rounded-lg bg-white p-3 text-center dark:bg-slate-900">
              <MathFormula math={`\\hat{y} = ${regResult.a.toFixed(4)} ${regResult.b >= 0 ? '+' : ''} ${regResult.b.toFixed(4)}x \\qquad (r = ${regResult.r.toFixed(4)})`} />
            </div>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Dự báo tại x = {xPred}:</span>
              <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">ŷ = {regResult.yHat.toFixed(4)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SubjectTools({ subjectId }: { subjectId: SubjectId }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <ChevronRight className="h-4 w-4 text-blue-600" />
        <span>Công cụ tương tác kiểm tra nhanh kết quả &amp; luyện trực quan</span>
      </div>
      {subjectId === 'oop' && <OOPPolymorphismTool />}
      {subjectId === 'giai-tich' && <GiaiTichSolverTool />}
      {subjectId === 'xac-suat-thong-ke' && <XSTKSolverTool />}
    </div>
  );
}
