import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

/**
 * Safely strips decorative emojis using Unicode-aware regex (/u)
 * so UTF-16 surrogate pairs are never split into broken replacement diamonds.
 * Preserves explicit newline (\n) breaks for clean stacked classroom prose.
 */
export function stripEmojis(text: string): string {
  return text
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/[ \t]*\n[ \t]*/g, '\n')
    .trim();
}

function renderInlineTokens(line: string): React.ReactNode {
  const parts = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      const code = part.slice(1, -1).trim();
      return (
        <code
          key={index}
          dir="ltr"
          style={{ unicodeBidi: 'isolate' }}
          className="inline px-1.5 py-[1px] mx-0.5 rounded bg-[#F1F3F6] text-[#0B2341] font-mono text-[0.86em] font-semibold"
        >
          {code}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-black text-[#0B2341]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part.replace(/`/g, '')}</React.Fragment>;
  });
}

/**
 * Renders clean Arabic educational prose with subtle, well-aligned inline code tokens
 * (properly bidi-isolated so parentheses and punctuation never scramble in RTL)
 * and crisp stacked line breaks when text contains `\n`.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({ text, className = '' }) => {
  const cleaned = stripEmojis(text);

  if (cleaned.includes('\n')) {
    const lines = cleaned
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    return (
      <span className={`block space-y-1.5 ${className}`}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {renderInlineTokens(line)}
          </span>
        ))}
      </span>
    );
  }

  return <span className={className}>{renderInlineTokens(cleaned)}</span>;
};
