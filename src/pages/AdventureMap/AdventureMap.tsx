import React, { useState } from 'react';
import { Award, BookOpen, Check } from 'lucide-react';
import { WORLDS_DATA } from '../../data/curriculum/worlds';
import { LESSONS_DATA } from '../../data/curriculum';
import { StudentProfile } from '../../types/student';
import { SlidePart } from '../../components/presentation/types';
import { soundFx } from '../../services/sound/webAudio';

interface AdventureMapProps {
  activeProfile: StudentProfile;
  onSelectLesson: (week: number, part?: SlidePart) => void;
}

export const AdventureMap: React.FC<AdventureMapProps> = ({
  activeProfile,
  onSelectLesson,
}) => {
  const [selectedMonth, setSelectedMonth] = useState<number | 'all'>('all');

  const completedWeeks = activeProfile.progress.completedWeeks || [];
  const quizScores = activeProfile.progress.quizScores || {};
  const currentWeek = activeProfile.progress.currentWeek || 1;

  const visibleWorlds = WORLDS_DATA.filter(
    (world) => selectedMonth === 'all' || world.month === selectedMonth
  );

  return (
    <div className="space-y-8 pb-14">
      {/* Clean Page Title */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
          الحصص التعليمية (24 حصة)
        </h1>
        <p className="text-sm font-medium text-slate-500">
          اختر الحصة لبدء الشرح أو الدخول مباشرة إلى الاختبار
        </p>
      </div>

      {/* Simple Month Filter Pills */}
      <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            setSelectedMonth('all');
          }}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            selectedMonth === 'all'
              ? 'bg-sky-500 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300'
          }`}
        >
          الكل (24)
        </button>

        {WORLDS_DATA.map((world) => (
          <button
            key={world.month}
            type="button"
            onClick={() => {
              soundFx.playClick();
              setSelectedMonth(world.month);
            }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              selectedMonth === world.month
                ? 'bg-sky-500 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300'
            }`}
          >
            الشهر {world.month}
          </button>
        ))}
      </div>

      {/* Clean Flat Month Sections (No noisy card-inside-card!) */}
      <div className="space-y-9">
        {visibleWorlds.map((world) => {
          const worldLessons = LESSONS_DATA.filter((l) => l.worldId === world.id);

          return (
            <section key={world.id} className="space-y-4">
              {/* Calm Section Heading */}
              <div className="flex items-center gap-3 px-1">
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-black">
                  الشهر {world.month}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-800">
                  {world.titleAr}
                </h2>
              </div>

              {/* Uniform Clean 4-Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {worldLessons.map((lesson) => {
                  const isCompleted = completedWeeks.includes(lesson.week);
                  const isCurrent = lesson.week === currentWeek;
                  const bestScore = quizScores[lesson.week];

                  return (
                    <article
                      key={lesson.week}
                      className={`rounded-2xl bg-white p-5 border transition-all flex flex-col justify-between gap-5 ${
                        isCurrent
                          ? 'border-sky-400 ring-2 ring-sky-100 shadow-soft'
                          : 'border-slate-200/80 hover:border-sky-300 hover:shadow-soft'
                      }`}
                    >
                      <div className="space-y-2.5">
                        {/* Quiet Top Row */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black text-sky-600">
                            الحصة {lesson.week}
                          </span>

                          <div className="flex items-center gap-1.5">
                            {bestScore !== undefined && (
                              <span className="text-[11px] font-bold text-amber-600">
                                {bestScore}%
                              </span>
                            )}
                            {isCompleted && (
                              <span
                                className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"
                                title="مكتملة"
                              >
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Clean Title & 1-Line Summary */}
                        <h3 className="font-black text-slate-800 text-base leading-snug line-clamp-2 min-h-[2.75rem]">
                          {lesson.missionNameAr}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium line-clamp-1">
                          {lesson.titleAr}
                        </p>
                      </div>

                      {/* Balanced, Calm Action Row */}
                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => {
                            soundFx.playClick();
                            onSelectLesson(lesson.week, 'lesson');
                          }}
                          className="py-2 px-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>الشرح</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            soundFx.playClick();
                            onSelectLesson(lesson.week, 'quiz');
                          }}
                          className="py-2 px-2.5 rounded-xl bg-slate-50 hover:bg-violet-50 text-slate-700 hover:text-violet-700 border border-slate-200/80 hover:border-violet-200 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>الاختبار</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
