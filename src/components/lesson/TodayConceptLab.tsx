import React, { useEffect, useState } from 'react';
import { Box, Clock, Lightbulb, Music, Play, Plus, RotateCcw } from 'lucide-react';
import { LessonDetail } from '../../types/curriculum';
import { CharacterAvatar } from '../characters/CharacterAvatars';
import { SpeakButton } from '../common/SpeakButton';
import { FormattedText } from '../common/FormattedText';
import { soundFx } from '../../services/sound/webAudio';

interface TodayConceptLabProps {
  lesson: LessonDetail;
  stageId?: string;
}

export const TodayConceptLab: React.FC<TodayConceptLabProps> = ({ lesson, stageId }) => {
  // Week 1 state: Single concept — millis() keeps watching while delay() freezes
  const [monitorMode, setMonitorMode] = useState<'millis' | 'delay'>('millis');
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [p1Held, setP1Held] = useState(false);
  const [p2Held, setP2Held] = useState(false);
  const [labAlert, setLabAlert] = useState<string>(
    'اضغط "شغّل المراقبة" ثم حاول الضغط على زر أحد اللاعبين قبل انتهاء الـ 3 ثوانٍ.'
  );

  // Week 2 state: Arrays + Random + Loops (Memory sequence)
  const [memorySeq, setMemorySeq] = useState<number[]>([0, 1]);
  const [activeFlashIdx, setActiveFlashIdx] = useState<number | null>(null);

  // Week 3 state: Interactive Arduino Piano (Stage 1: 5 Buttons | Stage 2: Smart DJ Knob A0)
  const [activePianoNote, setActivePianoNote] = useState<number | null>(null);
  const [pianoMode, setPianoMode] = useState<'piano' | 'arcade'>('piano');
  const [djKnob, setDjKnob] = useState<number>(341); // map(341, 0, 1023, -100, 200) === 0
  const [isPlayingDemo, setIsPlayingDemo] = useState<boolean>(false);

  useEffect(() => {
    setIsMonitoring(false);
    setElapsedMs(0);
    setP1Held(false);
    setP2Held(false);
    setMemorySeq([0, 1]);
    setActiveFlashIdx(null);
    setActivePianoNote(null);
    setPianoMode('piano');
    setDjKnob(341);
    setIsPlayingDemo(false);
  }, [lesson.week, stageId]);

  useEffect(() => {
    if (!isMonitoring) return;
    const interval = window.setInterval(() => {
      setElapsedMs((prev) => {
        if (prev >= 3000) {
          setIsMonitoring(false);
          setLabAlert(
            monitorMode === 'delay'
              ? '⏰ انتهت 3 ثوانٍ: delay() جمّدت اللوحة تماماً ولم تشعر بأي ضغطة!'
              : '✅ انتهت 3000 ms بنجاح دون تسرّع — اللمبة تشتعل الآن!'
          );
          return 3000;
        }
        return prev + 100;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isMonitoring, monitorMode]);

  const handleStartTest = () => {
    soundFx.playClick();
    setElapsedMs(0);
    setP1Held(false);
    setP2Held(false);
    setIsMonitoring(true);
    setLabAlert(
      monitorMode === 'delay'
        ? '🧊 الآردوينو نائم داخل delay(3000)... اضغط على زر اللاعب 1 أو 2 وجرّب!'
        : '👀 ساعة millis() تراقب D2 و D3 في كل لحظة... جرّب الضغط قبل انتهاء الوقت!'
    );
  };

  const handleTestButton = (player: 1 | 2) => {
    soundFx.playClick();
    if (player === 1) setP1Held((v) => !v);
    else setP2Held((v) => !v);

    if (!isMonitoring) return;

    if (monitorMode === 'delay') {
      setLabAlert(`😴 ضغط اللاعب ${player} أثناء delay() لكن اللوحة نائمة ولم تكتشف التسرّع!`);
    } else {
      soundFx.playFalseStartBuzz();
      setIsMonitoring(false);
      setLabAlert(`🚨 كشفت millis() اللاعب ${player} فورياً عند ${elapsedMs} ms!`);
    }
  };

  // Week 1: Single Concept — millis() vs delay()
  if (lesson.week === 1) {
    return (
      <div className="max-w-3xl mx-auto rounded-3xl bg-white border border-slate-200/90 shadow-card p-5 sm:p-7 space-y-5 animate-lab-enter">
        {/* Compact Header + Small Avatar */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#6388D8]/12 flex items-center justify-center shrink-0">
              <CharacterAvatar character="brainy" size="sm" />
            </div>
            <div>
              <span className="text-[11px] font-black text-[#6388D8] block">مفهوم واحد واضح 💡</span>
              <h2 className="text-lg sm:text-xl font-black text-[#203447]">
                كيف يراقب الآردوينو اللاعبَين معاً بدون تجميد؟
              </h2>
            </div>
          </div>
          <SpeakButton
            compact
            text="يريد روبو مراقبة زر اللاعب الأول والثاني معاً. جرّب الفرق بين delay التي تجمّد اللوحة وساعة millis الذكية."
            labelAr="اسمع الفكرة"
          />
        </div>

        {/* Situation */}
        <p className="text-sm font-bold text-[#203447] bg-[#FAFAF6] p-3.5 rounded-2xl border border-slate-200/80">
          🎯 الموقف: يريد <span className="text-[#30A89A]">روبو</span> مراقبة زر اللاعب الأصفر (D2) وزر اللاعب الأحمر (D3) دون تجميد اللوحة، حتى تشتعل لمبة من يضغط أولاً!
        </p>

        {/* Interactive Experiment */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black text-[#203447] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#30A89A]" />
              <span>1. اختر الطريقة وجرّب الضغط أثناء الانتظار:</span>
            </span>
            <span className="px-2.5 py-1 rounded-xl bg-[#FAFAF6] border border-slate-200 font-mono text-xs font-black text-[#203447]">
              {elapsedMs} / 3000 ms
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#FAFAF6] border border-slate-200/80">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setMonitorMode('millis');
                setIsMonitoring(false);
                setElapsedMs(0);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-black transition-all ${
                monitorMode === 'millis' ? 'bg-[#30A89A] text-white shadow-sm' : 'text-[#203447]/70 hover:bg-white'
              }`}
            >
              ⏱️ ساعة millis()
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setMonitorMode('delay');
                setIsMonitoring(false);
                setElapsedMs(0);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-black transition-all ${
                monitorMode === 'delay' ? 'bg-[#F47C62] text-white shadow-sm' : 'text-[#203447]/70 hover:bg-white'
              }`}
            >
              🧊 أمر delay()
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleTestButton(1)}
              className={`p-3.5 rounded-2xl border text-right transition-all active:scale-95 ${
                p1Held
                  ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-sm'
                  : 'bg-[#FAFAF6] text-[#203447] border-amber-300 hover:border-amber-400'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-black">
                <span>زر اللاعب 1 الأصفر (D2)</span>
                <span className="font-mono px-2 py-0.5 rounded-lg bg-white/85 text-[#203447]">
                  {p1Held ? 'LOW' : 'HIGH'}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleTestButton(2)}
              className={`p-3.5 rounded-2xl border text-right transition-all active:scale-95 ${
                p2Held
                  ? 'bg-rose-500 text-white border-rose-600 shadow-sm'
                  : 'bg-[#FAFAF6] text-[#203447] border-rose-300 hover:border-rose-400'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-black">
                <span>زر اللاعب 2 الأحمر (D3)</span>
                <span className="font-mono px-2 py-0.5 rounded-lg bg-white/85 text-[#203447]">
                  {p2Held ? 'LOW' : 'HIGH'}
                </span>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleStartTest}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#30A89A] hover:bg-[#279185] text-white text-xs sm:text-sm font-black shadow-teal-glow transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isMonitoring ? 'إعادة التجربة' : 'شغّل المراقبة (3 ثوانٍ)'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setIsMonitoring(false);
                setElapsedMs(0);
                setP1Held(false);
                setP2Held(false);
                setLabAlert('اضغط "شغّل المراقبة" ثم حاول الضغط على زر أحد اللاعبين قبل انتهاء الـ 3 ثوانٍ.');
              }}
              className="p-2.5 rounded-xl bg-[#FAFAF6] hover:bg-slate-100 border border-slate-200 text-[#203447]"
              title="تصفير"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FFC857]/20 border border-[#FFC857] text-xs sm:text-sm font-bold text-[#203447]">
            {labAlert}
          </div>
        </div>

        {/* Conclusion */}
        <div className="p-3.5 rounded-2xl bg-[#30A89A]/10 border border-[#30A89A]/35 flex items-center gap-2.5 text-xs sm:text-sm font-black text-[#203447]">
          <Lightbulb className="w-4 h-4 text-[#30A89A] shrink-0" />
          <span>الاستنتاج: نستخدم millis() لأنها تحسب الوقت دون تجميد الأزرار!</span>
        </div>
      </div>
    );
  }

  // Week 2: Arrays + Random + Loops — Interactive 3-Color Memory Array Sequence
  if (lesson.week === 2) {
    const colorDefs = [
      { id: 0, label: 'أحمر 🔴', bg: 'bg-rose-500 text-white border-rose-600', tone: 330 },
      { id: 1, label: 'أخضر 🟢', bg: 'bg-emerald-500 text-white border-emerald-600', tone: 440 },
      { id: 2, label: 'أزرق 🔵', bg: 'bg-blue-500 text-white border-blue-600', tone: 554 },
    ];

    const playArraySequence = () => {
      soundFx.playClick();
      memorySeq.forEach((colorIdx, i) => {
        setTimeout(() => {
          setActiveFlashIdx(i);
          soundFx.playTone(colorDefs[colorIdx % 3].tone, 220, 'sine');
        }, i * 520);
        setTimeout(() => {
          setActiveFlashIdx(null);
        }, i * 520 + 360);
      });
    };

    const addRandomColor = () => {
      if (memorySeq.length >= 6) return;
      const next = Math.floor(Math.random() * 3);
      soundFx.playTone(colorDefs[next].tone, 140, 'sine');
      setMemorySeq((prev) => [...prev, next]);
    };

    return (
      <div className="max-w-3xl mx-auto rounded-3xl bg-white border border-slate-200/90 shadow-card p-5 sm:p-7 space-y-5 animate-lab-enter">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#6388D8]/12 flex items-center justify-center shrink-0">
              <CharacterAvatar character="brainy" size="sm" />
            </div>
            <div>
              <span className="text-[11px] font-black text-[#6388D8] block">مفهوم واضح 💡</span>
              <h2 className="text-lg sm:text-xl font-black text-[#203447]">كيف تحفظ المصفوفة (Array) تسلسل الألوان الـ 3؟</h2>
            </div>
          </div>
          <SpeakButton
            compact
            text="المصفوفة تحفظ ترتيب الأضواء الثلاثة في خانات مرقمة، والحلقة تعيد تشغيلها بالترتيب واحداً تلو الآخر!"
            labelAr="اسمع الفكرة"
          />
        </div>

        <p className="text-sm font-bold text-[#203447] bg-[#FAFAF6] p-3.5 rounded-2xl border border-slate-200/80">
          🎯 الموقف: يريد <span className="text-[#30A89A]">روبو</span> حفظ تسلسل الألوان الـ 3: (🔴 أحمر ← 🟢 أخضر ← 🔵 أزرق) ليتذكره ويتحقق من إجابات اللاعبين!
        </p>

        {/* Interactive Memory Array Visualizer */}
        <div className="rounded-2xl bg-[#FAFAF6] border border-slate-200/90 p-5 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-black text-[#6388D8] font-mono" dir="ltr">
            <Box className="w-3.5 h-3.5" />
            <span>int sequence[{memorySeq.length}] = {'{'}{memorySeq.map((n) => n % 3).join(', ')}{'}'};</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {memorySeq.map((colorIdx, idx) => {
              const def = colorDefs[colorIdx % 3] || colorDefs[0];
              const isFlashing = activeFlashIdx === idx;
              return (
                <div
                  key={idx}
                  className={`w-20 p-2.5 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${
                    isFlashing
                      ? `${def.bg} scale-110 shadow-lg ring-4 ring-amber-300`
                      : 'bg-white border-slate-200 text-[#203447]'
                  }`}
                >
                  <span className={`text-[10px] font-mono font-black ${isFlashing ? 'opacity-90' : 'text-slate-400'}`} dir="ltr">
                    [{idx}]
                  </span>
                  <span className="text-xs font-black">{def.label}</span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={playArraySequence}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#30A89A] text-white text-xs font-black shadow-sm"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>شغّل الحلقة (for loop)</span>
            </button>
            <button
              type="button"
              onClick={addRandomColor}
              disabled={memorySeq.length >= 6}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#6388D8] disabled:opacity-40 text-white text-xs font-black shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>أضف لوناً عشوائياً random(0,3)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setMemorySeq([0, 1, 2]);
                setActiveFlashIdx(null);
              }}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[#203447] text-xs font-black"
            >
              عرض الـ 3 ألوان
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#30A89A]/10 border border-[#30A89A]/35 flex items-center gap-2.5 text-xs sm:text-sm font-black text-[#203447]">
          <Lightbulb className="w-4 h-4 text-[#30A89A] shrink-0" />
          <span>الاستنتاج: المصفوفة تحفظ ترتيب الألوان الـ 3، والحلقة تعيد تشغيلها واحداً تلو الآخر!</span>
        </div>
      </div>
    );
  }

  // Week 3: Interactive Arduino 5-Button Piano (Stage 1) + Smart DJ Potentiometer Knob (Stage 2)
  if (lesson.week === 3) {
    const isDjStage = stageId === 'stage-2';
    const djShift = isDjStage ? Math.round((djKnob / 1023) * 300 - 100) : 0;
    const djDialAngle = Math.round((djKnob / 1023) * 270 - 135);

    const soundModes: {
      id: 'piano' | 'arcade';
      labelAr: string;
      wave: OscillatorType;
      multiplier: number;
      modeNum: number;
      formulaAr: string;
    }[] = [
      { id: 'piano', labelAr: '🎹 بيانو', wave: 'triangle', multiplier: 1, modeNum: 0, formulaAr: 'freq' },
      { id: 'arcade', labelAr: '👾 أركيد', wave: 'square', multiplier: 2, modeNum: 1, formulaAr: 'freq * 2' },
    ];

    const activeModeMeta = soundModes.find((m) => m.id === pianoMode) || soundModes[0];

    const pianoKeys = [
      {
        idx: 0,
        nameAr: 'دو',
        noteEn: 'Do',
        pin: 'D2',
        freq: 262,
        idleCls: 'bg-rose-50 border-rose-200 hover:border-rose-400 text-rose-700',
        activeCls: 'bg-rose-500 border-rose-600 text-white scale-95 shadow-lg',
      },
      {
        idx: 1,
        nameAr: 'ري',
        noteEn: 'Re',
        pin: 'D3',
        freq: 294,
        idleCls: 'bg-amber-50 border-amber-200 hover:border-amber-400 text-amber-700',
        activeCls: 'bg-amber-500 border-amber-600 text-white scale-95 shadow-lg',
      },
      {
        idx: 2,
        nameAr: 'مي',
        noteEn: 'Mi',
        pin: 'D4',
        freq: 330,
        idleCls: 'bg-emerald-50 border-emerald-200 hover:border-emerald-400 text-emerald-700',
        activeCls: 'bg-emerald-500 border-emerald-600 text-white scale-95 shadow-lg',
      },
      {
        idx: 3,
        nameAr: 'فا',
        noteEn: 'Fa',
        pin: 'D5',
        freq: 349,
        idleCls: 'bg-sky-50 border-sky-200 hover:border-sky-400 text-sky-700',
        activeCls: 'bg-sky-500 border-sky-600 text-white scale-95 shadow-lg',
      },
    ];

    const computeFreq = (baseFreq: number, modeOverride = activeModeMeta) =>
      Math.max(80, Math.round(baseFreq * modeOverride.multiplier + djShift));

    const triggerPianoNote = (idx: number, durationMs = 280, modeOverride = activeModeMeta) => {
      const note = pianoKeys[idx];
      if (!note) return;
      const outFreq = computeFreq(note.freq, modeOverride);
      setActivePianoNote(idx);
      soundFx.playTone(outFreq, durationMs, modeOverride.wave);
      window.setTimeout(() => {
        setActivePianoNote((curr) => (curr === idx ? null : curr));
      }, durationMs);
    };

    const toggleModeButton = () => {
      soundFx.playClick();
      setPianoMode((prev) => (prev === 'piano' ? 'arcade' : 'piano'));
    };

    const playDemoMelody = () => {
      if (isPlayingDemo) return;
      setIsPlayingDemo(true);
      const chosenMode = activeModeMeta;
      const melody = [0, 1, 2, 3, 2, 1, 0, 2, 0];
      melody.forEach((noteIdx, i) => {
        window.setTimeout(() => {
          triggerPianoNote(noteIdx, 240, chosenMode);
          if (i === melody.length - 1) {
            window.setTimeout(() => setIsPlayingDemo(false), 300);
          }
        }, i * 310);
      });
    };

    const currentNote = activePianoNote !== null ? pianoKeys[activePianoNote] : null;
    const currentOutFreq = currentNote ? computeFreq(currentNote.freq) : null;

    return (
      <div className="max-w-4xl mx-auto w-full rounded-3xl bg-sky-50/50 border-2 border-sky-100 p-5 sm:p-7 space-y-4 animate-lab-enter">
        {/* Top Live Command Bar + Demo Melody */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-sky-100">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center shrink-0">
              <Music className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-400">
                الوضع الحالي ({activeModeMeta.labelAr} • mode = {activeModeMeta.modeNum}):
              </div>
              <div className="font-mono text-xs sm:text-sm font-black text-slate-800 truncate" dir="ltr">
                {currentNote && currentOutFreq
                  ? isDjStage
                    ? `playDJ(${currentNote.freq}); // tone(9, ${currentOutFreq})`
                    : `play(${currentNote.freq}); // tone(9, ${currentOutFreq})`
                  : 'noTone(9); // اضغط على أي مفتاح للعزف'}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={isPlayingDemo}
            onClick={playDemoMelody}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 disabled:opacity-60 text-slate-900 text-xs sm:text-sm font-black transition-all shrink-0"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isPlayingDemo ? 'جاري العزف...' : isDjStage ? 'اعزف لحن الـ DJ 🎛️' : 'اعزف لحن صغير 🎵'}</span>
          </button>
        </div>

        {/* Stage 2 Only: Interactive DJ Potentiometer Knob (A0) */}
        {isDjStage && (
          <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-cyan-100 flex flex-col sm:flex-row items-center gap-4">
            {/* Rotating Visual DJ Dial */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative w-14 h-14 rounded-full bg-slate-800 border-4 border-cyan-400 shadow-sm flex items-center justify-center">
                <div
                  className="w-1.5 h-5 bg-amber-400 rounded-full origin-bottom -translate-y-2 transition-transform duration-75"
                  style={{ transform: `rotate(${djDialAngle}deg)` }}
                />
              </div>
              <div>
                <div className="text-xs font-black text-slate-800">مقبض الـ DJ (A0)</div>
                <div className="font-mono text-xs font-bold text-cyan-700" dir="ltr">
                  knob = {djKnob} → shift = {djShift >= 0 ? `+${djShift}` : djShift} Hz
                </div>
              </div>
            </div>

            {/* Smooth Analog Slider */}
            <div className="flex-1 w-full space-y-1">
              <input
                type="range"
                min={0}
                max={1023}
                value={djKnob}
                onChange={(e) => setDjKnob(Number(e.target.value))}
                aria-label="مقبض الـ DJ لتغيير حدة الصوت"
                className="w-full accent-cyan-500 cursor-pointer h-2.5"
              />
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                <span>صوت عميق (-100 Hz)</span>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setDjKnob(341);
                  }}
                  className="text-cyan-600 hover:underline font-black"
                >
                  إعادة للوسط (0)
                </button>
                <span>صوت حاد (+200 Hz)</span>
              </div>
            </div>
          </div>
        )}

        {/* All 5 Buttons in One Clean Row: 4 Note Keys (D2-D5) + 5th Mode Button (D6) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {pianoKeys.map((key) => {
            const isPressed = activePianoNote === key.idx;
            const displayFreq = computeFreq(key.freq);
            return (
              <button
                key={key.idx}
                type="button"
                onClick={() => triggerPianoNote(key.idx)}
                className={`h-36 sm:h-40 rounded-3xl border-2 border-b-[6px] p-3.5 flex flex-col items-center justify-between transition-all cursor-pointer select-none ${
                  isPressed ? key.activeCls : key.idleCls
                }`}
              >
                <span
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-mono font-black ${
                    isPressed ? 'bg-white/25 text-white' : 'bg-white text-slate-600'
                  }`}
                  dir="ltr"
                >
                  {key.pin}
                </span>

                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-black">{key.nameAr}</div>
                  <div className={`text-xs font-bold ${isPressed ? 'text-white/90' : 'opacity-70'}`}>
                    {key.noteEn}
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-xl text-xs font-mono font-black ${
                    isPressed ? 'bg-white/20 text-white' : 'bg-white/90 text-slate-700'
                  }`}
                  dir="ltr"
                >
                  {displayFreq} Hz
                </span>
              </button>
            );
          })}

          {/* 5th Button (D6): Mode Switcher */}
          <button
            type="button"
            onClick={toggleModeButton}
            className="col-span-2 sm:col-span-1 h-28 sm:h-40 rounded-3xl border-2 border-b-[6px] border-violet-300 hover:border-violet-500 bg-violet-600 hover:bg-violet-700 active:scale-95 text-white p-3.5 flex flex-col items-center justify-between transition-all cursor-pointer select-none shadow-sm"
          >
            <span className="px-2.5 py-0.5 rounded-lg text-xs font-mono font-black bg-white/20 text-white" dir="ltr">
              D6
            </span>

            <div className="text-center">
              <div className="text-lg sm:text-xl font-black">{activeModeMeta.labelAr}</div>
              <div className="text-[11px] font-bold text-violet-100">الزر الخامس</div>
            </div>

            <span className="px-2.5 py-1 rounded-xl text-[11px] font-black bg-white/20 text-white">
              بدّل الصوت 🎛️
            </span>
          </button>
        </div>

        {/* Simple Takeaway */}
        <div className="p-3.5 rounded-2xl bg-white border border-sky-100 flex items-center gap-2.5 text-xs sm:text-sm font-black text-slate-700">
          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            {isDjStage
              ? 'حرّك مقبض الـ DJ (A0) ثم اعزف النغمات — لاحظ كيف تتغير أرقام الهرتز ويصبح الصوت أعمق أو أحدّ!'
              : '4 أزرار للعزف (D2–D5) + الزر الخامس البنفسجي (D6) لتبديل الصوت بين البيانو والأركيد!'}
          </span>
        </div>
      </div>
    );
  }

  // Weeks 3-24: Focused Single Concept Card
  const mainSection = lesson.theory.sections[0];
  return (
    <div className="max-w-3xl mx-auto rounded-3xl bg-white border border-slate-200/90 shadow-card p-5 sm:p-7 space-y-5 animate-lab-enter">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#6388D8]/12 flex items-center justify-center shrink-0">
            <CharacterAvatar character="brainy" size="sm" />
          </div>
          <div>
            <span className="text-[11px] font-black text-[#6388D8] block">اكتشف الفكرة 💡</span>
            <h2 className="text-lg sm:text-xl font-black text-[#203447]">{lesson.theory.titleAr}</h2>
          </div>
        </div>
        <SpeakButton compact text={lesson.theory.summaryAr} labelAr="اسمع الفكرة" />
      </div>

      {mainSection && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFAF6] border border-slate-200/80 space-y-3">
          <h3 className="text-base font-black text-[#203447]">{mainSection.headingAr}</h3>
          <p className="text-sm text-slate-700 leading-relaxed font-medium">
            <FormattedText text={mainSection.contentAr} />
          </p>
        </div>
      )}

      <div className="p-3.5 rounded-2xl bg-[#30A89A]/10 border border-[#30A89A]/35 flex items-center gap-2.5 text-xs sm:text-sm font-black text-[#203447]">
        <Lightbulb className="w-4 h-4 text-[#30A89A] shrink-0" />
        <span>{mainSection?.noteAr || lesson.theory.summaryAr}</span>
      </div>
    </div>
  );
};
