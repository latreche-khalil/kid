import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getLessonByWeek } from '../../data/lessons';
import { QuizQuestion } from '../../types/curriculum';
import { buildLessonSlides } from '../../components/presentation/buildLessonSlides';
import { LessonSlides } from '../../components/presentation/LessonSlides';
import { QuizSlides } from '../../components/presentation/QuizSlides';
import { SlideOverviewModal } from '../../components/presentation/SlideOverviewModal';
import { SlidePart } from '../../components/presentation/types';
import { soundFx } from '../../services/sound/webAudio';
import { storageService } from '../../services/storage/localStorage';

interface LessonPageProps {
  weekNumber: number;
  initialPart?: SlidePart;
  onBackToMap: () => void;
  onSelectLesson?: (week: number, part?: SlidePart) => void;
  onProgressUpdated?: () => void;
}

const MONTH_ORDINAL_AR = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];

export const LessonPage: React.FC<LessonPageProps> = ({
  weekNumber,
  initialPart = 'lesson',
  onBackToMap,
  onSelectLesson,
  onProgressUpdated,
}) => {
  const baseLesson = useMemo(() => getLessonByWeek(weekNumber), [weekNumber]);
  const stages = baseLesson.stages;
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  useEffect(() => {
    setActiveStageIdx(0);
  }, [weekNumber]);

  const activeStage = stages && stages.length > 0 ? stages[activeStageIdx] || stages[0] : undefined;

  const lesson = useMemo(() => {
    if (!activeStage) return baseLesson;
    return {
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
  }, [baseLesson, activeStage]);

  const slides = useMemo(() => buildLessonSlides(lesson), [lesson]);

  const lessonSlidesCount = useMemo(
    () => slides.filter((s) => s.part === 'lesson').length,
    [slides]
  );
  const quizStartIndex = lessonSlidesCount;

  const [currentIdx, setCurrentIdx] = useState<number>(() =>
    initialPart === 'quiz' ? quizStartIndex : 0
  );
  const [transitionDir, setTransitionDir] = useState<'next' | 'prev'>('next');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const deckContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCurrentIdx(initialPart === 'quiz' ? quizStartIndex : 0);
    setTransitionDir('next');
    setSelectedOptions({});
    setIsOverviewOpen(false);
    setHasCelebrated(false);
  }, [weekNumber, initialPart, quizStartIndex, activeStageIdx]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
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
      if (selectedOptions[question.id]) return;
      const chosen = question.options.find((o) => o.id === optionId);
      if (chosen?.isCorrect) {
        soundFx.playSuccessChime();
      } else {
        soundFx.playFalseStartBuzz();
      }
      setSelectedOptions((prev) => ({ ...prev, [question.id]: optionId }));
    },
    [selectedOptions]
  );

  useEffect(() => {
    if (currentSlide.kind !== 'quiz-results' || hasCelebrated) return;
    const answered = lesson.quiz.filter((q) => Boolean(selectedOptions[q.id])).length;
    if (answered === 0) return;

    const correct = lesson.quiz.reduce((acc, q) => {
      const picked = selectedOptions[q.id];
      return acc + (q.options.some((o) => o.id === picked && o.isCorrect) ? 1 : 0);
    }, 0);
    const percent = Math.round((correct / lesson.quiz.length) * 100);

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
        particleCount: 65,
        spread: 75,
        origin: { y: 0.62 },
      });
    }
    setHasCelebrated(true);
  }, [currentSlide.kind, hasCelebrated, lesson, selectedOptions, onProgressUpdated]);

  // Keyboard shortcuts (RTL-aware)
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
        !selectedOptions[currentSlide.question.id] &&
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
    selectedOptions,
    handleSelectOption,
  ]);

  const progressPercent = Math.round(((currentIdx + 1) / slides.length) * 100);
  const activeProfile = storageService.getActiveProfile();
  const bestSavedScore = activeProfile?.progress?.quizScores?.[lesson.week];
  const monthLabelAr = `الشهر ${MONTH_ORDINAL_AR[lesson.month] || lesson.month}`;

  return (
    <div
      ref={deckContainerRef}
      className={`min-h-screen w-full bg-kid-canvas flex flex-col justify-between ${
        isFullscreen ? 'fixed inset-0 z-50 overflow-y-auto' : ''
      }`}
    >
      {/* 1. Ultra-Clean Distraction-Free Top Bar */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-2 space-y-3">
        <div className="flex items-center justify-between gap-2">
          {/* Back */}
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              if (document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
              }
              onBackToMap();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white hover:bg-sky-50 text-slate-700 border border-slate-200/80 text-xs sm:text-sm font-black shadow-2xs transition-all"
          >
            <ArrowRight className="w-4 h-4 text-sky-500" />
            <span>الحصص</span>
          </button>

          {/* Simple 2-Half Switcher (الشرح | الاختبار) + Optional Stage Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {stages && stages.length > 1 && (
              <div
                className="inline-flex items-center p-1 rounded-2xl bg-amber-50 border border-amber-200/80 gap-1"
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
                        setHasCelebrated(false);
                      }}
                      className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-black transition-all ${
                        isActiveStage
                          ? 'bg-amber-400 text-slate-900 shadow-2xs'
                          : 'text-amber-800 hover:bg-white/70'
                      }`}
                    >
                      {st.shortLabelAr}
                    </button>
                  );
                })}
              </div>
            )}

            <div
              className="inline-flex items-center p-1 rounded-2xl bg-white border border-slate-200/80 shadow-2xs gap-1"
              role="tablist"
              aria-label="أقسام الحصة"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isLessonPart}
                onClick={() => goToSlide(0)}
                className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  isLessonPart
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>الشرح</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={!isLessonPart}
                onClick={() => goToSlide(quizStartIndex)}
                className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  !isLessonPart
                    ? 'bg-violet-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>الاختبار</span>
              </button>
            </div>
          </div>

          {/* Quiet Tools (Slide Counter + Grid + Fullscreen) */}
          <div className="flex items-center gap-1.5">
            <span className="hidden sm:inline-flex px-3 py-2 rounded-2xl bg-white border border-slate-200/80 text-xs font-black font-mono text-slate-500">
              {currentIdx + 1} / {slides.length}
            </span>

            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setIsOverviewOpen(true);
              }}
              className="w-9 h-9 rounded-2xl bg-white hover:bg-sky-50 border border-slate-200/80 text-slate-600 flex items-center justify-center transition-all"
              title="كل الشرائح"
              aria-label="كل الشرائح"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="w-9 h-9 rounded-2xl bg-white hover:bg-sky-50 border border-slate-200/80 text-slate-600 flex items-center justify-center transition-all"
              title="ملء الشاشة"
              aria-label="ملء الشاشة"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-orange-500" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Single Calm Progress Line */}
        <div className="h-2 w-full rounded-full bg-white border border-slate-200/70 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isLessonPart ? 'bg-sky-500' : 'bg-violet-600'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* 2. Big Bright Pure-White PowerPoint Slide Stage */}
      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-3 flex-1 flex flex-col justify-center">
        <section
          aria-live="polite"
          className={`w-full rounded-[32px] bg-white border-2 shadow-slide overflow-hidden flex flex-col ${
            isLessonPart ? 'border-sky-100' : 'border-violet-100'
          } ${isFullscreen ? 'min-h-[74vh]' : 'min-h-[540px]'}`}
        >
          <div
            key={currentSlide.id}
            className={`p-6 sm:p-10 lg:p-12 flex-1 flex flex-col ${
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
                onStartPresentation={goNext}
                onJumpToQuiz={() => goToSlide(quizStartIndex)}
              />
            ) : (
              <QuizSlides
                lesson={lesson}
                slide={currentSlide}
                selectedOptions={selectedOptions}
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
                        setHasCelebrated(false);
                      }
                    : undefined
                }
                onSelectOption={handleSelectOption}
                onStartQuiz={goNext}
                onNextSlide={goNext}
                onJumpToQuestion={(qIndex) => goToSlide(quizStartIndex + 1 + qIndex)}
                onRetakeQuiz={() => {
                  soundFx.playClick();
                  setSelectedOptions({});
                  setHasCelebrated(false);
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
        </section>
      </main>

      {/* 3. Simple Kid-Friendly Bottom Navigation */}
      <footer className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-5">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={!hasPrev}
            className="inline-flex items-center justify-center gap-1.5 px-5 sm:px-6 py-3 rounded-2xl bg-white hover:bg-slate-50 disabled:opacity-35 text-slate-700 border-2 border-slate-200 text-sm font-black transition-all"
          >
            <ChevronRight className="w-4 h-4 shrink-0" />
            <span>السابق</span>
          </button>

          {/* Quiet Minimal Progress Dots */}
          <div className="hidden md:flex items-center gap-1.5" aria-label="شرائح العرض">
            {slides.map((s, idx) => {
              const isActive = idx === currentIdx;
              const isDivider = idx === quizStartIndex;
              const isLessonDot = s.part === 'lesson';
              return (
                <React.Fragment key={s.id}>
                  {isDivider && <span className="w-2" aria-hidden="true" />}
                  <button
                    type="button"
                    onClick={() => goToSlide(idx)}
                    title={s.shortLabelAr}
                    aria-label={`شريحة ${idx + 1}: ${s.shortLabelAr}`}
                    className={`h-2.5 rounded-full transition-all ${
                      isActive
                        ? isLessonDot
                          ? 'w-7 bg-sky-500'
                          : 'w-7 bg-violet-600'
                        : isLessonDot
                        ? 'w-2.5 bg-sky-200 hover:bg-sky-300'
                        : 'w-2.5 bg-violet-200 hover:bg-violet-300'
                    }`}
                  />
                </React.Fragment>
              );
            })}
          </div>

          {hasNext ? (
            <button
              type="button"
              onClick={goNext}
              className={`inline-flex items-center justify-center gap-1.5 px-6 sm:px-8 py-3 rounded-2xl text-white text-sm font-black border-b-4 active:border-b-0 active:translate-y-0.5 transition-all ${
                slides[currentIdx + 1]?.part === 'quiz'
                  ? 'bg-violet-600 hover:bg-violet-700 border-violet-800'
                  : 'bg-sky-500 hover:bg-sky-600 border-sky-700'
              }`}
            >
              <span>التالي</span>
              <ChevronLeft className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onBackToMap();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-6 sm:px-8 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 border-b-4 border-amber-600 text-slate-900 text-sm font-black transition-all"
            >
              <span>إنهاء الحصة ⭐</span>
              <ChevronLeft className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      </footer>

      {/* Clean Slide Sorter Overlay */}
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
