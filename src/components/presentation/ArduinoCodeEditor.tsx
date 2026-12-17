import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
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
  const [cursorPos, setCursorPos] = useState<{ line: number; col: number }>({
    line: 1,
    col: 1,
  });

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const preRef = useRef<HTMLPreElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCode(initialCode);
    setCursorPos({ line: 1, col: 1 });
  }, [initialCode]);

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
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    soundFx.playClick();
    setCode(initialCode);
    onCodeChange?.(initialCode);
  };

  return (
    <div
      dir="ltr"
      className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-soft flex flex-col font-mono"
    >
      {/* VS Code Light+ Title & Tab Bar */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-slate-200 bg-[#F3F4F6] text-slate-700 select-none">
        <div className="flex items-center gap-3 min-w-0">
          {/* Window Dots */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
          </div>

          {/* Open File Tab */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-t-lg text-xs font-bold border-t-2 border-t-[#0EA5E9] bg-white text-slate-800 truncate">
            <span className="text-[#0EA5E9] font-black text-[10px]">C++</span>
            <span className="truncate">{fileName}</span>
            {isModified && (
              <span
                className="w-2 h-2 rounded-full bg-amber-400 shrink-0"
                title="تم تعديل الكود"
              />
            )}
          </div>
        </div>

        {/* Editor Toolbar Actions */}
        <div className="flex items-center gap-1.5 shrink-0" dir="rtl">
          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-sans font-bold bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors"
              title="استرجاع الكود الأصلي"
            >
              <RotateCcw className="w-3 h-3" />
              <span>استرجاع</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-[11px] font-sans font-black transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ!' : 'نسخ'}</span>
          </button>
        </div>
      </div>

      {/* Editor Body: Line Gutter + Live Editable Highlighted Surface */}
      <div className="relative flex h-[360px] sm:h-[390px] overflow-hidden">
        {/* Line Numbers Gutter */}
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-12 py-4 pr-3 pl-2 text-right text-[13px] leading-[22px] select-none overflow-hidden shrink-0 border-r bg-[#FAFAFA] border-slate-200 text-slate-400"
        >
          {lines.map((_, i) => (
            <div
              key={i}
              className={`h-[22px] ${
                cursorPos.line === i + 1 ? 'text-sky-600 font-bold' : ''
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* Highlighted Pre + Transparent Editable Textarea Overlay */}
        <div className="relative flex-1 overflow-hidden">
          <pre
            ref={preRef}
            aria-hidden="true"
            className="absolute inset-0 m-0 p-4 text-[13px] leading-[22px] whitespace-pre overflow-hidden pointer-events-none font-mono"
            style={{ tabSize: 2 }}
          >
            {lines.map((line, lineIdx) => {
              const tokens = tokenizeLine(line);
              const isCurrentLine = cursorPos.line === lineIdx + 1;
              return (
                <div
                  key={lineIdx}
                  className={`h-[22px] -mx-4 px-4 ${
                    isCurrentLine ? 'bg-sky-50/80' : ''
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
            style={{ tabSize: 2 }}
            className="absolute inset-0 w-full h-full m-0 p-4 text-[13px] leading-[22px] whitespace-pre overflow-auto resize-none bg-transparent text-transparent caret-slate-900 font-mono outline-none selection:bg-sky-500/25"
          />
        </div>
      </div>

      {/* Authentic VS Code Light+ Status Bar */}
      <div className="flex items-center justify-between px-3.5 py-1 text-[11px] font-sans font-bold select-none bg-[#0EA5E9] text-white">
        <div className="flex items-center gap-3">
          <span>⚡ Arduino UNO R3</span>
          <span className="hidden sm:inline opacity-90">Arduino C++ Extension</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span>
            Ln {cursorPos.line}, Col {cursorPos.col}
          </span>
          <span className="hidden sm:inline">UTF-8</span>
          <span>C++</span>
        </div>
      </div>
    </div>
  );
};
