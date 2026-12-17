import React from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Code2,
  Cpu,
  Play,
  Presentation,
  Sparkles,
} from 'lucide-react';
import { StudentProfile } from '../../types/student';
import { LESSONS_DATA } from '../../data/curriculum';
import { CharacterAvatar } from '../../components/characters/CharacterAvatars';
import { SlidePart } from '../../components/presentation/types';
import { soundFx } from '../../services/sound/webAudio';

interface HomePageProps {
  activeProfile: StudentProfile;
  onNavigateToMap: () => void;
  onNavigateToLesson: (week: number, part?: SlidePart) => void;
}

const FEATURED_WEEKS = [
  {
    week: 1,
    tagAr: 'الحصة 1',
    badgeAr: 'تحدّي السرعة',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    icon: '⚡',
  },
  {
    week: 2,
    tagAr: 'الحصة 2',
    badgeAr: 'تحدّي الذاكرة',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    icon: '🧠',
  },
  {
    week: 3,
    tagAr: 'الحصة 3 • مرحلتان',
    badgeAr: 'بيانو الـ DJ',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    icon: '🎹',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  activeProfile,
  onNavigateToMap,
  onNavigateToLesson,
}) => {
  const completedCount = activeProfile.progress.completedWeeks.length;

  return (
    <div className="space-y-10 pb-14">
      {/* 1. Bright Split Hero Banner */}
      <section className="rounded-[36px] bg-white border border-sky-100 shadow-slide p-7 sm:p-10 lg:p-12 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Right Column (RTL): Clear Educational Message & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-xs sm:text-sm font-black">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>منصة المبتكرون الصغار • Arduino UNO R3</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-800 leading-[1.2]">
                تعلّم البرمجة والآردوينو{' '}
                <span className="text-sky-500">بشرائح ممتعة وبسيطة</span>
              </h1>
              <p className="text-sm sm:text-base font-medium text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                كل حصة مصممة كعرض تقديمي هادئ للأطفال: نفهم المشروع خطوة بخطوة، نجرّب الكود والدارة، ثم نختبر فهمنا باللعب.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onNavigateToLesson(3, 'lesson');
                }}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 border-b-4 border-sky-700 active:border-b-0 active:translate-y-0.5 text-white font-black text-sm sm:text-base transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>ابدأ حصة بيانو الـ DJ 🎹</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onNavigateToMap();
                }}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-200 font-black text-sm sm:text-base transition-all"
              >
                <Presentation className="w-4 h-4 text-sky-500" />
                <span>تصفّح كل الحصص (24)</span>
              </button>
            </div>
          </div>

          {/* Left Column (RTL): Clean Playful Visual Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-[32px] bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border border-sky-100 p-6 flex flex-col items-center text-center gap-5 shadow-soft">
              <div className="w-28 h-28 rounded-[30px] bg-white border-2 border-sky-100 shadow-2xs flex items-center justify-center">
                <CharacterAvatar character="robo" size="lg" expression="excited" />
              </div>

              <div className="space-y-1">
                <div className="text-base font-black text-slate-800">جاهز لمغامرة اليوم؟</div>
                <div className="text-xs font-bold text-slate-500">
                  أكملت {completedCount} من 24 حصة تعليمية
                </div>
              </div>

              {/* Quiet Visual Feature Chips */}
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="p-2.5 rounded-2xl bg-white border border-slate-100 space-y-1">
                  <div className="text-lg">📘</div>
                  <div className="text-[11px] font-black text-slate-700">شرائح شرح</div>
                </div>
                <div className="p-2.5 rounded-2xl bg-white border border-slate-100 space-y-1">
                  <div className="text-lg">💻</div>
                  <div className="text-[11px] font-black text-slate-700">محرر كود</div>
                </div>
                <div className="p-2.5 rounded-2xl bg-white border border-slate-100 space-y-1">
                  <div className="text-lg">⭐</div>
                  <div className="text-[11px] font-black text-slate-700">اختبار ممتع</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick-Launch Flagship Lessons (Clean 3-Card Row) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2 px-1">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">
              ابدأ مباشرة بأحدث الحصص
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-500">
              اختر حصة وابدأ العرض التقديمي أو الاختبار بضغطة واحدة
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onNavigateToMap();
            }}
            className="text-xs sm:text-sm font-black text-sky-600 hover:text-sky-700 inline-flex items-center gap-1 shrink-0"
          >
            <span>عرض الـ 24 حصة</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURED_WEEKS.map((item) => {
            const lesson = LESSONS_DATA.find((l) => l.week === item.week);
            if (!lesson) return null;

            return (
              <article
                key={item.week}
                className="rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-soft p-5 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${item.accentBg} ${item.accentText}`}
                    >
                      <span>{item.icon}</span>
                      <span>{item.tagAr}</span>
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">{item.badgeAr}</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-black text-slate-800 leading-snug line-clamp-2 min-h-[3rem]">
                      {lesson.missionNameAr}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium line-clamp-1">
                      {lesson.titleAr}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onNavigateToLesson(lesson.week, 'lesson');
                    }}
                    className="py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>الشرح</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onNavigateToLesson(lesson.week, 'quiz');
                    }}
                    className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-violet-50 text-slate-700 hover:text-violet-700 border border-slate-200/80 hover:border-violet-200 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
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

      {/* 3. Calm 3-Step Learning Flow */}
      <section className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-black text-slate-800">1. شرائح شرح منظمة</h3>
              <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed">
                فكرة واحدة واضحة في كل شريحة بدون نصوص مزدحمة.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-black text-slate-800">2. توصيل وكود مباشر</h3>
              <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed">
                مخطط توصيل واضح ومحرّر أكواد ملوّن وتجربة 3D تفاعلية.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
              <Code2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-black text-slate-800">3. اختبار تفاعلي بالشرائح</h3>
              <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed">
                أسئلة ممتعة بتصحيح فوري وتفسير بسيط ونجوم تشجيعية.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
