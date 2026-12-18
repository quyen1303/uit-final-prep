'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  math: string;
  display?: boolean;
  className?: string;
}

export function MathFormula({ math, display = false, className = '' }: MathBlockProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math, display]);

  if (display) {
    return (
      <div
        className={`my-2 overflow-x-auto py-1 text-center ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function renderInlineSegments(text: string, keyPrefix: string): React.ReactNode[] {
  // Tokenize $$...$$, $...$, `...`, **...**
  const regex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$|`[^`]+`|\*\*[^*]+\*\*)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith('$$') && token.endsWith('$$')) {
      parts.push(<MathFormula key={key} math={token.slice(2, -2).trim()} display />);
    } else if (token.startsWith('$') && token.endsWith('$')) {
      parts.push(<MathFormula key={key} math={token.slice(1, -1).trim()} />);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={key}
          className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.86em] font-medium text-blue-700 dark:bg-slate-800 dark:text-sky-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={key} className="font-semibold text-slate-900 dark:text-white">
          {renderInlineSegments(token.slice(2, -2), `${key}-b`)}
        </strong>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export function RichText({ text, className = '' }: { text: string; className?: string }) {
  const lines = text.split('\n');
  return (
    <div className={`space-y-1.5 leading-relaxed ${className}`}>
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith('- ')) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
              <div className="min-w-0 flex-1">{renderInlineSegments(trimmed.slice(2), `l-${i}`)}</div>
            </div>
          );
        }
        return (
          <div key={i} className="min-w-0">
            {renderInlineSegments(line, `p-${i}`)}
          </div>
        );
      })}
    </div>
  );
}
