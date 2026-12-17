import React from 'react';
import { Award, BookOpen, Check, X } from 'lucide-react';
import { PresentationSlide } from './types';

interface SlideOverviewModalProps {
  isOpen: boolean;
  slides: PresentationSlide[];
  currentIndex: number;
  answeredQuestionIds: Record<string, string>;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  isOpen,
  slides,
  currentIndex,
  answeredQuestionIds,
  onSelectSlide,
  onClose,
}) => {
  if (!isOpen) return null;

  const lessonSlides = slides
    .map((s, idx) => ({ slide: s, idx }))
    .filter(({ slide }) => slide.part === 'lesson');

  const quizSlides = slides
    .map((s, idx) => ({ slide: s, idx }))
    .filter(({ slide }) => slide.part === 'quiz');

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-lab-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="فهرس الشرائح"
    >
      <div
        className="w-full max-w-3xl max-h-[82vh] bg-white rounded-[32px] border-2 border-sky-100 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-800">شرائح الحصة</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Part 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-black text-sky-600">
              <BookOpen className="w-4 h-4" />
              <span>الشرح</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {lessonSlides.map(({ slide, idx }) => {
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(idx);
                      onClose();
                    }}
                    className={`p-4 rounded-2xl border-2 text-right transition-all space-y-2 ${
                      isCurrent
                        ? 'bg-sky-50 border-sky-400'
                        : 'bg-slate-50/70 border-slate-100 hover:border-sky-200 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-xl text-xs font-black font-mono flex items-center justify-center ${
                        isCurrent ? 'bg-sky-500 text-white' : 'bg-white text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="text-sm font-black text-slate-800">
                      {slide.shortLabelAr}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Part 2 */}
          <section className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2 text-sm font-black text-violet-600">
              <Award className="w-4 h-4" />
              <span>الاختبار</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {quizSlides.map(({ slide, idx }) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(slide.question && answeredQuestionIds[slide.question.id]);
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(idx);
                      onClose();
                    }}
                    className={`p-4 rounded-2xl border-2 text-right transition-all space-y-2 ${
                      isCurrent
                        ? 'bg-violet-50 border-violet-400'
                        : 'bg-slate-50/70 border-slate-100 hover:border-violet-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`w-7 h-7 rounded-xl text-xs font-black font-mono flex items-center justify-center ${
                          isCurrent ? 'bg-violet-600 text-white' : 'bg-white text-slate-600'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      {isAnswered && (
                        <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-black text-slate-800">
                      {slide.shortLabelAr}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
