import React from 'react';
import { Check, X } from 'lucide-react';
import { PresentationSlide } from './types';
import { stripEmojis } from '../common/FormattedText';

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
      className="fixed inset-0 z-50 bg-[#0B2341]/55 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="فهرس الشرائح"
    >
      <div
        className="w-full max-w-2xl max-h-[82vh] bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#0B2341] text-white flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-black">فهرس الشرائح</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded hover:bg-white/10 flex items-center justify-center text-white/80 cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <section className="space-y-2.5">
            <div className="text-[11px] font-black tracking-[0.12em] text-[#C8941D]">
              الشرح التفاعلي
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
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
                    className={`p-3 rounded-lg border text-right transition-colors space-y-1 cursor-pointer ${
                      isCurrent
                        ? 'bg-[#FDF6E3] border-[#D4A024] text-[#0B2341]'
                        : 'bg-[#F8F7F4] border-slate-200 hover:border-[#0B2341] text-[#0B2341]'
                    }`}
                  >
                    <div className="text-[11px] font-mono font-bold text-[#C8941D]">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="text-xs font-bold">
                      {stripEmojis(slide.shortLabelAr)}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-slate-200/80">
            <div className="text-[11px] font-black tracking-[0.12em] text-[#C8941D]">
              الاختبار التفاعلي
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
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
                    className={`p-3 rounded-lg border text-right transition-colors space-y-1 cursor-pointer ${
                      isCurrent
                        ? 'bg-[#FDF6E3] border-[#D4A024] text-[#0B2341]'
                        : 'bg-[#F8F7F4] border-slate-200 hover:border-[#0B2341] text-[#0B2341]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold text-[#C8941D]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {isAnswered && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                    </div>
                    <div className="text-xs font-bold">{stripEmojis(slide.shortLabelAr)}</div>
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
