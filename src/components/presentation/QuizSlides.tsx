import React from 'react';
import { ArrowLeft, Check, Play, RotateCcw, Star, X } from 'lucide-react';
import { LessonDetail, QuizQuestion } from '../../types/curriculum';
import { PresentationSlide } from './types';
import { FormattedText } from '../common/FormattedText';
import { CharacterAvatar } from '../characters/CharacterAvatars';

interface QuizSlidesProps {
  lesson: LessonDetail;
  slide: PresentationSlide;
  selectedOptions: Record<string, string>;
  bestSavedScore?: number;
  stageLabelAr?: string;
  nextStageLabelAr?: string;
  onNextStage?: () => void;
  onSelectOption: (question: QuizQuestion, optionId: string) => void;
  onStartQuiz: () => void;
  onNextSlide: () => void;
  onJumpToQuestion: (questionIndex: number) => void;
  onRetakeQuiz: () => void;
  onRestartLesson: () => void;
  onNextLesson?: () => void;
  onBackToMap: () => void;
}

const OPTION_LETTERS = ['أ', 'ب', 'ج', 'د'];

export const QuizSlides: React.FC<QuizSlidesProps> = ({
  lesson,
  slide,
  selectedOptions,
  bestSavedScore,
  stageLabelAr,
  nextStageLabelAr,
  onNextStage,
  onSelectOption,
  onStartQuiz,
  onNextSlide,
  onJumpToQuestion,
  onRetakeQuiz,
  onRestartLesson,
  onNextLesson,
  onBackToMap,
}) => {
  const totalQuestions = lesson.quiz.length;
  const correctCount = lesson.quiz.reduce((acc, q) => {
    const picked = selectedOptions[q.id];
    return acc + (q.options.some((o) => o.id === picked && o.isCorrect) ? 1 : 0);
  }, 0);
  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // 1. QUIZ WELCOME SLIDE — Bright, encouraging, zero stress
  if (slide.kind === 'quiz-intro') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 py-4 max-w-xl mx-auto">
        <span className="px-4 py-1.5 rounded-full bg-violet-100 text-violet-700 text-xs sm:text-sm font-black">
          ⭐ اختبار {stageLabelAr ? stageLabelAr : 'الحصة'}
        </span>

        <div className="w-32 h-32 rounded-[36px] bg-gradient-to-br from-violet-100 via-amber-50 to-sky-100 border-4 border-white shadow-soft flex items-center justify-center">
          <CharacterAvatar character="brainy" size="lg" expression="excited" />
        </div>

        <div className="space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-800">
            وقت التحدّي يا بطل! 🎯
          </h2>
          <p className="text-base sm:text-lg font-bold text-slate-500 leading-relaxed">
            لدينا {totalQuestions} أسئلة بسيطة، كل سؤال في شريحة لوحده مع توضيح فوري!
          </p>
        </div>

        {bestSavedScore !== undefined && (
          <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs sm:text-sm font-black">
            أفضل نتيجة سابقة لك: {bestSavedScore}%
          </span>
        )}

        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl bg-violet-600 hover:bg-violet-700 border-b-4 border-violet-800 active:border-b-0 active:translate-y-0.5 text-white font-black text-base sm:text-lg transition-all"
        >
          <Play className="w-5 h-5 fill-current" />
          <span>ابدأ الاختبار الآن!</span>
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
    );
  }

  // 2. SINGLE QUESTION SLIDE — Big, calm, focused PowerPoint question
  if (slide.kind === 'quiz-question' && slide.question) {
    const q = slide.question;
    const qIdx = slide.questionIndex ?? 0;
    const pickedId = selectedOptions[q.id];
    const isAnswered = Boolean(pickedId);
    const pickedOption = q.options.find((o) => o.id === pickedId);
    const isLastQuestion = qIdx === totalQuestions - 1;

    return (
      <div className="flex-1 flex flex-col justify-center gap-6 max-w-3xl mx-auto w-full">
        {/* Clean Question Pill */}
        <div className="flex items-center justify-between">
          <span className="px-4 py-1.5 rounded-full bg-violet-100 text-violet-700 text-xs sm:text-sm font-black">
            سؤال {qIdx + 1} من {totalQuestions}
          </span>
          <span className="text-xs sm:text-sm font-black text-amber-600">
            ⭐ {correctCount} إجابات صحيحة
          </span>
        </div>

        {/* Big Clear Question */}
        <h2 className="text-xl sm:text-3xl font-black text-slate-800 leading-snug">
          <FormattedText text={q.questionAr} />
        </h2>

        {/* Optional Bright Code Snippet */}
        {q.codeSnippet && (
          <pre
            dir="ltr"
            className="p-4 sm:p-5 rounded-2xl bg-sky-50/70 border-2 border-sky-100 font-mono text-xs sm:text-sm text-slate-800 overflow-x-auto leading-relaxed"
          >
            <code>{q.codeSnippet}</code>
          </pre>
        )}

        {/* Big Kid-Friendly Answer Buttons */}
        <div className="space-y-3">
          {q.options.map((opt, optIdx) => {
            const isSelected = pickedId === opt.id;
            let style =
              'bg-slate-50/70 border-slate-200 hover:border-violet-400 hover:bg-violet-50/40 text-slate-800';

            if (isAnswered) {
              if (opt.isCorrect) {
                style = 'bg-emerald-50 border-emerald-400 text-slate-900';
              } else if (isSelected && !opt.isCorrect) {
                style = 'bg-orange-50 border-orange-400 text-slate-900';
              } else {
                style = 'bg-white border-slate-100 text-slate-400';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectOption(q, opt.id)}
                className={`w-full text-right p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                } ${style}`}
              >
                <span
                  className={`w-10 h-10 rounded-xl font-black text-base flex items-center justify-center shrink-0 ${
                    isAnswered && opt.isCorrect
                      ? 'bg-emerald-500 text-white'
                      : isAnswered && isSelected && !opt.isCorrect
                      ? 'bg-orange-500 text-white'
                      : 'bg-white border-2 border-slate-200 text-violet-700'
                  }`}
                >
                  {isAnswered && opt.isCorrect ? (
                    <Check className="w-5 h-5" />
                  ) : isAnswered && isSelected && !opt.isCorrect ? (
                    <X className="w-5 h-5" />
                  ) : (
                    OPTION_LETTERS[optIdx] || optIdx + 1
                  )}
                </span>

                <span className="text-base sm:text-lg font-black leading-relaxed flex-1">
                  <FormattedText text={opt.textAr} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Calm Friendly Explanation */}
        {isAnswered && pickedOption && (
          <div
            className={`p-4 sm:p-5 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-lab-enter ${
              pickedOption.isCorrect
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="space-y-1">
              <div className="text-sm font-black text-slate-800">
                {pickedOption.isCorrect ? '🎉 أحسنت يا بطل!' : '💡 تذكّر هذه المعلومة:'}
              </div>
              <p className="text-sm font-bold text-slate-700 leading-relaxed">
                <FormattedText text={pickedOption.explanationAr} />
              </p>
            </div>

            <button
              type="button"
              onClick={onNextSlide}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-black shrink-0 transition-all"
            >
              <span>{isLastQuestion ? 'شاهد نتيجتك 🏆' : 'السؤال التالي'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // 3. JOYFUL RESULTS SLIDE — Stars, encouragement, clean actions
  const starsEarned = scorePercent >= 85 ? 3 : scorePercent >= 60 ? 2 : correctCount > 0 ? 1 : 0;

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 py-4 max-w-xl mx-auto">
      {/* 3 Big Friendly Stars */}
      <div className="flex items-center justify-center gap-3">
        {[1, 2, 3].map((s) => (
          <Star
            key={s}
            className={`w-12 h-12 sm:w-14 sm:h-14 transition-all ${
              s <= starsEarned
                ? 'text-amber-400 fill-amber-400 scale-110'
                : 'text-slate-200 fill-slate-100'
            }`}
          />
        ))}
      </div>

      <div className="space-y-2">
        <h2 className="text-3xl sm:text-4xl font-black text-slate-800">
          {scorePercent >= 80
            ? 'رائع جداً يا عبقري! 🎉'
            : scorePercent >= 60
            ? 'أحسنت يا بطل! 👏'
            : 'محاولة جميلة! جرّب مرة أخرى 💪'}
        </h2>
        <p className="text-lg sm:text-xl font-black text-violet-600">
          أجبت على {correctCount} من {totalQuestions} أسئلة بشكل صحيح ({scorePercent}%)
        </p>
      </div>

      {/* Simple Question Status Dots to Jump Back */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {lesson.quiz.map((q, idx) => {
          const picked = selectedOptions[q.id];
          const isRight = q.options.some((o) => o.id === picked && o.isCorrect);
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJumpToQuestion(idx)}
              className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-all ${
                !picked
                  ? 'bg-slate-50 border-slate-200 text-slate-500'
                  : isRight
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'bg-orange-50 border-orange-300 text-orange-700'
              }`}
            >
              <span>س{idx + 1}</span>
              {picked ? (
                isRight ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Simple Clear Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onRetakeQuiz}
          className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-violet-50 hover:bg-violet-100 text-violet-700 text-sm font-black transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span>أعد الاختبار</span>
        </button>

        <button
          type="button"
          onClick={onRestartLesson}
          className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-sm font-black transition-all"
        >
          <span>راجع الشرح</span>
        </button>

        {onNextStage && nextStageLabelAr ? (
          <button
            type="button"
            onClick={onNextStage}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 border-b-4 border-amber-600 text-slate-900 text-sm sm:text-base font-black transition-all"
          >
            <span>انتقل إلى {nextStageLabelAr}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : onNextLesson ? (
          <button
            type="button"
            onClick={onNextLesson}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-600 border-b-4 border-sky-700 text-white text-sm sm:text-base font-black transition-all"
          >
            <span>الحصة التالية</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 border-b-4 border-amber-600 text-slate-900 text-sm sm:text-base font-black transition-all"
          >
            <span>العودة للحصص</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
