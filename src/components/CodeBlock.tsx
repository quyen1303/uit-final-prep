'use client';

import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

const CPP_KEYWORDS = new Set([
  'int', 'double', 'float', 'long', 'char', 'bool', 'void', 'string', 'const',
  'static', 'struct', 'class', 'public', 'private', 'protected', 'virtual',
  'override', 'friend', 'return', 'if', 'else', 'switch', 'case', 'default',
  'break', 'continue', 'for', 'while', 'do', 'new', 'delete', 'nullptr', 'true',
  'false', 'using', 'namespace', 'std', 'auto', 'this', 'operator', 'vector',
  'istream', 'ostream', 'cin', 'cout', 'endl', 'getline', 'include',
]);

function highlightCppLine(line: string): React.ReactNode {
  // Handle single-line comments first
  const commentIdx = line.indexOf('//');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens = codePart.split(/(".*?"|'[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b|#include)/g);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (tok === '#include') {
          return <span key={i} className="text-fuchsia-400">{tok}</span>;
        }
        if ((tok.startsWith('"') && tok.endsWith('"')) || (tok.startsWith("'") && tok.endsWith("'"))) {
          return <span key={i} className="text-emerald-300">{tok}</span>;
        }
        if (/^\d+(?:\.\d+)?$/.test(tok)) {
          return <span key={i} className="text-amber-300">{tok}</span>;
        }
        if (CPP_KEYWORDS.has(tok)) {
          return <span key={i} className="font-medium text-sky-400">{tok}</span>;
        }
        return <span key={i} className="text-slate-100">{tok}</span>;
      })}
      {commentPart && <span className="italic text-slate-400">{commentPart}</span>}
    </>
  );
}

export function CodeBlock({
  code,
  language = 'C++17',
  title,
}: {
  code: string;
  language?: string;
  title?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const lines = code.trimEnd().split('\n');

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 px-3.5 py-2 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-sky-400" />
          <span className="font-mono font-medium text-slate-300">{title || language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Đã copy</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-3.5 text-[13px] leading-6">
        <pre className="font-mono">
          {lines.map((line, idx) => (
            <div key={idx} className="table-row">
              <span className="table-cell select-none pr-4 text-right text-slate-600">
                {idx + 1}
              </span>
              <span className="table-cell whitespace-pre">{highlightCppLine(line)}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
