import React from 'react';

interface MarkdownTextProps {
  text: string;
  className?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInlineMarkdown(escapedLine: string): string {
  const parts = escapedLine.split(/(`[^`\n]+`)/g);
  return parts
    .map((part) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
        const code = part.slice(1, -1);
        return `<code class="px-1 py-0.5 rounded bg-cyan-950/70 text-cyan-200 font-mono text-[0.9em]">${code}</code>`;
      }
      return part
        .replace(/\*\*(\S(?:[^\n]*?\S)?)\*\*/g, '<strong class="font-semibold">$1</strong>')
        .replace(/(^|[^*])\*(\S(?:[^*\n]*?\S)?)\*(?!\*)/g, '$1<em class="italic">$2</em>');
    })
    .join('');
}

function markdownToSafeHtml(raw: string): string {
  const normalized = raw.replace(/\r\n?/g, '\n').trim();
  if (!normalized) return '';

  const escaped = escapeHtml(normalized);
  const paragraphs = escaped.split(/\n{2,}/);

  return paragraphs
    .map((para) => {
      const formattedLines = para
        .split('\n')
        .map((line) => formatInlineMarkdown(line))
        .join('<br />');
      return `<p>${formattedLines}</p>`;
    })
    .join('');
}

export function MarkdownText({ text, className = 'space-y-2' }: MarkdownTextProps) {
  const safeHtml = markdownToSafeHtml(text || '');
  if (!safeHtml) return null;

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
