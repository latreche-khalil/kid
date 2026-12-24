import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, ShieldAlert, X } from 'lucide-react';
import {
  COMPONENT_CATEGORIES,
  COMPONENTS_LIBRARY,
  ComponentCategory,
  LibraryComponent,
} from '../../data/componentsLibrary';
import { FormattedText } from '../../components/common/FormattedText';
import { SlidePart } from '../../components/presentation/types';
import { soundFx } from '../../services/sound/webAudio';

interface ComponentsLibraryPageProps {
  onSelectLesson: (week: number, part?: SlidePart) => void;
}

export const ComponentsLibraryPage: React.FC<ComponentsLibraryPageProps> = ({
  onSelectLesson,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ComponentCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [activeComponent, setActiveComponent] = useState<LibraryComponent | null>(null);

  const filtered = COMPONENTS_LIBRARY.filter((comp) => {
    const matchCat = selectedCategory === 'all' || comp.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      comp.nameAr.toLowerCase().includes(q) ||
      comp.nameEn.toLowerCase().includes(q) ||
      comp.shortDescAr.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="bg-white text-[#0B2341]">
      {/* Prestige Navy Header Banner */}
      <section className="bg-[#0B2341] text-white py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-2">
          <span className="text-[11px] font-black tracking-[0.16em] text-[#E5B43B] uppercase block">
            Components Reference • دليل المختبر
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            مكتبة <span className="text-[#E5B43B]">المكونات الإلكترونية</span>
          </h1>
          <p className="text-sm sm:text-base text-white/75 font-medium max-w-2xl">
            مرجع بصري لـ {COMPONENTS_LIBRARY.length} قطعة ومستشعراً حقيقياً — اضغط على أي مكون لفهم وظيفته وطريقة توصيله مع Arduino UNO.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-8">
        {/* Category Filter + Clean Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {COMPONENT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat.id);
                  }}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B2341] text-white'
                      : 'bg-[#F8F7F4] border border-slate-200 text-slate-600 hover:border-[#0B2341]/40'
                  }`}
                >
                  {cat.labelAr}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن قطعة (LED, Ultrasonic, MQ-2...)"
              className="w-full pr-10 pl-4 py-2.5 rounded-md bg-[#F8F7F4] border border-slate-200 focus:border-[#0B2341] focus:bg-white outline-none text-xs sm:text-sm font-medium text-[#0B2341]"
            />
          </div>
        </div>

        {/* Components Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((comp) => (
            <motion.article
              key={comp.id}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={() => {
                soundFx.playClick();
                setActiveComponent(comp);
              }}
              className="group cursor-pointer rounded-xl bg-white border border-slate-200/80 shadow-xs hover:shadow-edu-hover overflow-hidden flex flex-col justify-between transition-all"
            >
              <div>
                <div className="relative h-60 sm:h-64 w-full bg-white border-b border-slate-100 flex items-center justify-center p-2.5 overflow-hidden">
                  {comp.image ? (
                    <img
                      src={comp.image}
                      alt={comp.nameAr}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div
                      className={`w-24 h-24 rounded-2xl ${comp.accentBg} flex items-center justify-center text-5xl`}
                    >
                      {comp.emoji}
                    </div>
                  )}
                  <span
                    className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#F8F7F4] border border-slate-200 text-[#0B2341] font-mono text-[10px] font-bold"
                    dir="ltr"
                  >
                    {comp.nameEn}
                  </span>
                </div>

                <div className="p-5 space-y-1.5">
                  <h2 className="text-base sm:text-lg font-black text-[#0B2341] group-hover:text-[#C8941D] transition-colors">
                    {comp.nameAr}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#526072] font-medium leading-relaxed">
                    {comp.shortDescAr}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-black text-[#0B2341] group-hover:text-[#C8941D] inline-flex items-center gap-1 transition-colors">
                  <span>تعرّف على القطعة</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </span>
                <span className="text-[11px] font-bold text-[#C8941D]">
                  في {comp.usedInWeeks.length} حصص
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detailed Reference Modal */}
      <AnimatePresence>
        {activeComponent && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveComponent(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeComponent.nameAr}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl ${activeComponent.accentBg} flex items-center justify-center text-2xl shrink-0`}
                  >
                    {activeComponent.emoji}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900">
                      {activeComponent.nameAr}
                    </h3>
                    <p className="text-xs font-mono font-bold text-slate-400" dir="ltr">
                      {activeComponent.nameEn}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveComponent(null)}
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
                  aria-label="إغلاق"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-5">
                {activeComponent.image && (
                  <div
                    className={`grid gap-4 ${
                      activeComponent.secondaryImage
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    <div className="rounded-2xl bg-white border border-slate-200 p-3 flex items-center justify-center h-64 sm:h-72">
                      <img
                        src={activeComponent.image}
                        alt={activeComponent.nameAr}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    {activeComponent.secondaryImage && (
                      <div className="rounded-2xl bg-white border border-slate-200 p-3 flex flex-col items-center justify-center gap-2 h-64 sm:h-72">
                        <img
                          src={activeComponent.secondaryImage}
                          alt={activeComponent.secondaryImageLabelAr || activeComponent.nameAr}
                          className="w-full flex-1 min-h-0 object-contain"
                        />
                        {activeComponent.secondaryImageLabelAr && (
                          <span className="text-[11px] font-bold text-slate-500 text-center">
                            {activeComponent.secondaryImageLabelAr}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Streamlined 3-Point Quick Reference Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-[#F8F7F4] border border-slate-200/80 space-y-1.5">
                    <div className="text-xs font-black text-[#C8941D]">الوظيفة</div>
                    <p className="text-sm font-semibold text-[#0B2341] leading-relaxed">
                      <FormattedText text={activeComponent.roleAr} />
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#F8F7F4] border border-slate-200/80 space-y-1.5">
                    <div className="text-xs font-black text-[#0B2341]">التوصيل والاستخدام</div>
                    <p className="text-sm font-medium text-[#526072] leading-relaxed">
                      <FormattedText text={activeComponent.howItWorksAr} />
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-black text-[#0B2341]">مثال كود Arduino</div>
                  <pre
                    dir="ltr"
                    className="p-4 rounded-lg bg-[#F8F7F4] border border-slate-200 font-mono text-xs sm:text-sm text-[#0B2341] overflow-x-auto leading-relaxed"
                  >
                    <code>{activeComponent.codeSnippet}</code>
                  </pre>
                </div>

                <div className="relative overflow-hidden rounded-lg bg-[#FDF6E3]/80 border border-[#E5B43B]/50 pr-5 pl-4 py-3.5 flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#0B2341]">
                  <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1 bg-[#D4A024]" />
                  <ShieldAlert className="w-4 h-4 text-[#C8941D] shrink-0 mt-0.5" />
                  <FormattedText text={activeComponent.safetyTipAr} />
                </div>

                {/* Linked Lessons */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-xs font-black text-slate-500">
                    في أي حصص سنحتاج إلى هذه القطعة؟
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeComponent.usedInWeeks.map((week) => (
                      <button
                        key={week}
                        type="button"
                        onClick={() => {
                          soundFx.playClick();
                          setActiveComponent(null);
                          onSelectLesson(week, 'lesson');
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#F8F7F4] hover:bg-[#0B2341] text-[#0B2341] hover:text-white border border-slate-200 text-xs font-black transition-colors cursor-pointer"
                      >
                        <span>الحصة {week}</span>
                        <ArrowLeft className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
