import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Gift, RotateCcw, Save, Star, X } from 'lucide-react';
import { LessonDetail, QuizQuestion } from '../../types/curriculum';
import { PresentationSlide } from './types';
import { FormattedText, stripEmojis } from '../common/FormattedText';

interface QuizSlidesProps {
  lesson: LessonDetail;
  slide: PresentationSlide;
  selectedOptions: Record<string, string>;
  isQuizSubmitted: boolean;
  bestSavedScore?: number;
  stageLabelAr?: string;
  nextStageLabelAr?: string;
  onNextStage?: () => void;
  onSelectOption: (question: QuizQuestion, optionId: string) => void;
  onSaveQuiz: () => void;
  onStartQuiz: () => void;
  onNextSlide: () => void;
  onJumpToResults: () => void;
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
  isQuizSubmitted,
  bestSavedScore,
  stageLabelAr,
  nextStageLabelAr,
  onNextStage,
  onSelectOption,
  onSaveQuiz,
  onStartQuiz,
  onNextSlide,
  onJumpToResults,
  onJumpToQuestion,
  onRetakeQuiz,
  onRestartLesson,
  onNextLesson,
  onBackToMap,
}) => {
  const totalQuestions = lesson.quiz.length;
  const answeredCount = lesson.quiz.filter((q) => Boolean(selectedOptions[q.id])).length;
  const correctCount = lesson.quiz.reduce((acc, q) => {
    const picked = selectedOptions[q.id];
    return acc + (q.options.some((o) => o.id === picked && o.isCorrect) ? 1 : 0);
  }, 0);
  const scorePercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const level1Questions = lesson.quiz.filter((q) => q.level === 1);
  const level2Questions = lesson.quiz.filter((q) => q.level === 2);
  const hasLevels = level1Questions.length > 0 && level2Questions.length > 0;
  const level1Label = level1Questions[0]?.levelLabelAr || 'أساسيات Arduino';
  const level2Label = level2Questions[0]?.levelLabelAr || 'مشروع الحصة';
  const level1FirstIdx = lesson.quiz.findIndex((q) => q.level === 1);
  const level2FirstIdx = lesson.quiz.findIndex((q) => q.level === 2);

  const level1Correct = level1Questions.reduce((acc, q) => {
    const picked = selectedOptions[q.id];
    return acc + (q.options.some((o) => o.id === picked && o.isCorrect) ? 1 : 0);
  }, 0);
  const level2Correct = level2Questions.reduce((acc, q) => {
    const picked = selectedOptions[q.id];
    return acc + (q.options.some((o) => o.id === picked && o.isCorrect) ? 1 : 0);
  }, 0);

  // =========================================================================
  // 1. CALM QUIZ INTRO SLIDE
  // =========================================================================
  if (slide.kind === 'quiz-intro') {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6 py-6">
        <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
          الاختبار {stageLabelAr ? `• ${stripEmojis(stageLabelAr)}` : ''}
        </p>

        <h2 className="text-3xl sm:text-4xl font-black text-[#0B2341]">
          اختبر فهمك للدرس
        </h2>

        <p className="text-base sm:text-lg font-medium text-[#526072]">
          {hasLevels
            ? `${totalQuestions} سؤالاً مقسّمة إلى مستويين — أجب ثم اضغط "حفظ" لعرض النتيجة.`
            : `${totalQuestions} أسئلة — اختر إجاباتك ثم اضغط "حفظ" لعرض النتيجة.`}
        </p>

        {hasLevels && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-right pt-1">
            {level1Questions.length > 0 && (
              <button
                type="button"
                onClick={() => onJumpToQuestion(Math.max(0, level1FirstIdx))}
                className="p-5 rounded-xl bg-[#F8F7F4] hover:bg-white border border-slate-200 hover:border-[#0B2341] transition-colors space-y-1.5 cursor-pointer"
              >
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#0B2341] text-[#E5B43B] text-[11px] font-black">
                  المستوى 1
                </span>
                <div className="text-base font-black text-[#0B2341]">{level1Label}</div>
                <p className="text-xs font-semibold text-[#526072]">
                  {level1Questions.length} أسئلة لتثبيت مفاهيم الأردوينو الأساسية.
                </p>
              </button>
            )}

            {level2Questions.length > 0 && (
              <button
                type="button"
                onClick={() => onJumpToQuestion(Math.max(0, level2FirstIdx))}
                className="p-5 rounded-xl bg-[#FDF6E3]/60 hover:bg-[#FDF6E3] border border-[#E5B43B]/60 hover:border-[#C8941D] transition-colors space-y-1.5 cursor-pointer"
              >
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#E0AE2C] text-[#0B2341] text-[11px] font-black">
                  المستوى 2
                </span>
                <div className="text-base font-black text-[#0B2341]">{level2Label}</div>
                <p className="text-xs font-semibold text-[#526072]">
                  {level2Questions.length} أسئلة تطبيقية خاصة بمشروع اليوم.
                </p>
              </button>
            )}
          </div>
        )}

        {bestSavedScore !== undefined && (
          <p className="text-xs font-bold text-slate-400">
            أفضل نتيجة سابقة: {bestSavedScore}%
          </p>
        )}

        <div className="pt-1">
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white font-bold text-base transition-colors cursor-pointer"
          >
            <span>ابدأ الاختبار</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. SINGLE QUESTION SLIDE — Select Freely Before Save, Review After Save
  // =========================================================================
  if (slide.kind === 'quiz-question' && slide.question) {
    const q = slide.question;
    const qIdx = slide.questionIndex ?? 0;
    const pickedId = selectedOptions[q.id];
    const pickedOption = q.options.find((o) => o.id === pickedId);
    const isLastQuestion = qIdx === totalQuestions - 1;

    return (
      <div className="max-w-2xl mx-auto w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-400">
          <div className="flex items-center gap-2">
            {q.level && (
              <span
                className={`px-2.5 py-0.5 rounded text-[11px] font-black ${
                  q.level === 1
                    ? 'bg-[#0B2341] text-[#E5B43B]'
                    : 'bg-[#E0AE2C] text-[#0B2341]'
                }`}
              >
                المستوى {q.level} • {q.levelLabelAr || (q.level === 1 ? level1Label : level2Label)}
              </span>
            )}
            <span className="text-[#C8941D]">
              سؤال {qIdx + 1} من {totalQuestions}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isQuizSubmitted ? (
              <span className="text-[#0B2341] font-mono font-black" dir="ltr">
                النتيجة: {correctCount} / {totalQuestions}
              </span>
            ) : (
              <span>
                تمت الإجابة: {answeredCount} / {totalQuestions}
              </span>
            )}
          </div>
        </div>

        <h2 className="text-xl sm:text-3xl font-black text-[#0B2341] leading-snug">
          <FormattedText text={q.questionAr} />
        </h2>

        {q.codeSnippet && (
          <pre
            dir="ltr"
            className="p-4 rounded-xl bg-[#F8F7F4] border border-slate-200 font-mono text-xs sm:text-sm text-[#0B2341] overflow-x-auto leading-relaxed"
          >
            <code>{q.codeSnippet}</code>
          </pre>
        )}

        <div className="space-y-3 pt-1">
          {q.options.map((opt, optIdx) => {
            const isSelected = pickedId === opt.id;
            let style =
              'bg-white border-slate-200 hover:border-[#0B2341] text-[#0B2341]';

            if (isQuizSubmitted) {
              if (opt.isCorrect) {
                style = 'bg-emerald-50/80 border-emerald-500 text-slate-900';
              } else if (isSelected && !opt.isCorrect) {
                style = 'bg-rose-50/80 border-rose-400 text-slate-900';
              } else {
                style = 'bg-white border-slate-100 text-slate-400';
              }
            } else if (isSelected) {
              style = 'bg-[#FDF6E3]/90 border-[#D4A024] text-[#0B2341] ring-1 ring-[#D4A024]/40';
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isQuizSubmitted}
                onClick={() => onSelectOption(q, opt.id)}
                className={`w-full text-right p-4 sm:p-5 rounded-xl border transition-colors flex items-center gap-4 ${
                  isQuizSubmitted ? 'cursor-default' : 'cursor-pointer'
                } ${style}`}
              >
                <span
                  className={`w-8 h-8 rounded-lg font-bold text-sm flex items-center justify-center shrink-0 ${
                    isQuizSubmitted && opt.isCorrect
                      ? 'bg-emerald-600 text-white'
                      : isQuizSubmitted && isSelected && !opt.isCorrect
                      ? 'bg-rose-500 text-white'
                      : !isQuizSubmitted && isSelected
                      ? 'bg-[#0B2341] text-[#E5B43B]'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isQuizSubmitted && opt.isCorrect ? (
                    <Check className="w-4 h-4" />
                  ) : isQuizSubmitted && isSelected && !opt.isCorrect ? (
                    <X className="w-4 h-4" />
                  ) : (
                    OPTION_LETTERS[optIdx] || optIdx + 1
                  )}
                </span>

                <span className="text-sm sm:text-base font-bold leading-relaxed flex-1">
                  <FormattedText text={opt.textAr} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Action Row: Before Save -> Next / Save Score | After Save -> Explanation + Back to Score */}
        {isQuizSubmitted ? (
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-lab-enter">
            <p className="text-sm font-medium text-slate-700 leading-relaxed">
              {pickedOption ? (
                <>
                  <strong className={pickedOption.isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                    {pickedOption.isCorrect ? 'إجابة صحيحة — ' : 'التوضيح — '}
                  </strong>
                  <FormattedText text={pickedOption.explanationAr} />
                </>
              ) : (
                <span className="text-slate-500">لم تُجب على هذا السؤال قبل الحفظ.</span>
              )}
            </p>

            <button
              type="button"
              onClick={onJumpToResults}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-sm font-bold shrink-0 transition-colors cursor-pointer"
            >
              <span>العودة للنتيجة</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-400">
              {pickedId
                ? 'تم اختيار إجابتك — يمكنك تغييرها قبل الضغط على حفظ.'
                : 'اختر الإجابة الصحيحة.'}
            </span>

            <div className="flex items-center gap-2.5">
              {isLastQuestion ? (
                <button
                  type="button"
                  onClick={onSaveQuiz}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#E0AE2C] hover:bg-[#C9971A] text-[#0B2341] text-sm font-black transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>حفظ وعرض النتيجة</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>السؤال التالي</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 3. RESULTS SLIDE — Require "Save" First, Then Reveal Exact Score Count!
  // =========================================================================
  if (!isQuizSubmitted) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-6 py-8">
        <div className="w-16 h-16 rounded-xl bg-[#FDF6E3] border border-[#E5B43B]/60 text-[#C8941D] mx-auto flex items-center justify-center">
          <Save className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
            احفظ إجاباتك لعرض النتيجة
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#526072]">
            تمت الإجابة على{' '}
            <strong className="font-mono text-[#0B2341]">{answeredCount}</strong> من أصل{' '}
            <strong className="font-mono text-[#0B2341]">{totalQuestions}</strong> سؤالاً.
          </p>
        </div>

        {/* Question completion status pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {lesson.quiz.map((q, idx) => {
            const hasAnswer = Boolean(selectedOptions[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onJumpToQuestion(idx)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  hasAnswer
                    ? 'bg-[#0B2341] border-[#0B2341] text-[#E5B43B]'
                    : 'bg-white border-slate-200 text-slate-400 hover:border-[#0B2341]'
                }`}
              >
                س{idx + 1}
              </button>
            );
          })}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onSaveQuiz}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md bg-[#E0AE2C] hover:bg-[#C9971A] text-[#0B2341] font-black text-base transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>حفظ وعرض النتيجة</span>
          </button>
        </div>
      </div>
    );
  }

  const starsEarned =
    scorePercent >= 85 ? 3 : scorePercent >= 60 ? 2 : correctCount > 0 ? 1 : 0;

  return (
    <div className="max-w-xl mx-auto text-center space-y-5 py-5">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="w-14 h-14 rounded-xl bg-[#FDF6E3] border border-[#E5B43B]/60 text-[#C8941D] mx-auto flex items-center justify-center"
      >
        <Gift className="w-7 h-7" />
      </motion.div>

      <div className="flex items-center justify-center gap-2">
        {[1, 2, 3].map((s) => (
          <motion.div
            key={s}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: s * 0.1, type: 'spring', stiffness: 280 }}
          >
            <Star
              className={`w-8 h-8 ${
                s <= starsEarned
                  ? 'text-[#D4A024] fill-[#D4A024]'
                  : 'text-slate-200 fill-slate-100'
              }`}
            />
          </motion.div>
        ))}
      </div>

      {/* Prominent Saved Numeric Score Count (X / 15) */}
      <div className="space-y-1.5">
        <div className="text-5xl sm:text-6xl font-black font-mono text-[#0B2341]" dir="ltr">
          {correctCount} / {totalQuestions}
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FDF6E3] border border-[#E5B43B]/60 text-xs font-black text-[#0B2341]">
          <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
          <span>تم حفظ النتيجة • {scorePercent}%</span>
        </div>
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
          {scorePercent >= 80
            ? 'أحسنت! فهم ممتاز'
            : scorePercent >= 60
            ? 'نتيجة جيدة جداً'
            : 'محاولة طيبة — راجع الإجابات وحاول مجدداً'}
        </h2>
        <p className="text-sm font-medium text-slate-500">
          اضغط على أي سؤال بالأسفل لمراجعة الإجابة الصحيحة والتوضيح.
        </p>
      </div>

      {/* Per-Level Score Breakdown (when Quiz has 2 Levels) */}
      {hasLevels && (
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-slate-200 text-center space-y-0.5">
            <div className="text-[11px] font-black text-[#0B2341]">المستوى 1</div>
            <div className="text-[11px] font-semibold text-slate-500 truncate">{level1Label}</div>
            <div className="font-mono text-lg font-black text-[#0B2341]" dir="ltr">
              {level1Correct} / {level1Questions.length}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FDF6E3]/70 border border-[#E5B43B]/60 text-center space-y-0.5">
            <div className="text-[11px] font-black text-[#9A7214]">المستوى 2</div>
            <div className="text-[11px] font-semibold text-slate-600 truncate">{level2Label}</div>
            <div className="font-mono text-lg font-black text-[#0B2341]" dir="ltr">
              {level2Correct} / {level2Questions.length}
            </div>
          </div>
        </div>
      )}

      {/* Question Review Row */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
        {lesson.quiz.map((q, idx) => {
          const picked = selectedOptions[q.id];
          const isRight = q.options.some((o) => o.id === picked && o.isCorrect);
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJumpToQuestion(idx)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                !picked
                  ? 'bg-white border-slate-200 text-slate-500'
                  : isRight
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'bg-rose-50 border-rose-300 text-rose-700'
              }`}
            >
              <span>س{idx + 1}</span>
              {picked ? (
                isRight ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Clean Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
        <button
          type="button"
          onClick={onRetakeQuiz}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-slate-100 hover:bg-slate-200 text-[#0B2341] text-sm font-bold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>إعادة الاختبار</span>
        </button>

        <button
          type="button"
          onClick={onRestartLesson}
          className="px-5 py-2.5 rounded-md bg-white hover:bg-slate-50 border border-slate-200 text-[#0B2341] text-sm font-bold transition-colors cursor-pointer"
        >
          مراجعة الشرح
        </button>

        {onNextStage && nextStageLabelAr ? (
          <button
            type="button"
            onClick={onNextStage}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            <span>{stripEmojis(nextStageLabelAr)}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : onNextLesson ? (
          <button
            type="button"
            onClick={onNextLesson}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            <span>الحصة التالية</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            <span>العودة للحصص</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
