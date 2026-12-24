import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { WORLDS_DATA } from '../../data/curriculum/worlds';
import { LESSONS_DATA } from '../../data/curriculum';
import {
  getLessonCardImage,
  getShortConceptChips,
} from '../../data/curriculum/cardArtwork';
import { StudentProfile } from '../../types/student';
import { SlidePart } from '../../components/presentation/types';
import { soundFx } from '../../services/sound/webAudio';
import { stripEmojis } from '../../components/common/FormattedText';

interface AdventureMapProps {
  activeProfile: StudentProfile;
  initialMonth?: number;
  onSelectLesson: (week: number, part?: SlidePart) => void;
}

const cleanTitle = (t: string) => stripEmojis(t);

export const AdventureMap: React.FC<AdventureMapProps> = ({
  activeProfile,
  initialMonth = 1,
  onSelectLesson,
}) => {
  const [selectedSection, setSelectedSection] = useState<number>(initialMonth);
  const [expandedSections, setExpandedSections] = useState<number[]>([initialMonth]);
  const [browseMode, setBrowseMode] = useState<SlidePart>('lesson');

  useEffect(() => {
    if (initialMonth >= 1 && initialMonth <= 6) {
      setSelectedSection(initialMonth);
      setExpandedSections((prev) =>
        prev.includes(initialMonth) ? prev : [...prev, initialMonth]
      );
    }
  }, [initialMonth]);

  const completedWeeks = activeProfile.progress.completedWeeks || [];
  const quizScores = activeProfile.progress.quizScores || {};

  const activeWorld =
    WORLDS_DATA.find((w) => w.month === selectedSection) || WORLDS_DATA[0];
  const sectionLessons = LESSONS_DATA.filter((l) => l.worldId === activeWorld.id);

  const handleToggleSection = (sectionNum: number) => {
    soundFx.playClick();
    setSelectedSection(sectionNum);
    setExpandedSections((prev) =>
      prev.includes(sectionNum)
        ? prev.filter((id) => id !== sectionNum)
        : [...prev, sectionNum]
    );
  };

  const handleSelectSectionOnly = (sectionNum: number) => {
    soundFx.playClick();
    setSelectedSection(sectionNum);
    setExpandedSections((prev) =>
      prev.includes(sectionNum) ? prev : [...prev, sectionNum]
    );
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col lg:flex-row bg-white">
      {/* FLUSH EDGE-TO-EDGE RIGHT SIDEBAR: Ultra-Simple Course Curriculum Tree */}
      <aside
        aria-label="فهرس الدورة"
        className="w-full lg:w-72 xl:w-80 shrink-0 bg-[#FAFAFC] border-b lg:border-b-0 lg:border-l border-slate-200/80 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] overflow-y-auto"
      >
        {/* Minimal Level Header */}
        <div className="px-5 py-4 bg-[#0B2341] text-white flex items-center justify-between gap-2">
          <div>
            <h1 className="text-sm font-black text-white">المستوى الأول</h1>
            <p className="text-[11px] font-medium text-white/65">
              Arduino UNO • {completedWeeks.length} / {LESSONS_DATA.length} مكتملة
            </p>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#E0AE2C] text-[#0B2341] text-[10px] font-mono font-black" dir="ltr">
            LVL 1
          </span>
        </div>

        {/* Minimal Hierarchical Sections & Lessons List */}
        <nav className="py-2">
          {WORLDS_DATA.map((world) => {
            const sectionNum = world.month;
            const isSelected = selectedSection === sectionNum;
            const isExpanded = expandedSections.includes(sectionNum);
            const lessonsInSection = LESSONS_DATA.filter((l) => l.worldId === world.id);

            return (
              <div key={world.id} className="border-b border-slate-100 last:border-b-0">
                {/* Clean Section Row */}
                <button
                  type="button"
                  onClick={() => handleToggleSection(sectionNum)}
                  aria-expanded={isExpanded}
                  className={`w-full px-5 py-3 flex items-center justify-between gap-3 text-right transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#FDF6E3]/80 text-[#0B2341] border-r-3 border-[#D4A024]'
                      : 'text-slate-700 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <span>القسم {sectionNum}</span>
                    </div>
                    <p className="text-[11px] font-medium text-slate-500 truncate mt-0.5">
                      {world.titleAr}
                    </p>
                  </div>

                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-[#C8941D]' : ''
                    }`}
                  />
                </button>

                {/* Indented Course Stepper Tree Under Each Section */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="overflow-hidden bg-white/60"
                    >
                      <ul className="mr-6 ml-3 my-1.5 pr-3 border-r border-slate-200 space-y-0.5">
                        {lessonsInSection.map((lesson) => {
                          const isDone = completedWeeks.includes(lesson.week);
                          return (
                            <li key={lesson.week}>
                              <button
                                type="button"
                                onClick={() => onSelectLesson(lesson.week, browseMode)}
                                className="w-full py-2 px-2.5 rounded-md hover:bg-[#F8F7F4] text-right flex items-center justify-between gap-2 transition-colors group cursor-pointer"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                      isDone
                                        ? 'bg-emerald-600'
                                        : 'bg-slate-300 group-hover:bg-[#D4A024]'
                                    }`}
                                  />
                                  <span className="text-xs font-semibold text-slate-600 group-hover:text-[#0B2341] truncate">
                                    {lesson.week}. {cleanTitle(lesson.missionNameAr)}
                                  </span>
                                </div>

                                {isDone && (
                                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Subtle Upcoming Academy Stages Preview (2 → 5) */}
          <div className="mt-3 pt-3 px-5 pb-4 border-t border-slate-200/70 space-y-2">
            <div className="text-[10px] font-black text-slate-400">
              المراحل القادمة في الأكاديمية
            </div>
            {[
              { num: 2, label: 'Advanced Robotics' },
              { num: 3, label: 'Python & Smart Devices' },
              { num: 4, label: 'AI & Computer Vision' },
              { num: 5, label: 'AI Explorer Robot' },
            ].map((stage) => (
              <div
                key={stage.num}
                className="flex items-center justify-between gap-2 text-[11px] text-slate-400 font-semibold"
              >
                <span className="truncate">
                  المرحلة {stage.num}: <span dir="ltr">{stage.label}</span>
                </span>
                <span className="text-[10px] text-slate-300 shrink-0">قريباً</span>
              </div>
            ))}
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT STAGE (Left of Sidebar) */}
      <section className="flex-1 min-w-0 px-5 sm:px-10 py-7 sm:py-9">
        <div className="max-w-5xl mx-auto space-y-7">
          {/* Flat Clean Section Header */}
          <div className="pb-5 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-black tracking-[0.12em] text-[#C8941D]">
                المستوى الأول • القسم {activeWorld.month}
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
                {activeWorld.titleAr}
              </h2>
            </div>

            <div className="inline-flex items-center p-1 rounded-md bg-[#F8F7F4] border border-slate-200/80 self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setBrowseMode('lesson');
                }}
                className={`px-4 py-1.5 rounded text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  browseMode === 'lesson'
                    ? 'bg-[#0B2341] text-white'
                    : 'text-slate-600 hover:text-[#0B2341]'
                }`}
              >
                شرائح الشرح
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setBrowseMode('quiz');
                }}
                className={`px-4 py-1.5 rounded text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  browseMode === 'quiz'
                    ? 'bg-[#0B2341] text-white'
                    : 'text-slate-600 hover:text-[#0B2341]'
                }`}
              >
                الاختبارات
              </button>
            </div>
          </div>

          {/* 4 Illustrated EduPlay Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedSection}-${browseMode}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {sectionLessons.map((lesson) => {
                const isCompleted = completedWeeks.includes(lesson.week);
                const bestScore = quizScores[lesson.week];
                const imgSrc = getLessonCardImage(lesson.week, lesson.month);
                const chips = getShortConceptChips(lesson.conceptsAr);

                return (
                  <motion.article
                    key={lesson.week}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => onSelectLesson(lesson.week, browseMode)}
                    className="group cursor-pointer rounded-xl bg-white border border-slate-200/80 shadow-xs hover:shadow-edu-hover overflow-hidden flex flex-col justify-between transition-all"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-50">
                        <img
                          src={imgSrc}
                          alt={lesson.missionNameAr}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded bg-[#0B2341]/90 text-[#E5B43B] text-xs font-black">
                          الحصة {lesson.week}
                        </span>

                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          {bestScore !== undefined && (
                            <span className="px-2 py-0.5 rounded bg-white/95 text-[#0B2341] text-[11px] font-black shadow-xs">
                              {bestScore}%
                            </span>
                          )}
                          {isCompleted && (
                            <span
                              className="w-6 h-6 rounded bg-emerald-600 text-white flex items-center justify-center shadow-xs"
                              title="مكتملة"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-5 space-y-2">
                        <h3 className="text-base sm:text-lg font-black text-[#0B2341] leading-snug group-hover:text-[#C8941D] transition-colors">
                          {cleanTitle(lesson.missionNameAr)}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#526072] font-medium line-clamp-2 leading-relaxed">
                          {lesson.titleAr}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {chips.map((chip, cIdx) => (
                            <span
                              key={cIdx}
                              className="px-2 py-0.5 rounded bg-[#F8F7F4] border border-slate-200/80 text-slate-600 text-[11px] font-bold"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#0B2341] group-hover:text-[#C8941D] transition-colors">
                        <span>
                          {browseMode === 'quiz' ? 'ابدأ الاختبار' : 'ابدأ شرائح الشرح'}
                        </span>
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                      </span>
                      {lesson.week === 4 && (
                        <span className="text-[11px] font-bold text-[#C8941D]">مرحلتان</span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Minimal Prev / Next Section Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              disabled={selectedSection <= 1}
              onClick={() => handleSelectSectionOnly(selectedSection - 1)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
              <span>القسم السابق</span>
            </button>

            <span className="text-xs font-medium text-slate-400">
              القسم {selectedSection} من 6
            </span>

            <button
              type="button"
              disabled={selectedSection >= 6}
              onClick={() => handleSelectSectionOnly(selectedSection + 1)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0B2341] hover:text-[#C8941D] disabled:opacity-30 transition-colors cursor-pointer"
            >
              <span>القسم التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
