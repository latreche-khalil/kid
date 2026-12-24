import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import { soundFx } from '../../services/sound/webAudio';

interface ArduinoCodeEditorProps {
  initialCode: string;
  fileName: string;
  onCodeChange?: (code: string) => void;
}

type TokenType =
  | 'comment'
  | 'string'
  | 'control'
  | 'type'
  | 'constant'
  | 'builtin'
  | 'number'
  | 'function'
  | 'plain';

interface Token {
  type: TokenType;
  value: string;
}

const CONTROL_WORDS = new Set([
  'if',
  'else',
  'for',
  'while',
  'do',
  'switch',
  'case',
  'break',
  'continue',
  'return',
]);

const TYPE_WORDS = new Set([
  'void',
  'int',
  'long',
  'unsigned',
  'const',
  'bool',
  'boolean',
  'byte',
  'char',
  'float',
  'double',
  'String',
  'Servo',
]);

const CONSTANT_WORDS = new Set([
  'HIGH',
  'LOW',
  'INPUT',
  'OUTPUT',
  'INPUT_PULLUP',
  'true',
  'false',
  'A0',
  'A1',
  'A2',
  'A3',
  'A4',
  'A5',
]);

const BUILTIN_WORDS = new Set([
  'setup',
  'loop',
  'pinMode',
  'digitalWrite',
  'digitalRead',
  'analogRead',
  'analogWrite',
  'tone',
  'noTone',
  'delay',
  'delayMicroseconds',
  'millis',
  'micros',
  'random',
  'randomSeed',
  'map',
  'constrain',
  'max',
  'min',
  'Serial',
  'begin',
  'print',
  'println',
  'attach',
  'write',
]);

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', value: line.slice(lastIndex, match.index) });
    }

    const val = match[0];
    let type: TokenType = 'plain';

    if (val.startsWith('//') || val.startsWith('/*')) {
      type = 'comment';
    } else if (val.startsWith('"') || val.startsWith("'")) {
      type = 'string';
    } else if (/^\d/.test(val)) {
      type = 'number';
    } else if (CONTROL_WORDS.has(val)) {
      type = 'control';
    } else if (TYPE_WORDS.has(val)) {
      type = 'type';
    } else if (CONSTANT_WORDS.has(val)) {
      type = 'constant';
    } else if (BUILTIN_WORDS.has(val)) {
      type = 'builtin';
    } else {
      // Check if followed by '(' -> user-defined function call/declaration
      const nextChar = line.slice(regex.lastIndex).trimStart()[0];
      if (nextChar === '(') {
        type = 'function';
      }
    }

    tokens.push({ type, value: val });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: 'plain', value: line.slice(lastIndex) });
  }

  return tokens;
}

const LIGHT_COLORS: Record<TokenType, string> = {
  comment: 'text-[#008000] italic',
  string: 'text-[#A31515]',
  control: 'text-[#AF00DB]',
  type: 'text-[#0000FF]',
  constant: 'text-[#0070C1] font-semibold',
  builtin: 'text-[#795E26]',
  function: 'text-[#795E26]',
  number: 'text-[#098658]',
  plain: 'text-[#1E293B]',
};

export const ArduinoCodeEditor: React.FC<ArduinoCodeEditorProps> = ({
  initialCode,
  fileName,
  onCodeChange,
}) => {
  const [code, setCode] = useState<string>(initialCode);
  const [copied, setCopied] = useState<boolean>(false);
  const [fontSizePx, setFontSizePx] = useState<number>(14);
  const [pinnedLine, setPinnedLine] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState<{ line: number; col: number }>({
    line: 1,
    col: 1,
  });

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const preRef = useRef<HTMLPreElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCode(initialCode);
    setPinnedLine(null);
    setCursorPos({ line: 1, col: 1 });
  }, [initialCode]);

  const lineHeightPx = Math.round(fontSizePx * 1.65);

  const lines = useMemo(() => code.split('\n'), [code]);
  const isModified = code !== initialCode;
  const palette = LIGHT_COLORS;

  const updateCursorFromTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    const before = el.value.slice(0, el.selectionStart);
    const split = before.split('\n');
    setCursorPos({
      line: split.length,
      col: split[split.length - 1].length + 1,
    });
  };

  const handleChange = (nextCode: string) => {
    setCode(nextCode);
    onCodeChange?.(nextCode);
    requestAnimationFrame(updateCursorFromTextarea);
  };

  const handleScroll = () => {
    const el = textareaRef.current;
    if (!el) return;
    if (preRef.current) {
      preRef.current.scrollTop = el.scrollTop;
      preRef.current.scrollLeft = el.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = el.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const updated = code.slice(0, start) + '  ' + code.slice(end);
      handleChange(updated);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
        updateCursorFromTextarea();
      });
    }
  };

  const handleCopy = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success('تم نسخ الكود بنجاح! الصقه الآن في Arduino IDE');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadIno = () => {
    soundFx.playClick();
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`تم تحميل ملف ${fileName} بنجاح!`);
  };

  const handleReset = () => {
    soundFx.playClick();
    setCode(initialCode);
    onCodeChange?.(initialCode);
    toast('تم استرجاع الكود الأصلي');
  };

  return (
    <div
      dir="ltr"
      className="rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col font-mono"
    >
      {/* VS Code Light+ Title & Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-slate-200 bg-[#F8F7F4] text-[#0B2341] select-none">
        <div className="flex items-center gap-3 min-w-0">
          {/* Window Dots */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>

          {/* Open File Tab */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-t-md text-xs font-bold border-t-2 border-t-[#D4A024] bg-white text-[#0B2341] truncate">
            <span className="text-[#C8941D] font-black text-[10px]">C++</span>
            <span className="truncate">{fileName}</span>
            {isModified && (
              <span
                className="w-2 h-2 rounded-full bg-[#D4A024] shrink-0"
                title="تم تعديل الكود"
              />
            )}
          </div>
        </div>

        {/* Editor Toolbar Actions: Projector Font Size + Reset + Download + Copy */}
        <div className="flex items-center gap-1.5 shrink-0" dir="rtl">
          <div className="inline-flex items-center rounded border border-slate-200 bg-white overflow-hidden text-[11px] font-sans font-bold">
            <button
              type="button"
              onClick={() => setFontSizePx((s) => Math.max(12, s - 2))}
              className="px-2 py-1 hover:bg-slate-100 text-[#0B2341] cursor-pointer"
              title="تصغير خط الكود"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSizePx((s) => Math.min(22, s + 2))}
              className="px-2 py-1 border-r border-slate-200 hover:bg-slate-100 text-[#0B2341] cursor-pointer"
              title="تكبير خط الكود للـ Projector"
            >
              A+
            </button>
          </div>

          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-sans font-bold bg-white hover:bg-slate-100 border border-slate-200 text-[#0B2341] transition-colors cursor-pointer"
              title="استرجاع الكود الأصلي"
            >
              <RotateCcw className="w-3 h-3" />
              <span>استرجاع</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleDownloadIno}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-[#0B2341] text-[11px] font-sans font-bold transition-colors cursor-pointer"
            title="تحميل ملف كود Arduino جاهز (.ino)"
          >
            <Download className="w-3.5 h-3.5 text-[#C8941D]" />
            <span className="hidden sm:inline">تحميل .ino</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#0B2341] hover:bg-[#13345D] text-white text-[11px] font-sans font-bold transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#E5B43B]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
          </button>
        </div>
      </div>

      {/* Editor Body: Clickable Line Gutter (for Projector Highlighting) + Live Editable Surface */}
      <div className="relative flex h-[360px] sm:h-[400px] overflow-hidden">
        {/* Line Numbers Gutter — Click any line number to spotlight it during class */}
        <div
          ref={gutterRef}
          className="w-12 py-4 pr-2.5 pl-1.5 text-right select-none overflow-hidden shrink-0 border-r bg-[#FAFAFA] border-slate-200 text-slate-400"
          style={{ fontSize: `${fontSizePx}px`, lineHeight: `${lineHeightPx}px` }}
        >
          {lines.map((_, i) => {
            const lineNum = i + 1;
            const isPinned = pinnedLine === lineNum;
            const isCurrent = cursorPos.line === lineNum;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setPinnedLine((curr) => (curr === lineNum ? null : lineNum));
                }}
                title="اضغط لتظليل هذا السطر أثناء الشرح"
                style={{ height: `${lineHeightPx}px` }}
                className={`block w-full text-right pr-1 rounded-sm cursor-pointer transition-colors ${
                  isPinned
                    ? 'bg-[#FDF6E3] text-[#9A7214] font-black'
                    : isCurrent
                    ? 'text-[#0B2341] font-bold'
                    : 'hover:text-[#0B2341]'
                }`}
              >
                {lineNum}
              </button>
            );
          })}
        </div>

        {/* Highlighted Pre + Transparent Editable Textarea Overlay */}
        <div className="relative flex-1 overflow-hidden">
          <pre
            ref={preRef}
            aria-hidden="true"
            className="absolute inset-0 m-0 p-4 whitespace-pre overflow-hidden pointer-events-none font-mono"
            style={{
              tabSize: 2,
              fontSize: `${fontSizePx}px`,
              lineHeight: `${lineHeightPx}px`,
            }}
          >
            {lines.map((line, lineIdx) => {
              const tokens = tokenizeLine(line);
              const lineNum = lineIdx + 1;
              const isPinned = pinnedLine === lineNum;
              const isCurrentLine = cursorPos.line === lineNum;
              return (
                <div
                  key={lineIdx}
                  style={{ height: `${lineHeightPx}px` }}
                  className={`-mx-4 px-4 transition-colors ${
                    isPinned
                      ? 'bg-[#FDF6E3] border-l-3 border-l-[#D4A024]'
                      : isCurrentLine
                      ? 'bg-slate-50'
                      : ''
                  }`}
                >
                  {tokens.length === 0 ? (
                    ' '
                  ) : (
                    tokens.map((tok, tIdx) => (
                      <span key={tIdx} className={palette[tok.type]}>
                        {tok.value}
                      </span>
                    ))
                  )}
                </div>
              );
            })}
          </pre>

          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => handleChange(e.target.value)}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            onClick={updateCursorFromTextarea}
            onKeyUp={updateCursorFromTextarea}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label="محرر كود الآردوينو"
            style={{
              tabSize: 2,
              fontSize: `${fontSizePx}px`,
              lineHeight: `${lineHeightPx}px`,
            }}
            className="absolute inset-0 w-full h-full m-0 p-4 whitespace-pre overflow-auto resize-none bg-transparent text-transparent caret-[#0B2341] font-mono outline-none selection:bg-[#D4A024]/25"
          />
        </div>
      </div>

      {/* Prestige Navy VS Code Status Bar */}
      <div className="flex items-center justify-between px-3.5 py-1.5 text-[11px] font-sans font-bold select-none bg-[#0B2341] text-white/90">
        <div className="flex items-center gap-3">
          <span className="text-[#E5B43B]">Arduino UNO R3</span>
          <span className="hidden sm:inline text-white/60">اضغط على رقم أي سطر لتظليله أثناء الشرح</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px]">
          {pinnedLine && <span className="text-[#E5B43B]">Highlight Ln {pinnedLine}</span>}
          <span>
            Ln {cursorPos.line}, Col {cursorPos.col}
          </span>
          <span>C++</span>
        </div>
      </div>
    </div>
  );
};
