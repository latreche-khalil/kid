import React, { useEffect, useState } from 'react';
import {
  Clock,
  CloudRain,
  Droplets,
  Music,
  Play,
  Plus,
  RotateCcw,
  Square,
  Sun,
} from 'lucide-react';
import { LessonDetail } from '../../types/curriculum';
import { FormattedText } from '../common/FormattedText';
import { soundFx } from '../../services/sound/webAudio';

interface TodayConceptLabProps {
  lesson: LessonDetail;
  stageId?: string;
}

export const TodayConceptLab: React.FC<TodayConceptLabProps> = ({ lesson, stageId }) => {
  // Week 1 state: millis() vs delay()
  const [monitorMode, setMonitorMode] = useState<'millis' | 'delay'>('millis');
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [p1Held, setP1Held] = useState(false);
  const [p2Held, setP2Held] = useState(false);
  const [labAlert, setLabAlert] = useState<string>(
    'اضغط "شغّل المراقبة" ثم حاول الضغط على زر أحد اللاعبين قبل انتهاء الـ 3 ثوانٍ.'
  );

  // Week 2 state: Arrays + Random + Loops (Memory sequence)
  const [memorySeq, setMemorySeq] = useState<number[]>([0, 1, 2]);
  const [activeFlashIdx, setActiveFlashIdx] = useState<number | null>(null);

  // Week 3 state: Interactive for-loop LED Chaser
  const [loopRunning, setLoopRunning] = useState<boolean>(false);
  const [loopIndex, setLoopIndex] = useState<number | null>(null);
  const [loopSpeedMs, setLoopSpeedMs] = useState<number>(300);

  // Week 4 state: Interactive Arduino Piano (Stage 1: 5 Buttons | Stage 2: Smart DJ Knob A0)
  const [activePianoNote, setActivePianoNote] = useState<number | null>(null);
  const [pianoMode, setPianoMode] = useState<'piano' | 'arcade'>('piano');
  const [djKnob, setDjKnob] = useState<number>(341);
  const [isPlayingDemo, setIsPlayingDemo] = useState<boolean>(false);

  // Week 5 state: Water Sensor (A0) + SG90 Servo Smart Rain Roof
  const [waterLevel, setWaterLevel] = useState<number>(0);

  useEffect(() => {
    setIsMonitoring(false);
    setElapsedMs(0);
    setP1Held(false);
    setP2Held(false);
    setMemorySeq([0, 1, 2]);
    setActiveFlashIdx(null);
    setLoopRunning(false);
    setLoopIndex(null);
    setLoopSpeedMs(300);
    setActivePianoNote(null);
    setPianoMode('piano');
    setDjKnob(341);
    setIsPlayingDemo(false);
    setWaterLevel(0);
  }, [lesson.week, stageId]);

  useEffect(() => {
    if (!isMonitoring) return;
    const interval = window.setInterval(() => {
      setElapsedMs((prev) => {
        if (prev >= 3000) {
          setIsMonitoring(false);
          setLabAlert(
            monitorMode === 'delay'
              ? 'انتهت 3 ثوانٍ: أمر delay() جمّد اللوحة تماماً ولم يشعر بأي ضغطة.'
              : 'انتهت 3000 ms بنجاح دون تسرّع — اللمبة تشتعل الآن.'
          );
          return 3000;
        }
        return prev + 100;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isMonitoring, monitorMode]);

  useEffect(() => {
    if (!loopRunning) return;
    let step = 0;
    setLoopIndex(0);
    soundFx.playTone(280, 70, 'sine');

    const timer = window.setInterval(() => {
      step = (step + 1) % 5;
      setLoopIndex(step);
      soundFx.playTone(280 + step * 55, 70, 'sine');
    }, loopSpeedMs);

    return () => window.clearInterval(timer);
  }, [loopRunning, loopSpeedMs]);

  const handleStartTest = () => {
    soundFx.playClick();
    setElapsedMs(0);
    setP1Held(false);
    setP2Held(false);
    setIsMonitoring(true);
    setLabAlert(
      monitorMode === 'delay'
        ? 'الآردوينو متجمّد داخل delay(3000)... جرّب الضغط على زر اللاعب 1 أو 2 الآن.'
        : 'ساعة millis() تراقب D2 و D3 في كل لحظة... جرّب الضغط قبل انتهاء الوقت.'
    );
  };

  const handleTestButton = (player: 1 | 2) => {
    soundFx.playClick();
    if (player === 1) setP1Held((v) => !v);
    else setP2Held((v) => !v);

    if (!isMonitoring) return;

    if (monitorMode === 'delay') {
      setLabAlert(`ضغط اللاعب ${player} أثناء delay() لكن اللوحة نائمة ولم تكتشف التسرّع.`);
    } else {
      soundFx.playFalseStartBuzz();
      setIsMonitoring(false);
      setLabAlert(`ممتاز: كشفت millis() تسرّع اللاعب ${player} فوراً عند ${elapsedMs} ms.`);
    }
  };

  // WEEK 1: millis() vs delay()
  if (lesson.week === 1) {
    const progressPct = Math.round((elapsedMs / 3000) * 100);

    return (
      <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="inline-flex p-0.5 rounded-md bg-[#F8F7F4] border border-slate-200">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setMonitorMode('millis');
                setIsMonitoring(false);
                setElapsedMs(0);
              }}
              className={`px-4 py-2 rounded text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                monitorMode === 'millis'
                  ? 'bg-[#0B2341] text-white'
                  : 'text-slate-600 hover:text-[#0B2341]'
              }`}
            >
              ساعة millis()
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setMonitorMode('delay');
                setIsMonitoring(false);
                setElapsedMs(0);
              }}
              className={`px-4 py-2 rounded text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                monitorMode === 'delay'
                  ? 'bg-[#0B2341] text-white'
                  : 'text-slate-600 hover:text-[#0B2341]'
              }`}
            >
              أمر delay()
            </button>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-sm font-black text-[#0B2341]" dir="ltr">
            <Clock className="w-4 h-4 text-[#C8941D]" />
            <span>{elapsedMs} / 3000 ms</span>
          </div>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className={`h-full transition-all duration-100 ${
              monitorMode === 'millis' ? 'bg-[#0B2341]' : 'bg-rose-500'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleTestButton(1)}
            className={`p-4 rounded-lg border text-right transition-colors cursor-pointer flex items-center justify-between ${
              p1Held
                ? 'bg-[#E0AE2C] text-[#0B2341] border-[#C8941D]'
                : 'bg-[#F8F7F4] text-[#0B2341] border-slate-200 hover:border-[#0B2341]'
            }`}
          >
            <span className="text-sm sm:text-base font-black">زر اللاعب 1 الأصفر (D2)</span>
            <span className="font-mono text-xs font-bold" dir="ltr">
              {p1Held ? 'LOW' : 'HIGH'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTestButton(2)}
            className={`p-4 rounded-lg border text-right transition-colors cursor-pointer flex items-center justify-between ${
              p2Held
                ? 'bg-rose-600 text-white border-rose-700'
                : 'bg-[#F8F7F4] text-[#0B2341] border-slate-200 hover:border-[#0B2341]'
            }`}
          >
            <span className="text-sm sm:text-base font-black">زر اللاعب 2 الأحمر (D3)</span>
            <span className="font-mono text-xs font-bold" dir="ltr">
              {p2Held ? 'LOW' : 'HIGH'}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleStartTest}
            className="inline-flex items-center gap-2 py-2.5 px-6 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-sm font-bold transition-colors cursor-pointer"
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
            className="p-2.5 rounded-md bg-[#F8F7F4] hover:bg-slate-200 border border-slate-200 text-[#0B2341] cursor-pointer"
            title="إعادة التعيين"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <p className="border-r-3 border-[#D4A024] pr-4 text-sm sm:text-base font-bold text-[#0B2341] leading-relaxed">
          {labAlert}
        </p>
      </div>
    );
  }

  // WEEK 2: Arrays Visualizer
  if (lesson.week === 2) {
    const colorDefs = [
      { id: 0, label: 'أحمر', dot: '#DC2626', activeBg: 'bg-rose-600 text-white border-rose-700', tone: 330 },
      { id: 1, label: 'أخضر', dot: '#059669', activeBg: 'bg-emerald-600 text-white border-emerald-700', tone: 440 },
      { id: 2, label: 'أزرق', dot: '#2563EB', activeBg: 'bg-blue-600 text-white border-blue-700', tone: 554 },
    ];

    const playArraySequence = () => {
      soundFx.playClick();
      memorySeq.forEach((colorIdx, i) => {
        window.setTimeout(() => {
          setActiveFlashIdx(i);
          soundFx.playTone(colorDefs[colorIdx % 3].tone, 220, 'sine');
        }, i * 520);
        window.setTimeout(() => {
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
      <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <code className="text-sm sm:text-base font-bold text-[#0B2341]">
            int sequence[{memorySeq.length}] = {'{'} {memorySeq.map((n) => n % 3).join(', ')} {'}'};
          </code>
          <span className="text-xs font-semibold text-slate-400">
            0 = أحمر • 1 = أخضر • 2 = أزرق
          </span>
        </div>

        <div className="py-4 flex flex-wrap items-center justify-center gap-3.5">
          {memorySeq.map((colorIdx, idx) => {
            const def = colorDefs[colorIdx % 3] || colorDefs[0];
            const isFlashing = activeFlashIdx === idx;
            return (
              <div
                key={idx}
                className={`w-24 py-4 px-3 rounded-lg border transition-all flex flex-col items-center gap-2 ${
                  isFlashing
                    ? `${def.activeBg} scale-105`
                    : 'bg-[#F8F7F4] border-slate-200 text-[#0B2341]'
                }`}
              >
                <span className={`text-xs font-mono font-bold ${isFlashing ? 'text-white/80' : 'text-slate-400'}`} dir="ltr">
                  [{idx}]
                </span>
                <span
                  className="w-5 h-5 rounded-full"
                  style={{ backgroundColor: isFlashing ? '#FFFFFF' : def.dot }}
                />
                <span className="text-xs font-black">{def.label}</span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={playArraySequence}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>شغّل الحلقة (for loop)</span>
          </button>
          <button
            type="button"
            onClick={addRandomColor}
            disabled={memorySeq.length >= 6}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#F8F7F4] hover:bg-slate-200 disabled:opacity-40 text-[#0B2341] border border-slate-200 text-sm font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>أضف لوناً عشوائياً</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setMemorySeq([0, 1, 2]);
              setActiveFlashIdx(null);
            }}
            className="px-4 py-2.5 rounded-md text-slate-500 hover:text-[#0B2341] text-sm font-bold cursor-pointer"
          >
            إعادة التعيين
          </button>
        </div>
      </div>
    );
  }

  // WEEK 3: Interactive `for` Loop LED Chaser Lab
  if (lesson.week === 3) {
    const ledColors = ['#DC2626', '#D97706', '#059669', '#2563EB', '#0B2341'];

    return (
      <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <code className="text-sm sm:text-base font-bold text-[#0B2341]">
            for (int i = 0; i &lt; 5; i++) {'{'} lightLED(i); delay({loopSpeedMs}); {'}'}
          </code>
          <span className="font-mono text-sm font-black text-[#C8941D]" dir="ltr">
            i = {loopIndex === null ? '-' : loopIndex}
          </span>
        </div>

        <div className="py-5 flex items-center justify-center gap-5 sm:gap-8">
          {ledColors.map((hex, idx) => {
            const isOn = loopIndex === idx;
            return (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-slate-200 transition-all duration-150 flex items-center justify-center"
                  style={{
                    backgroundColor: isOn ? hex : '#F1F5F9',
                    boxShadow: isOn ? `0 0 22px ${hex}` : 'none',
                    transform: isOn ? 'scale(1.12)' : 'scale(1)',
                  }}
                >
                  <span className={`font-mono text-xs font-black ${isOn ? 'text-white' : 'text-slate-400'}`}>
                    {idx}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-400" dir="ltr">
                  D{idx + 2}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setLoopRunning((v) => {
                if (v) setLoopIndex(null);
                return !v;
              });
            }}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md text-sm font-bold transition-colors shrink-0 cursor-pointer ${
              loopRunning
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-[#0B2341] hover:bg-[#13345D] text-white'
            }`}
          >
            {loopRunning ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>إيقاف الحلقة</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>تشغيل حلقة for</span>
              </>
            )}
          </button>

          <div className="flex-1 w-full flex items-center gap-4">
            <span className="text-xs font-bold text-slate-500 shrink-0">سرعة التكرار:</span>
            <input
              type="range"
              min={120}
              max={650}
              step={10}
              value={loopSpeedMs}
              onChange={(e) => setLoopSpeedMs(Number(e.target.value))}
              aria-label="سرعة تكرار الحلقة بالملي ثانية"
              className="flex-1 accent-[#0B2341] cursor-pointer"
            />
            <span className="font-mono text-xs font-black text-[#0B2341] w-16 text-left" dir="ltr">
              {loopSpeedMs} ms
            </span>
          </div>
        </div>
      </div>
    );
  }

  // WEEK 4: Interactive 5-Button Piano + Smart DJ Knob
  if (lesson.week === 4) {
    const isDjStage = stageId === 'stage-2';
    const djShift = isDjStage ? Math.round((djKnob / 1023) * 300 - 100) : 0;
    const djDialAngle = Math.round((djKnob / 1023) * 270 - 135);

    const activeModeMeta =
      pianoMode === 'piano'
        ? { wave: 'triangle' as OscillatorType, multiplier: 1 }
        : { wave: 'square' as OscillatorType, multiplier: 2 };

    const pianoKeys = [
      { idx: 0, nameAr: 'دو', noteEn: 'Do', pin: 'D2', freq: 262, dot: '#DC2626' },
      { idx: 1, nameAr: 'ري', noteEn: 'Re', pin: 'D3', freq: 294, dot: '#D97706' },
      { idx: 2, nameAr: 'مي', noteEn: 'Mi', pin: 'D4', freq: 330, dot: '#059669' },
      { idx: 3, nameAr: 'فا', noteEn: 'Fa', pin: 'D5', freq: 349, dot: '#2563EB' },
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
      <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="inline-flex items-center gap-2.5 min-w-0">
            <Music className="w-4 h-4 text-[#C8941D] shrink-0" />
            <code className="text-sm sm:text-base font-bold text-[#0B2341] truncate">
              {currentNote && currentOutFreq
                ? isDjStage
                  ? `playDJ(${currentNote.freq});  // ${currentOutFreq} Hz`
                  : `play(${currentNote.freq});  // ${currentOutFreq} Hz`
                : 'noTone(9);'}
            </code>
          </div>

          <button
            type="button"
            disabled={isPlayingDemo}
            onClick={playDemoMelody}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#F8F7F4] hover:bg-slate-200 border border-slate-200 disabled:opacity-50 text-[#0B2341] text-xs sm:text-sm font-bold transition-colors shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current text-[#C8941D]" />
            <span>{isPlayingDemo ? 'جاري العزف...' : 'تشغيل لحن تجريبي'}</span>
          </button>
        </div>

        {isDjStage && (
          <div className="p-4 rounded-lg bg-[#F8F7F4] border border-slate-200/80 flex flex-col sm:flex-row items-center gap-5">
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative w-12 h-12 rounded-full bg-white border-2 border-[#0B2341] flex items-center justify-center">
                <div
                  className="w-1 h-4 bg-[#D4A024] rounded-full origin-bottom -translate-y-1.5 transition-transform duration-75"
                  style={{ transform: `rotate(${djDialAngle}deg)` }}
                />
              </div>
              <div>
                <div className="text-xs font-black text-[#0B2341]">مقبض الـ DJ (A0)</div>
                <div className="font-mono text-xs font-bold text-[#C8941D]" dir="ltr">
                  {djKnob} ({djShift >= 0 ? `+${djShift}` : djShift} Hz)
                </div>
              </div>
            </div>

            <div className="flex-1 w-full space-y-1">
              <input
                type="range"
                min={0}
                max={1023}
                value={djKnob}
                onChange={(e) => setDjKnob(Number(e.target.value))}
                aria-label="مقبض الـ DJ لتغيير حدة الصوت"
                className="w-full accent-[#0B2341] cursor-pointer h-2"
              />
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                <span>أعمق (-100)</span>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setDjKnob(341);
                  }}
                  className="text-[#0B2341] hover:underline font-bold cursor-pointer"
                >
                  توسيط
                </button>
                <span>أحدّ (+200)</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {pianoKeys.map((key) => {
            const isPressed = activePianoNote === key.idx;
            const displayFreq = computeFreq(key.freq);
            return (
              <button
                key={key.idx}
                type="button"
                onClick={() => triggerPianoNote(key.idx)}
                className={`h-36 rounded-lg border p-4 flex flex-col items-center justify-between transition-all cursor-pointer select-none ${
                  isPressed
                    ? 'bg-[#0B2341] border-[#0B2341] text-white scale-[0.98]'
                    : 'bg-white border-slate-200 hover:border-[#0B2341] text-[#0B2341]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: isPressed ? '#E5B43B' : key.dot }}
                  />
                  <span
                    className={`text-xs font-mono font-bold ${
                      isPressed ? 'text-[#E5B43B]' : 'text-slate-400'
                    }`}
                    dir="ltr"
                  >
                    {key.pin}
                  </span>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-black">{key.nameAr}</div>
                  <div className={`text-xs font-medium ${isPressed ? 'text-white/70' : 'text-slate-400'}`}>
                    {key.noteEn}
                  </div>
                </div>

                <span
                  className={`text-xs font-mono font-bold ${
                    isPressed ? 'text-white' : 'text-slate-500'
                  }`}
                  dir="ltr"
                >
                  {displayFreq} Hz
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={toggleModeButton}
            className="col-span-2 sm:col-span-1 h-24 sm:h-36 rounded-lg border border-[#D4A024]/60 bg-[#FDF6E3]/70 hover:bg-[#FDF6E3] active:scale-[0.98] text-[#0B2341] p-4 flex flex-col items-center justify-between transition-all cursor-pointer select-none"
          >
            <span className="text-xs font-mono font-bold text-[#9A7214]" dir="ltr">
              D6
            </span>
            <div className="text-center">
              <div className="text-base font-black text-[#0B2341]">
                {pianoMode === 'piano' ? 'بيانو' : 'أركيد'}
              </div>
              <div className="text-[11px] font-semibold text-[#9A7214]">تبديل الصوت</div>
            </div>
            <span className="text-[11px] font-bold text-[#0B2341]">الزر 5</span>
          </button>
        </div>
      </div>
    );
  }

  // WEEK 5: Interactive Smart Rain Roof (Stage 1: Servo | Stage 2: Servo + Red LED + Buzzer)
  if (lesson.week === 5) {
    const isAlarmStage = stageId === 'stage-2';
    const threshold = 300;
    const isRaining = waterLevel > threshold;
    const servoAngle = isRaining ? 90 : 0;
    const wetPercent = Math.round((waterLevel / 1023) * 100);

    const updateWater = (nextVal: number) => {
      const wasWet = waterLevel > threshold;
      const nowWet = nextVal > threshold;
      setWaterLevel(nextVal);
      if (wasWet !== nowWet) {
        if (isAlarmStage && nowWet) {
          soundFx.playTone(1000, 200, 'square');
          window.setTimeout(() => soundFx.playTone(1000, 180, 'square'), 260);
        } else {
          soundFx.playTone(nowWet ? 520 : 360, 140, 'triangle');
        }
      }
    };

    return (
      <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 space-y-6">
        {/* Top Live Code Readout */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="inline-flex items-center gap-2.5 min-w-0">
            <Droplets className={`w-4 h-4 shrink-0 ${isRaining ? 'text-sky-600' : 'text-[#C8941D]'}`} />
            <code className="text-sm sm:text-base font-bold text-[#0B2341] truncate" dir="ltr">
              {isRaining
                ? isAlarmStage
                  ? 'roof.write(90); GREEN=LOW; RED=HIGH; tone(8, 1000);'
                  : `if (water > 300) roof.write(90);  // ${waterLevel}`
                : isAlarmStage
                ? 'roof.write(0); GREEN=HIGH; RED=LOW; noTone(8);'
                : `else roof.write(0);  // water = ${waterLevel}`}
            </code>
          </div>

          <span
            className={`px-3 py-1 rounded text-xs font-black ${
              isRaining
                ? isAlarmStage
                  ? 'bg-rose-600 text-white'
                  : 'bg-[#0B2341] text-[#E5B43B]'
                : isAlarmStage
                ? 'bg-emerald-600 text-white'
                : 'bg-[#F8F7F4] border border-slate-200 text-[#0B2341]'
            }`}
          >
            {isRaining
              ? isAlarmStage
                ? 'إنذار مطر • سيرفو 90° + أحمر + بازر'
                : 'مطر مكتشف • المظلة مغلقة (90°)'
              : isAlarmStage
              ? 'الجو جاف وآمن • أخضر D6 + المظلة مفتوحة (0°)'
              : 'الجو جاف • المظلة مفتوحة (0°)'}
          </span>
        </div>

        {/* Interactive Stage: Visual Clothesline House + Water Sensor Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* House & Animated Servo Roof SVG */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 overflow-hidden bg-[#F8F7F4]">
            <svg
              viewBox="0 0 380 225"
              className="w-full h-auto block"
              role="img"
              aria-label="نموذج مظلة المطر الذكية وحبل الغسيل"
            >
              {/* Sky backdrop */}
              <rect
                x="0"
                y="0"
                width="380"
                height="225"
                fill={isRaining ? '#EAF4FC' : '#FAF8F3'}
              />

              {/* Sun (when dry) OR Rain drops (when wet) */}
              {!isRaining ? (
                <g>
                  <circle cx="58" cy="44" r="18" fill="#E5B43B" />
                  <circle cx="58" cy="44" r="24" fill="#E5B43B" opacity="0.22" />
                </g>
              ) : (
                <g stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" opacity="0.75">
                  <line x1="78" y1="18" x2="72" y2="32" />
                  <line x1="125" y1="14" x2="119" y2="28" />
                  <line x1="175" y1="20" x2="169" y2="34" />
                  <line x1="224" y1="15" x2="218" y2="29" />
                  <line x1="274" y1="22" x2="268" y2="36" />
                  <line x1="102" y1="40" x2="96" y2="54" />
                  <line x1="152" y1="42" x2="146" y2="56" />
                  <line x1="202" y1="38" x2="196" y2="52" />
                  <line x1="252" y1="44" x2="246" y2="58" />
                </g>
              )}

              {/* Ground Base */}
              <rect x="30" y="194" width="320" height="12" rx="6" fill="#0B2341" />

              {/* House Frame Walls */}
              <rect x="74" y="84" width="12" height="110" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
              <rect x="274" y="84" width="12" height="110" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
              <rect x="86" y="114" width="188" height="80" fill="#FFFFFF" opacity="0.75" />

              {/* Clothesline String */}
              <line x1="86" y1="126" x2="274" y2="126" stroke="#9A7214" strokeWidth="2" />

              {/* Hanging Clothes Protected Inside */}
              <g>
                <path d="M112 126 L136 126 L142 136 L136 140 L134 136 L134 158 L114 158 L114 136 L112 140 L106 136 Z" fill="#E5B43B" stroke="#9A7214" strokeWidth="1.2" />
                <path d="M168 126 L192 126 L198 136 L192 140 L190 136 L190 160 L170 160 L170 136 L168 140 L162 136 Z" fill="#0B2341" />
                <path d="M224 126 L246 126 L248 162 L238 162 L235 144 L232 162 L222 162 Z" fill="#0284C7" />
              </g>

              {/* Rotating Smart Roof Arm attached to SG90 Servo Pivot at (280, 84) */}
              <g
                style={{
                  transformOrigin: '280px 84px',
                  transform: `rotate(${isRaining ? '0deg' : '74deg'})`,
                  transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <rect
                  x="68"
                  y="74"
                  width="216"
                  height="14"
                  rx="6"
                  fill="#0B2341"
                  stroke="#D4A024"
                  strokeWidth="2.5"
                />
              </g>

              {/* Blue SG90 Micro Servo Motor at Top-Right Pivot */}
              <rect x="272" y="72" width="24" height="32" rx="4" fill="#2563EB" stroke="#1E40AF" strokeWidth="1.5" />
              <circle cx="280" cy="84" r="6" fill="#FFFFFF" stroke="#0B2341" strokeWidth="2" />
              <text
                x="334"
                y="88"
                textAnchor="middle"
                fontFamily="Consolas, monospace"
                fontSize="11"
                fontWeight="800"
                fill="#0B2341"
              >
                SG90: {servoAngle}°
              </text>

              {/* Stage 2 Add-Ons: Green LED (D6), Red LED (D7) & Piezo Buzzer (D8) */}
              {isAlarmStage && (
                <g>
                  {/* Green LED (D6 — Dry & Safe) */}
                  {!isRaining && (
                    <circle cx="322" cy="112" r="16" fill="#10B981" opacity="0.28" />
                  )}
                  <circle
                    cx="322"
                    cy="112"
                    r="9"
                    fill={!isRaining ? '#10B981' : '#A7F3D0'}
                    stroke="#065F46"
                    strokeWidth="2"
                  />
                  <text
                    x="352"
                    y="116"
                    textAnchor="middle"
                    fontFamily="Consolas, monospace"
                    fontSize="10"
                    fontWeight="800"
                    fill={!isRaining ? '#059669' : '#64748B'}
                  >
                    D6
                  </text>

                  {/* Red LED (D7 — Rain Alert) */}
                  {isRaining && (
                    <circle cx="322" cy="144" r="16" fill="#EF4444" opacity="0.28" />
                  )}
                  <circle
                    cx="322"
                    cy="144"
                    r="9"
                    fill={isRaining ? '#EF4444' : '#FCA5A5'}
                    stroke="#991B1B"
                    strokeWidth="2"
                  />
                  <text
                    x="352"
                    y="148"
                    textAnchor="middle"
                    fontFamily="Consolas, monospace"
                    fontSize="10"
                    fontWeight="800"
                    fill={isRaining ? '#DC2626' : '#64748B'}
                  >
                    D7
                  </text>

                  {/* Piezo Buzzer (D8) */}
                  <circle
                    cx="322"
                    cy="176"
                    r="11"
                    fill="#0F172A"
                    stroke={isRaining ? '#7C3AED' : '#64748B'}
                    strokeWidth="2"
                  />
                  <circle cx="322" cy="176" r="3.5" fill={isRaining ? '#E5B43B' : '#94A3B8'} />
                  {isRaining && (
                    <g fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M 336 168 Q 342 176 336 184" />
                      <path d="M 341 164 Q 348 176 341 188" />
                    </g>
                  )}
                  <text
                    x="356"
                    y="180"
                    textAnchor="middle"
                    fontFamily="Consolas, monospace"
                    fontSize="10"
                    fontWeight="800"
                    fill={isRaining ? '#7C3AED' : '#64748B'}
                  >
                    D8
                  </text>
                </g>
              )}

              {/* Red Water Sensor Mounted on Left Wall */}
              <rect x="38" y="100" width="28" height="44" rx="4" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
              <g stroke="#FBBF24" strokeWidth="2">
                <line x1="44" y1="112" x2="60" y2="112" />
                <line x1="44" y1="120" x2="60" y2="120" />
                <line x1="44" y1="128" x2="60" y2="128" />
                <line x1="44" y1="136" x2="60" y2="136" />
              </g>
              {isRaining && (
                <circle cx="52" cy="124" r="6" fill="#38BDF8" opacity="0.85" />
              )}
              <text
                x="52"
                y="158"
                textAnchor="middle"
                fontFamily="Consolas, monospace"
                fontSize="10"
                fontWeight="800"
                fill="#B91C1C"
              >
                A0
              </text>
            </svg>
          </div>

          {/* Right Controls: Water Sensor Level + Presets + Stage 2 Output Status */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-lg bg-[#F8F7F4] border border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#526072]">قراءة حساس الماء (A0):</span>
                <span className="font-mono text-base font-black text-[#0B2341]" dir="ltr">
                  {waterLevel} / 1023
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={1023}
                step={5}
                value={waterLevel}
                onChange={(e) => updateWater(Number(e.target.value))}
                aria-label="مستوى الماء على حساس المطر"
                className="w-full accent-[#0B2341] cursor-pointer h-2"
              />

              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-slate-400">جاف (0)</span>
                <span className="text-[#C8941D] font-mono" dir="ltr">العتبة: 300</span>
                <span className="text-sky-600">ماء غزير (1023)</span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full transition-all duration-150 ${
                    isRaining ? 'bg-sky-500' : 'bg-[#D4A024]'
                  }`}
                  style={{ width: `${wetPercent}%` }}
                />
              </div>
            </div>

            {/* Stage 2 Live 4-Output Status Strip */}
            {isAlarmStage && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] font-black">
                <div
                  className={`py-2 px-1 rounded-md border ${
                    !isRaining
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  <div>أخضر D6</div>
                  <div className="font-mono mt-0.5" dir="ltr">{!isRaining ? 'HIGH' : 'LOW'}</div>
                </div>
                <div
                  className={`py-2 px-1 rounded-md border ${
                    isRaining
                      ? 'bg-rose-600 text-white border-rose-700'
                      : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  <div>أحمر D7</div>
                  <div className="font-mono mt-0.5" dir="ltr">{isRaining ? 'HIGH' : 'LOW'}</div>
                </div>
                <div
                  className={`py-2 px-1 rounded-md border ${
                    isRaining
                      ? 'bg-violet-600 text-white border-violet-700'
                      : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  <div>البازر D8</div>
                  <div className="font-mono mt-0.5" dir="ltr">{isRaining ? '1000Hz' : 'OFF'}</div>
                </div>
                <div
                  className={`py-2 px-1 rounded-md border ${
                    isRaining
                      ? 'bg-[#0B2341] text-[#E5B43B] border-[#0B2341]'
                      : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  <div>سيرفو D9</div>
                  <div className="font-mono mt-0.5" dir="ltr">{servoAngle}°</div>
                </div>
              </div>
            )}

            {/* 3 Quick Test Buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => updateWater(0)}
                className={`py-2.5 px-2 rounded-md border text-xs font-bold flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                  waterLevel === 0
                    ? 'bg-[#0B2341] text-white border-[#0B2341]'
                    : 'bg-white text-[#0B2341] border-slate-200 hover:border-[#0B2341]'
                }`}
              >
                <Sun className="w-4 h-4 text-[#E5B43B]" />
                <span>جاف (0)</span>
              </button>

              <button
                type="button"
                onClick={() => updateWater(480)}
                className={`py-2.5 px-2 rounded-md border text-xs font-bold flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                  waterLevel >= 301 && waterLevel < 700
                    ? 'bg-[#0B2341] text-white border-[#0B2341]'
                    : 'bg-white text-[#0B2341] border-slate-200 hover:border-[#0B2341]'
                }`}
              >
                <Droplets className="w-4 h-4 text-sky-500" />
                <span>قطرات (480)</span>
              </button>

              <button
                type="button"
                onClick={() => updateWater(850)}
                className={`py-2.5 px-2 rounded-md border text-xs font-bold flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                  waterLevel >= 700
                    ? 'bg-[#0B2341] text-white border-[#0B2341]'
                    : 'bg-white text-[#0B2341] border-slate-200 hover:border-[#0B2341]'
                }`}
              >
                <CloudRain className="w-4 h-4 text-sky-400" />
                <span>مطر غزير</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const mainSection = lesson.theory.sections[0];
  return (
    <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-4">
      <h2 className="text-xl font-black text-[#0B2341]">{lesson.theory.titleAr}</h2>
      {mainSection && (
        <p className="text-base text-[#526072] leading-[1.9] font-medium">
          <FormattedText text={mainSection.contentAr} />
        </p>
      )}
    </div>
  );
};
