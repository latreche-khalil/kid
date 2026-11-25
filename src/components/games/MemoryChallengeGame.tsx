import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Award, Brain, Play, RotateCcw, ShieldCheck, Sparkles, Trophy, Users, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../../services/sound/webAudio';

interface ColorPad {
  id: 0 | 1 | 2 | 3;
  nameAr: string;
  emoji: string;
  tone: number;
  baseClass: string;
  litClass: string;
  pillClass: string;
}

const COLOR_PADS: ColorPad[] = [
  {
    id: 0,
    nameAr: 'أحمر',
    emoji: '🔴',
    tone: 330,
    baseClass: 'bg-rose-500/85 hover:bg-rose-500 border-rose-600 text-white',
    litClass: 'bg-rose-400 border-yellow-200 text-white scale-105 ring-4 ring-rose-300 shadow-[0_0_28px_#EF4444]',
    pillClass: 'bg-rose-100 text-rose-800 border-rose-300',
  },
  {
    id: 1,
    nameAr: 'أخضر',
    emoji: '🟢',
    tone: 440,
    baseClass: 'bg-emerald-500/85 hover:bg-emerald-500 border-emerald-600 text-white',
    litClass: 'bg-emerald-400 border-yellow-200 text-white scale-105 ring-4 ring-emerald-300 shadow-[0_0_28px_#10B981]',
    pillClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
  {
    id: 2,
    nameAr: 'أزرق',
    emoji: '🔵',
    tone: 554,
    baseClass: 'bg-blue-500/85 hover:bg-blue-500 border-blue-600 text-white',
    litClass: 'bg-blue-400 border-yellow-200 text-white scale-105 ring-4 ring-blue-300 shadow-[0_0_28px_#3B82F6]',
    pillClass: 'bg-blue-100 text-blue-800 border-blue-300',
  },
  {
    id: 3,
    nameAr: 'أصفر',
    emoji: '🟡',
    tone: 659,
    baseClass: 'bg-amber-400/90 hover:bg-amber-400 border-amber-500 text-slate-950',
    litClass: 'bg-yellow-300 border-white text-slate-950 scale-105 ring-4 ring-amber-300 shadow-[0_0_28px_#FACC15]',
    pillClass: 'bg-amber-100 text-amber-900 border-amber-300',
  },
];

export const MemoryChallengeGame: React.FC = () => {
  const [playMode, setPlayMode] = useState<'solo' | 'duel'>('duel');
  const [phase, setPhase] = useState<
    'idle' | 'showing' | 'input' | 'second_chance_ready' | 'p2_ready' | 'lost' | 'celebrating' | 'match_over'
  >('idle');
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerStep, setPlayerStep] = useState<number>(0);
  const [litColor, setLitColor] = useState<number | null>(null);
  const [isSecondChance, setIsSecondChance] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>(
    'اضغط "ابدأ البطولة" وراقب ترتيب الألوان الأربعة ثم أعد الضغط بنفس الترتيب!'
  );

  // Competitive 2-Player Score & Blink Tracking
  const [activePlayer, setActivePlayer] = useState<1 | 2>(1);
  const [p1Score, setP1Score] = useState<number>(0);
  const [p2Score, setP2Score] = useState<number>(0);
  const [soloBest, setSoloBest] = useState<number>(0);

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const playSequence = useCallback(
    (seq: number[], rescueLabel?: string) => {
      clearAllTimers();
      setPhase('showing');
      setPlayerStep(0);
      setStatusMsg(rescueLabel || `👀 راقب التسلسل جيداً (المستوى ${seq.length})...`);

      seq.forEach((colorIdx, stepIdx) => {
        const startTimer = window.setTimeout(() => {
          setLitColor(colorIdx);
          soundFx.playTone(COLOR_PADS[colorIdx].tone, 240, 'sine');
        }, stepIdx * 600 + 250);

        const endTimer = window.setTimeout(() => {
          setLitColor(null);
        }, stepIdx * 600 + 500);

        timersRef.current.push(startTimer, endTimer);
      });

      const readyTimer = window.setTimeout(() => {
        setPhase('input');
        setStatusMsg(
          rescueLabel
            ? `⚡ فرصة الإنقاذ للاعب 2! أعد نفس التسلسل (${seq.length} ألوان) لربح نقطة إضافية!`
            : `🎮 دورك الآن! أعد الضغط على ${seq.length} ألوان بنفس الترتيب!`
        );
      }, seq.length * 600 + 360);

      timersRef.current.push(readyTimer);
    },
    [clearAllTimers]
  );

  const runScoreBlinkAndCelebrate = useCallback(
    (score1: number, score2: number) => {
      clearAllTimers();
      setPhase('celebrating');
      setStatusMsg(`✨ Arduino يومض بنقاط اللاعب 1 (${score1}) ثم نقاط اللاعب 2 (${score2})...`);

      let tOffset = 300;
      // Blink Red (color 0) for P1 score
      for (let i = 0; i < score1; i++) {
        const s = window.setTimeout(() => {
          setLitColor(0);
          soundFx.playTone(330, 140, 'sine');
        }, tOffset);
        const e = window.setTimeout(() => setLitColor(null), tOffset + 220);
        timersRef.current.push(s, e);
        tOffset += 380;
      }

      tOffset += 400;
      // Blink Blue (color 2) for P2 score
      for (let i = 0; i < score2; i++) {
        const s = window.setTimeout(() => {
          setLitColor(2);
          soundFx.playTone(554, 140, 'sine');
        }, tOffset);
        const e = window.setTimeout(() => setLitColor(null), tOffset + 220);
        timersRef.current.push(s, e);
        tOffset += 380;
      }

      // Winner lighting + celebratory fanfare
      const finishTimer = window.setTimeout(() => {
        const winnerColor = score1 >= score2 ? 0 : 2;
        setLitColor(winnerColor);
        setPhase('match_over');
        soundFx.playVictoryFanfare();
        confetti({ particleCount: 65, spread: 75, origin: { y: 0.7 } });

        if (score1 > score2) {
          setStatusMsg(`🏆 فاز اللاعب 1 بمجموع (${score1}) نقاط مقابل (${score2})! أضاء لون الفائز مع نغمة النصر!`);
        } else if (score2 > score1) {
          setStatusMsg(`🏆 فاز اللاعب 2 بمجموع (${score2}) نقاط مقابل (${score1})! أضاء لون الفائز مع نغمة النصر!`);
        } else {
          setStatusMsg(`🤝 تعادل مذهل (${score1} - ${score2})! كل بطل يستحق الكأس!`);
        }
      }, tOffset + 350);

      timersRef.current.push(finishTimer);
    },
    [clearAllTimers]
  );

  const startNewRun = (playerNum: 1 | 2 = activePlayer) => {
    soundFx.playClick();
    clearAllTimers();
    setIsSecondChance(false);
    const initialSeq = [Math.floor(Math.random() * 4)];
    setActivePlayer(playerNum);
    setSequence(initialSeq);
    playSequence(initialSeq);
  };

  const startSecondChanceAttempt = () => {
    soundFx.playClick();
    setIsSecondChance(true);
    setActivePlayer(2);
    playSequence(sequence, '⚡ فرصة الإنقاذ (Second Chance): شاهد نفس التسلسل مجدداً!');
  };

  const resetEntireMatch = () => {
    soundFx.playClick();
    clearAllTimers();
    setPhase('idle');
    setSequence([]);
    setPlayerStep(0);
    setLitColor(null);
    setIsSecondChance(false);
    setActivePlayer(1);
    setP1Score(0);
    setP2Score(0);
    setStatusMsg('تم البدء من جديد! اللاعب 1 يستعد لخوض البطولة.');
  };

  const handlePadClick = (colorIdx: 0 | 1 | 2 | 3) => {
    if (phase !== 'input') return;

    setLitColor(colorIdx);
    soundFx.playTone(COLOR_PADS[colorIdx].tone, 180, 'sine');
    const offTimer = window.setTimeout(() => setLitColor(null), 180);
    timersRef.current.push(offTimer);

    const expectedColor = sequence[playerStep];
    if (colorIdx !== expectedColor) {
      soundFx.playFalseStartBuzz();

      if (playMode === 'solo') {
        const completed = sequence.length - 1;
        if (completed > soloBest) setSoloBest(completed);
        setPhase('lost');
        setStatusMsg(`❌ أخطأت في المستوى ${sequence.length}! نقاطك: ${completed}.`);
        return;
      }

      // 2-Player Mode
      if (activePlayer === 1 && !isSecondChance) {
        // Player 1 missed -> Offer Second Chance to Player 2 on the EXACT same sequence!
        setPhase('second_chance_ready');
        setStatusMsg(
          `❌ أخطأ اللاعب 1 عند المستوى ${sequence.length}! ⚡ لدى اللاعب 2 الآن «فرصة الإنقاذ» لإعادة نفس التسلسل وكسب نقطة إضافية!`
        );
      } else if (isSecondChance) {
        // Player 2 missed the Second Chance -> Move to Player 2's normal turn from Level 1
        setIsSecondChance(false);
        setPhase('p2_ready');
        setStatusMsg(`انتهت فرصة الإنقاذ! والآن يبدأ اللاعب 2 دوره الكامل بنفس الصعوبة من المستوى 1!`);
      } else {
        // Player 2 missed during their normal turn -> Blink scores & Celebrate winner!
        runScoreBlinkAndCelebrate(p1Score, p2Score);
      }
      return;
    }

    // Correct press!
    const nextStep = playerStep + 1;
    if (nextStep === sequence.length) {
      soundFx.playSuccessChime();

      if (playMode === 'solo') {
        const completed = sequence.length;
        if (completed > soloBest) setSoloBest(completed);
        const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
        setSequence(nextSeq);
        setPhase('showing');
        setStatusMsg(`✅ رائع! اجتزت المستوى ${completed} (+1 نقطة) — إلى المستوى ${nextSeq.length}!`);
        const t = window.setTimeout(() => playSequence(nextSeq), 850);
        timersRef.current.push(t);
        return;
      }

      if (isSecondChance) {
        // Player 2 succeeded in Second Chance! +1 bonus point!
        const newP2 = p2Score + 1;
        setP2Score(newP2);
        setIsSecondChance(false);
        setPhase('p2_ready');
        setStatusMsg(
          `🎉 نجح اللاعب 2 في فرصة الإنقاذ وحصل على +1 نقطة إضافية! والآن يبدأ دوره الرسمي من المستوى 1!`
        );
        return;
      }

      // Regular level completed in 2-player mode (+1 point)
      if (activePlayer === 1) {
        setP1Score((s) => s + 1);
      } else {
        setP2Score((s) => s + 1);
      }

      const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
      setSequence(nextSeq);
      setPhase('showing');
      setStatusMsg(
        `✅ نقطة جديدة للاعب ${activePlayer}! ننتقل للمستوى ${nextSeq.length}...`
      );
      const t = window.setTimeout(() => playSequence(nextSeq), 850);
      timersRef.current.push(t);
    } else {
      setPlayerStep(nextStep);
    }
  };

  return (
    <div className="max-w-3xl mx-auto rounded-3xl bg-white border border-slate-200/90 shadow-card p-5 sm:p-7 space-y-5 animate-lab-enter">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#30A89A]/15 text-[#30A89A] flex items-center justify-center shrink-0">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-black text-[#30A89A] block">بطولة الأسبوع 2 — 4 ألوان 🏆</span>
            <h2 className="text-lg sm:text-xl font-black text-[#203447]">
              Memory Challenge — تحدّي الذاكرة وفرصة الإنقاذ
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-[#FAFAF6] p-1 rounded-2xl border border-slate-200">
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setPlayMode('duel');
              resetEntireMatch();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
              playMode === 'duel' ? 'bg-[#30A89A] text-white shadow-sm' : 'text-slate-600'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>بطولة طفلين 🏆</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setPlayMode('solo');
              resetEntireMatch();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
              playMode === 'solo' ? 'bg-[#6388D8] text-white shadow-sm' : 'text-slate-600'
            }`}
          >
            فردي
          </button>
        </div>
      </div>

      {/* Scoreboard */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
        {playMode === 'duel' ? (
          <>
            <div
              className={`p-3 rounded-2xl border transition-all ${
                activePlayer === 1 && phase !== 'match_over'
                  ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-200'
                  : 'bg-[#FAFAF6] border-slate-200'
              }`}
            >
              <span className="text-[11px] font-black text-rose-700 block">🔴 اللاعب 1 (نقاطه)</span>
              <span className="text-xl font-black text-[#203447] font-mono">{p1Score}</span>
            </div>
            <div
              className={`p-3 rounded-2xl border transition-all ${
                activePlayer === 2 && phase !== 'match_over'
                  ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-200'
                  : 'bg-[#FAFAF6] border-slate-200'
              }`}
            >
              <span className="text-[11px] font-black text-blue-700 block">🔵 اللاعب 2 (نقاطه)</span>
              <span className="text-xl font-black text-[#203447] font-mono">{p2Score}</span>
            </div>
          </>
        ) : (
          <div className="col-span-2 p-3 rounded-2xl bg-[#FAFAF6] border border-slate-200 flex items-center justify-center gap-3">
            <Trophy className="w-5 h-5 text-[#FFC857]" />
            <span className="text-sm font-black text-[#203447]">أعلى نتيجة: {soloBest} نقاط</span>
          </div>
        )}

        <div className="col-span-2 sm:col-span-1 p-3 rounded-2xl bg-[#30A89A]/10 border border-[#30A89A]/40 flex flex-col justify-center">
          <span className="text-[11px] font-black text-[#30A89A] block">طول التسلسل</span>
          <span className="text-xl font-black text-[#203447] font-mono">
            {sequence.length > 0 ? sequence.length : '-'}
          </span>
        </div>
      </div>

      {/* Status Banner */}
      <div
        className={`p-3.5 rounded-2xl border text-xs sm:text-sm font-black text-[#203447] text-center flex items-center justify-center gap-2 ${
          isSecondChance || phase === 'second_chance_ready'
            ? 'bg-[#FFC857]/25 border-[#FFC857]'
            : 'bg-[#FAFAF6] border-slate-200'
        }`}
      >
        <Volume2 className="w-4 h-4 text-[#30A89A] shrink-0" />
        <span>{statusMsg}</span>
      </div>

      {/* 4 Interactive Glowing Color Pads (Red, Green, Blue, Yellow) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {COLOR_PADS.map((pad) => {
          const isLit = litColor === pad.id;
          return (
            <button
              key={pad.id}
              type="button"
              onClick={() => handlePadClick(pad.id)}
              disabled={phase !== 'input'}
              className={`h-24 sm:h-28 rounded-3xl border-b-4 font-black text-sm sm:text-base transition-all flex flex-col items-center justify-center gap-1.5 select-none ${
                isLit ? pad.litClass : pad.baseClass
              } ${phase === 'input' ? 'cursor-pointer active:translate-y-0.5' : 'cursor-default opacity-95'}`}
            >
              <span className="text-3xl">{pad.emoji}</span>
              <span>{pad.nameAr}</span>
            </button>
          );
        })}
      </div>

      {/* Live Array State Visualization */}
      <div className="p-4 rounded-2xl bg-[#FAFAF6] border border-slate-200/80 space-y-2">
        <div className="flex items-center justify-between text-xs font-black text-[#203447]">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#6388D8]" />
            <span>مصفوفة الذاكرة (Array):</span>
          </span>
          <span className="font-mono text-[11px] text-[#6388D8]" dir="ltr">
            sequence[{sequence.length}]
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sequence.length === 0 ? (
            <span className="text-xs text-slate-400 font-bold">المصفوفة فارغة الآن — اضغط ابدأ البطولة!</span>
          ) : (
            sequence.map((colorIdx, i) => {
              const revealed =
                phase === 'lost' ||
                phase === 'match_over' ||
                phase === 'second_chance_ready' ||
                phase === 'p2_ready' ||
                i < playerStep;
              const pad = COLOR_PADS[colorIdx] || COLOR_PADS[0];
              return (
                <span
                  key={i}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-black border font-mono ${
                    revealed ? pad.pillClass : 'bg-white border-slate-200 text-slate-400'
                  }`}
                >
                  [{i}]: {revealed ? pad.emoji : '❓'}
                </span>
              );
            })
          )}
        </div>
      </div>

      {/* Game Action Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {phase === 'idle' && (
          <button
            type="button"
            onClick={() => startNewRun(1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#30A89A] hover:bg-[#279185] text-white font-black text-sm shadow-teal-glow transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{playMode === 'duel' ? 'ابدأ دور اللاعب 1 🏆' : 'ابدأ تحدّي الذاكرة'}</span>
          </button>
        )}

        {phase === 'second_chance_ready' && (
          <button
            type="button"
            onClick={startSecondChanceAttempt}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FFC857] hover:bg-[#f2b942] text-[#203447] font-black text-sm shadow-md transition-all animate-bounce"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>⚡ تشغيل فرصة الإنقاذ للاعب 2 (+1 نقطة)!</span>
          </button>
        )}

        {phase === 'p2_ready' && (
          <button
            type="button"
            onClick={() => startNewRun(2)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#6388D8] hover:bg-[#4f74c4] text-white font-black text-sm shadow-md transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>ابدأ الدور الرسمي للاعب 2! 🔁</span>
          </button>
        )}

        {((phase === 'lost' && playMode === 'solo') || phase === 'match_over') && (
          <button
            type="button"
            onClick={resetEntireMatch}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#30A89A] hover:bg-[#279185] text-white font-black text-sm shadow-teal-glow transition-all"
          >
            <Award className="w-4 h-4" />
            <span>بطولة جديدة 🏆</span>
          </button>
        )}

        {phase !== 'idle' && (
          <button
            type="button"
            onClick={resetEntireMatch}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-[#FAFAF6] hover:bg-slate-100 border border-slate-200 text-[#203447] text-xs font-black"
          >
            <RotateCcw className="w-4 h-4" />
            <span>تصفير</span>
          </button>
        )}
      </div>
    </div>
  );
};
