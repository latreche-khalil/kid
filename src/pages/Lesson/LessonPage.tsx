import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getLessonByWeek } from '../../data/lessons';
import { QuizQuestion } from '../../types/curriculum';
import { buildLessonSlides } from '../../components/presentation/buildLessonSlides';
import { LessonSlides } from '../../components/presentation/LessonSlides';
import { QuizSlides } from '../../components/presentation/QuizSlides';
import { SlideOverviewModal } from '../../components/presentation/SlideOverviewModal';
import { SlidePart } from '../../components/presentation/types';
import { stripEmojis } from '../../components/common/FormattedText';
import { soundFx } from '../../services/sound/webAudio';
import { storageService } from '../../services/storage/localStorage';

interface LessonPageProps {
  weekNumber: number;
  initialPart?: SlidePart;
  onBackToMap: () => void;
  onSelectLesson?: (week: number, part?: SlidePart) => void;
  onProgressUpdated?: () => void;
}

const cleanLabel = (text: string) => stripEmojis(text);

/**
 * Deterministically shuffles each quiz question's options per attempt seed so
 * the correct answer is evenly spread across (أ / ب / ج) instead of always being first.
 */
function shuffleQuizQuestions(questions: QuizQuestion[], seed: number): QuizQuestion[] {
  return questions.map((q, qIdx) => {
    const opts = [...q.options];
    // Deterministic seeded Fisher-Yates shuffle
    let s = (seed * 2654435761 + (qIdx + 1) * 374761393 + q.id.length * 668265263) >>> 0;
    for (let i = opts.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return { ...q, options: opts };
  });
}

export const LessonPage: React.FC<LessonPageProps> = ({
  weekNumber,
  initialPart = 'lesson',
  onBackToMap,
  onSelectLesson,
  onProgressUpdated,
}) => {
  const baseLesson = useMemo(() => getLessonByWeek(weekNumber), [weekNumber]);
  const stages = baseLesson.stages;
  const [activeStageIdx, setActiveStageIdx] = useState<number>(() => {
    if (
      initialPart === 'quiz' &&
      baseLesson.stages &&
      baseLesson.stages.length > 1 &&
      baseLesson.stages[0].quiz.length === 0
    ) {
      const idxWithQuiz = baseLesson.stages.findIndex((st) => st.quiz.length > 0);
      return idxWithQuiz >= 0 ? idxWithQuiz : 0;
    }
    return 0;
  });

  useEffect(() => {
    if (
      initialPart === 'quiz' &&
      baseLesson.stages &&
      baseLesson.stages.length > 1 &&
      baseLesson.stages[0].quiz.length === 0
    ) {
      const idxWithQuiz = baseLesson.stages.findIndex((st) => st.quiz.length > 0);
      setActiveStageIdx(idxWithQuiz >= 0 ? idxWithQuiz : 0);
    } else {
      setActiveStageIdx(0);
    }
  }, [weekNumber, initialPart, baseLesson.stages]);

  const [quizAttemptSeed, setQuizAttemptSeed] = useState<number>(1);

  const activeStage =
    stages && stages.length > 0 ? stages[activeStageIdx] || stages[0] : undefined;

  const lesson = useMemo(() => {
    const merged = !activeStage
      ? baseLesson
      : {
          ...baseLesson,
          titleAr: activeStage.titleAr,
          missionNameAr: activeStage.missionNameAr,
          missionNameEn: activeStage.missionNameEn,
          arduinoRoleAr: activeStage.arduinoRoleAr,
          objectivesAr: activeStage.objectivesAr,
          conceptsAr: activeStage.conceptsAr,
          story: activeStage.story,
          theory: activeStage.theory,
          components: activeStage.components,
          circuit: activeStage.circuit,
          code: activeStage.code,
          quiz: activeStage.quiz,
        };
    return {
      ...merged,
      quiz: shuffleQuizQuestions(merged.quiz, quizAttemptSeed + merged.week * 13),
    };
  }, [baseLesson, activeStage, quizAttemptSeed]);

  const slides = useMemo(() => buildLessonSlides(lesson), [lesson]);

  const lessonSlides = useMemo(
    () => slides.filter((s) => s.part === 'lesson'),
    [slides]
  );
  const quizSlides = useMemo(
    () => slides.filter((s) => s.part === 'quiz'),
    [slides]
  );
  const quizStartIndex = lessonSlides.length;

  const [currentIdx, setCurrentIdx] = useState<number>(() =>
    initialPart === 'quiz' && quizSlides.length > 0 ? quizStartIndex : 0
  );
  const [transitionDir, setTransitionDir] = useState<'next' | 'prev'>('next');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLargeText, setIsLargeText] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const deckContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCurrentIdx(initialPart === 'quiz' && quizSlides.length > 0 ? quizStartIndex : 0);
    setTransitionDir('next');
    setSelectedOptions({});
    setIsQuizSubmitted(false);
    setIsOverviewOpen(false);
  }, [weekNumber, initialPart, quizStartIndex, quizSlides.length, activeStageIdx]);

  useEffect(() => {
    const onFsChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (fs) setIsSidebarOpen(false);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const currentSlide = slides[currentIdx] || slides[0];
  const isLessonPart = currentSlide.part === 'lesson';
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx < slides.length - 1;

  const goToSlide = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
      if (clamped === currentIdx) return;
      soundFx.playClick();
      setTransitionDir(clamped > currentIdx ? 'next' : 'prev');
      setCurrentIdx(clamped);
    },
    [currentIdx, slides.length]
  );

  const goNext = useCallback(() => {
    if (currentIdx < slides.length - 1) goToSlide(currentIdx + 1);
  }, [currentIdx, slides.length, goToSlide]);

  const goPrev = useCallback(() => {
    if (currentIdx > 0) goToSlide(currentIdx - 1);
  }, [currentIdx, goToSlide]);

  const toggleFullscreen = useCallback(async () => {
    soundFx.playClick();
    try {
      if (!document.fullscreenElement) {
        await deckContainerRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore browser fullscreen restrictions
    }
  }, []);

  const handleSelectOption = useCallback(
    (question: QuizQuestion, optionId: string) => {
      if (isQuizSubmitted) return;
      soundFx.playClick();
      setSelectedOptions((prev) => ({ ...prev, [question.id]: optionId }));
    },
    [isQuizSubmitted]
  );

  const handleSaveQuiz = useCallback(() => {
    if (lesson.quiz.length === 0) return;

    const correct = lesson.quiz.reduce((acc, q) => {
      const picked = selectedOptions[q.id];
      return acc + (q.options.some((o) => o.id === picked && o.isCorrect) ? 1 : 0);
    }, 0);
    const percent = Math.round((correct / lesson.quiz.length) * 100);

    setIsQuizSubmitted(true);

    const active = storageService.getActiveProfile();
    if (active) {
      storageService.recordQuizScore(active.id, lesson.week, percent);
      if (percent >= 60) {
        storageService.completeMission(active.id, lesson.week, lesson.xpReward, lesson.badgeId);
      }
      onProgressUpdated?.();
    }

    if (percent >= 60) {
      soundFx.playVictoryFanfare();
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.65 },
      });
    } else {
      soundFx.playClick();
    }

    setTransitionDir('next');
    setCurrentIdx(slides.length - 1);
  }, [lesson, selectedOptions, onProgressUpdated, slides.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape' && isOverviewOpen) {
        setIsOverviewOpen(false);
        return;
      }
      if (isOverviewOpen) return;

      if (e.key === 'ArrowLeft' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowRight' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setIsOverviewOpen((v) => !v);
      } else if (
        currentSlide.kind === 'quiz-question' &&
        currentSlide.question &&
        !isQuizSubmitted &&
        ['1', '2', '3', '4'].includes(e.key)
      ) {
        const opt = currentSlide.question.options[Number(e.key) - 1];
        if (opt) {
          e.preventDefault();
          handleSelectOption(currentSlide.question, opt.id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isOverviewOpen,
    goNext,
    goPrev,
    toggleFullscreen,
    currentSlide,
    isQuizSubmitted,
    handleSelectOption,
  ]);

  const progressPercent = Math.round(((currentIdx + 1) / slides.length) * 100);
  const activeProfile = storageService.getActiveProfile();
  const bestSavedScore = activeProfile?.progress?.quizScores?.[lesson.week];
  const monthLabelAr = `المستوى الأول • القسم ${lesson.month}`;

  return (
    <div
      ref={deckContainerRef}
      className={`min-h-screen w-full bg-white text-[#0B2341] flex flex-col ${
        isFullscreen ? 'fixed inset-0 z-50 overflow-y-auto' : ''
      }`}
    >
      {/* 1. CLEAN PRESTIGE NAVY TOP BAR (Minimal, Calm, Zero Clutter) */}
      <header className="sticky top-0 z-30 bg-[#0B2341] text-white">
        <div className="w-full px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Right: Back + Current Lesson Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                if (document.fullscreenElement) {
                  document.exitFullscreen().catch(() => {});
                }
                onBackToMap();
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs sm:text-sm font-bold text-white/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>الحصص</span>
            </button>

            <span className="h-4 w-px bg-white/15 shrink-0" />

            <div className="min-w-0 truncate flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#E5B43B] shrink-0">
                الحصة {lesson.week}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white truncate">
                {cleanLabel(lesson.missionNameAr)}
              </span>
            </div>
          </div>

          {/* Left: Stage Switcher (Only if 2 Stages) + Projector Toggle + Fullscreen */}
          <div className="flex items-center gap-2 shrink-0">
            {stages && stages.length > 1 && (
              <div
                className="inline-flex items-center p-0.5 rounded bg-white/10 text-xs font-bold"
                role="tablist"
                aria-label="مراحل الحصة"
              >
                {stages.map((st, idx) => {
                  const isActiveStage = idx === activeStageIdx;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      role="tab"
                      aria-selected={isActiveStage}
                      onClick={() => {
                        soundFx.playClick();
                        setActiveStageIdx(idx);
                        setCurrentIdx(0);
                        setSelectedOptions({});
                        setIsQuizSubmitted(false);
                      }}
                      className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                        isActiveStage
                          ? 'bg-[#E0AE2C] text-[#0B2341] font-black'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {cleanLabel(st.shortLabelAr)}
                    </button>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setIsLargeText((v) => !v);
              }}
              className={`px-2.5 py-1.5 rounded text-xs font-mono font-bold transition-colors cursor-pointer ${
                isLargeText
                  ? 'bg-[#E0AE2C] text-[#0B2341]'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
              title="تكبير خط الشريحة للعرض على الـ Projector"
            >
              {isLargeText ? 'A-' : 'A+'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setIsSidebarOpen((v) => !v);
              }}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-bold text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title={isSidebarOpen ? 'وضع العرض (إخفاء القائمة)' : 'إظهار فهرس الدرس'}
            >
              {isSidebarOpen ? (
                <>
                  <PanelRightClose className="w-4 h-4 text-[#E5B43B]" />
                  <span>وضع العرض</span>
                </>
              ) : (
                <>
                  <PanelRightOpen className="w-4 h-4 text-[#E5B43B]" />
                  <span>الفهرس</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="ملء الشاشة (F)"
              aria-label="ملء الشاشة"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Hairline 2px Gold Progress Bar */}
        <div className="h-[2.5px] w-full bg-white/10">
          <div
            className="h-full bg-[#D4A024] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* 2. TWO-ZONE BODY: Flush Right Lesson Outline Sidebar + Pure White Slide Stage */}
      <div className="flex-1 w-full flex">
        {/* Flush Right Lesson Outline Sidebar (Desktop) */}
        {isSidebarOpen && (
          <aside
            aria-label="خطوات الدرس"
            className="hidden lg:flex flex-col justify-between w-64 shrink-0 bg-[#F8F7F4] border-l border-slate-200/80 sticky top-[58px] h-[calc(100vh-58px)] overflow-y-auto"
          >
            <div className="py-5">
              {/* Part 1: Lesson Slides Outline */}
              <div className="px-5 pb-2 text-[10px] font-black tracking-[0.14em] text-[#9A7214] uppercase">
                الشرح التفاعلي
              </div>
              <nav className="space-y-0.5">
                {lessonSlides.map((s, idx) => {
                  const isActive = currentIdx === idx;
                  const isVisited = idx < currentIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`w-full px-5 py-2.5 flex items-center gap-3 text-right text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0B2341] font-black border-r-3 border-[#D4A024]'
                          : 'text-slate-600 hover:bg-white/70 hover:text-[#0B2341] font-semibold'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] w-4 shrink-0 ${
                          isActive
                            ? 'text-[#C8941D] font-black'
                            : isVisited
                            ? 'text-emerald-600'
                            : 'text-slate-400'
                        }`}
                      >
                        {isVisited ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          String(idx + 1).padStart(2, '0')
                        )}
                      </span>
                      <span className="truncate">{cleanLabel(s.shortLabelAr)}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Part 2: Quiz Outline (Only when current stage has quiz questions) */}
              {quizSlides.length > 0 ? (
                <>
                  <div className="px-5 pt-6 pb-2 text-[10px] font-black tracking-[0.14em] text-[#9A7214] uppercase border-t border-slate-200/70 mt-4">
                    الاختبار التفاعلي ({lesson.quiz.length} أسئلة)
                  </div>
                  <nav className="space-y-0.5">
                    {quizSlides.map((s, offset) => {
                      const slideIdx = quizStartIndex + offset;
                      const isActive = currentIdx === slideIdx;
                      const isAnswered = s.question ? Boolean(selectedOptions[s.question.id]) : false;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => goToSlide(slideIdx)}
                          className={`w-full px-5 py-2 flex items-center justify-between gap-2 text-right text-xs transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-white text-[#0B2341] font-black border-r-3 border-[#D4A024]'
                              : 'text-slate-600 hover:bg-white/70 hover:text-[#0B2341] font-semibold'
                          }`}
                        >
                          <span className="truncate">{cleanLabel(s.shortLabelAr)}</span>
                          {isAnswered && (
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </>
              ) : (
                stages &&
                activeStageIdx < stages.length - 1 && (
                  <div className="px-5 pt-5 mt-4 border-t border-slate-200/70">
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setActiveStageIdx((idx) => idx + 1);
                        setCurrentIdx(0);
                        setSelectedOptions({});
                        setIsQuizSubmitted(false);
                      }}
                      className="w-full py-2.5 px-3 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-xs font-bold transition-colors cursor-pointer text-center"
                    >
                      الانتقال إلى {cleanLabel(stages[activeStageIdx + 1].shortLabelAr)} ←
                    </button>
                  </div>
                )
              )}
            </div>

            {/* Quiet Previous / Next Lesson Links at Sidebar Bottom */}
            {onSelectLesson && (
              <div className="px-4 py-3 border-t border-slate-200/80 bg-[#F2F0EB]/60 flex items-center justify-between text-[11px] font-bold">
                <button
                  type="button"
                  disabled={lesson.week <= 1}
                  onClick={() => onSelectLesson(lesson.week - 1, 'lesson')}
                  className="text-slate-600 hover:text-[#0B2341] disabled:opacity-30 cursor-pointer"
                >
                  → حصة {Math.max(1, lesson.week - 1)}
                </button>
                <span className="text-slate-300">|</span>
                <button
                  type="button"
                  disabled={lesson.week >= 24}
                  onClick={() => onSelectLesson(lesson.week + 1, 'lesson')}
                  className="text-[#0B2341] hover:text-[#C8941D] disabled:opacity-30 cursor-pointer"
                >
                  حصة {Math.min(24, lesson.week + 1)} ←
                </button>
              </div>
            )}
          </aside>
        )}

        {/* Main Pure White Presentation Stage + Calm Footer */}
        <div className="flex-1 min-w-0 flex flex-col justify-between bg-white">
          <main
            aria-live="polite"
            className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-10 lg:px-12 py-6 sm:py-8 flex flex-col justify-center"
          >
            <div
              key={currentSlide.id}
              style={isLargeText ? { zoom: 1.12 } : undefined}
              className={`w-full ${
                transitionDir === 'next' ? 'animate-slide-next' : 'animate-slide-prev'
              }`}
            >
              {isLessonPart ? (
                <LessonSlides
                  lesson={lesson}
                  slide={currentSlide}
                  monthLabelAr={monthLabelAr}
                  stageId={activeStage?.id}
                  stageLabelAr={activeStage?.shortLabelAr}
                  stageFileName={activeStage?.fileName}
                  hasQuiz={quizSlides.length > 0}
                  nextStageLabelAr={
                    stages && activeStageIdx < stages.length - 1
                      ? stages[activeStageIdx + 1].shortLabelAr
                      : undefined
                  }
                  onNextStage={
                    stages && activeStageIdx < stages.length - 1
                      ? () => {
                          soundFx.playClick();
                          setActiveStageIdx((idx) => idx + 1);
                          setCurrentIdx(0);
                          setSelectedOptions({});
                          setIsQuizSubmitted(false);
                        }
                      : undefined
                  }
                  onStartPresentation={goNext}
                  onJumpToQuiz={() => goToSlide(quizStartIndex)}
                />
              ) : (
                <QuizSlides
                  lesson={lesson}
                  slide={currentSlide}
                  selectedOptions={selectedOptions}
                  isQuizSubmitted={isQuizSubmitted}
                  bestSavedScore={bestSavedScore}
                  stageLabelAr={activeStage?.shortLabelAr}
                  nextStageLabelAr={
                    stages && activeStageIdx < stages.length - 1
                      ? stages[activeStageIdx + 1].labelAr
                      : undefined
                  }
                  onNextStage={
                    stages && activeStageIdx < stages.length - 1
                      ? () => {
                          soundFx.playClick();
                          setActiveStageIdx((idx) => idx + 1);
                          setCurrentIdx(0);
                          setSelectedOptions({});
                          setIsQuizSubmitted(false);
                        }
                      : undefined
                  }
                  onSelectOption={handleSelectOption}
                  onSaveQuiz={handleSaveQuiz}
                  onStartQuiz={goNext}
                  onNextSlide={goNext}
                  onJumpToResults={() => goToSlide(slides.length - 1)}
                  onJumpToQuestion={(qIndex) => goToSlide(quizStartIndex + 1 + qIndex)}
                  onRetakeQuiz={() => {
                    soundFx.playClick();
                    setSelectedOptions({});
                    setIsQuizSubmitted(false);
                    setQuizAttemptSeed((s) => s + 1);
                    goToSlide(quizStartIndex + 1);
                  }}
                  onRestartLesson={() => goToSlide(0)}
                  onNextLesson={
                    lesson.week < 24 && onSelectLesson
                      ? () => {
                          soundFx.playClick();
                          onSelectLesson(lesson.week + 1, 'lesson');
                        }
                      : undefined
                  }
                  onBackToMap={onBackToMap}
                />
              )}
            </div>
          </main>

          {/* 3. ULTRA-CLEAN MINIMAL FOOTER (Just Prev • Step Count • Next) */}
          <footer className="border-t border-slate-100 bg-white">
            <div className="max-w-5xl mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={goPrev}
                disabled={!hasPrev}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-30 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
                <span>السابق</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setIsOverviewOpen(true);
                }}
                className="text-xs font-bold text-slate-400 hover:text-[#0B2341] transition-colors cursor-pointer"
                title="عرض كل الشرائح (G)"
              >
                {cleanLabel(currentSlide.shortLabelAr)} ({currentIdx + 1} / {slides.length})
              </button>

              {hasNext ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>التالي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : stages && activeStageIdx < stages.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setActiveStageIdx((idx) => idx + 1);
                    setCurrentIdx(0);
                    setSelectedOptions({});
                    setIsQuizSubmitted(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#E0AE2C] hover:bg-[#C9971A] text-[#0B2341] text-sm font-black transition-colors cursor-pointer"
                >
                  <span>{cleanLabel(stages[activeStageIdx + 1].shortLabelAr)}</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onBackToMap();
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#E0AE2C] hover:bg-[#C9971A] text-[#0B2341] text-sm font-black transition-colors cursor-pointer"
                >
                  <span>إنهاء الحصة</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </footer>
        </div>
      </div>

      <SlideOverviewModal
        isOpen={isOverviewOpen}
        slides={slides}
        currentIndex={currentIdx}
        answeredQuestionIds={selectedOptions}
        onSelectSlide={goToSlide}
        onClose={() => setIsOverviewOpen(false)}
      />
    </div>
  );
};
