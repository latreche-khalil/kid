import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { WORLDS_DATA } from '../../data/curriculum/worlds';
import { LESSONS_DATA } from '../../data/curriculum';
import { SlidePart } from '../../components/presentation/types';
import { soundFx } from '../../services/sound/webAudio';
import { stripEmojis } from '../../components/common/FormattedText';

interface ProgramPageProps {
  completedWeeks: number[];
  onSelectLesson: (week: number, part?: SlidePart) => void;
  onOpenMonthInMap: (month: number) => void;
}

const UPPER_STAGES = [
  {
    num: '02',
    duration: '3–4 أشهر',
    titleAr: 'الروبوتات المتقدمة',
    titleEn: 'Advanced Robotics',
    image: '/images/academy/stage-2.jpg',
    fallback: '/images/cards/month-4-robotics.jpg',
    summaryAr:
      'ينتقل الطفل من تجميع الدوائر إلى تصميم الروبوت والتحكم في حركته باستقلالية.',
    skills: 'Robot Mechanics • Motor Control • Navigation • Line Following • Algorithms',
    projects: 'Line Following Robot • Maze Solving Robot • Bluetooth Robot • Robotic Arm',
    outcomeAr: 'بناء روبوت يتحرك ويتفاعل مع محيطه بشكل مستقل.',
  },
  {
    num: '03',
    duration: '3–4 أشهر',
    titleAr: 'بايثون والأجهزة الذكية',
    titleEn: 'Python & Smart Devices',
    image: '/images/academy/stage-3.jpg',
    fallback: '/images/cards/month-5-python.jpg',
    summaryAr:
      'نستخدم Raspberry Pi كحاسوب صغير لتشغيل Python والكاميرا، ونحتفظ بـ Arduino للتحكم الدقيق في المحركات والحساسات.',
    skills: 'Python • Raspberry Pi • Linux Basics • GPIO • Camera Integration',
    projects: 'Smart Camera Rig • Serial Bridge (Pi + Arduino) • Automated Vision Station',
    outcomeAr: 'بناء روبوت مزوّد بحاسوب وكاميرا، وليس مجرد لوحة تحكم.',
  },
  {
    num: '04',
    duration: '3–4 أشهر',
    titleAr: 'الذكاء الاصطناعي والرؤية الحاسوبية',
    titleEn: 'AI & Computer Vision',
    image: '/images/academy/stage-4.jpg',
    fallback: '/images/cards/month-6-ai.jpg',
    summaryAr:
      'نبدأ بتجارب مرئية عملية بعيداً عن النظريات الرياضية المعقّدة، ليفهم الطفل كيف يتعلّم النموذج الذكي من البيانات.',
    skills: 'Intro to AI • Machine Learning • Training Data • Image Classification • Object Detection',
    projects: 'AI Image Classifier • Hand Gesture Recognition • Object Detection • Voice Recognition',
    outcomeAr: 'تدريب نماذج ذكاء اصطناعي مرئية وصوتية تعمل عملياً.',
  },
];

export const ProgramPage: React.FC<ProgramPageProps> = ({
  completedWeeks,
  onSelectLesson,
  onOpenMonthInMap,
}) => {
  return (
    <div className="bg-white text-[#0B2341]">
      {/* 1. CLEAN PRESTIGE NAVY PAGE BANNER */}
      <section className="bg-[#0B2341] text-white py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-3">
          <span className="text-[11px] font-black tracking-[0.16em] text-[#E5B43B] uppercase block">
            المسار الأكاديمي طويل الأمد
          </span>
          <h1 className="text-3xl sm:text-4xl font-black leading-tight">
            من أساسيات الإلكترونيات حتى <span className="text-[#E5B43B]">الروبوتات الذكية</span>
          </h1>
          <p className="text-sm sm:text-base text-white/75 font-medium max-w-2xl leading-relaxed">
            خمس مراحل متدرّجة ومنظّمة: يبدأ الطفل بفهم الدوائر والبرمجة مع Arduino UNO، ثم يتقدّم نحو الروبوتات، Python وRaspberry Pi، والذكاء الاصطناعي.
          </p>
        </div>
      </section>

      {/* 2. STAGE 1 (CURRENT): 6 CLEAN SECTIONS — NO VISUAL CLUTTER */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80">
            <div className="space-y-1">
              <span className="text-[11px] font-black tracking-[0.14em] text-[#C8941D] uppercase block">
                المرحلة 1 (الحالية) • 6 أشهر • 24 حصة
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
                أساسيات الإلكترونيات والبرمجة مع Arduino UNO
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-500">
              مقسّمة إلى 6 أقسام تطبيقية
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WORLDS_DATA.map((world) => {
              const sectionLessons = LESSONS_DATA.filter((l) => l.worldId === world.id);
              const doneInSection = sectionLessons.filter((l) =>
                completedWeeks.includes(l.week)
              ).length;

              return (
                <article
                  key={world.id}
                  className="rounded-xl bg-white border border-slate-200/90 p-5 flex flex-col justify-between gap-4 hover:border-[#0B2341]/40 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-[#C8941D]">
                        القسم 0{world.month}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-slate-400">
                        {doneInSection}/4
                      </span>
                    </div>

                    <h3 className="text-base font-black text-[#0B2341] leading-snug">
                      {world.titleAr}
                    </h3>

                    <ul className="divide-y divide-slate-100 border-t border-slate-100">
                      {sectionLessons.map((lesson) => {
                        const isDone = completedWeeks.includes(lesson.week);
                        return (
                          <li key={lesson.week}>
                            <button
                              type="button"
                              onClick={() => {
                                soundFx.playClick();
                                onSelectLesson(lesson.week, 'lesson');
                              }}
                              className="w-full py-2 flex items-center justify-between gap-2 text-right text-xs font-semibold text-slate-600 hover:text-[#0B2341] transition-colors cursor-pointer"
                            >
                              <span className="truncate">
                                <span className="font-mono text-[#C8941D] ml-1.5">
                                  {String(lesson.week).padStart(2, '0')}
                                </span>
                                {stripEmojis(lesson.missionNameAr)}
                              </span>
                              {isDone && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onOpenMonthInMap(world.month);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-black text-[#0B2341] hover:text-[#C8941D] transition-colors cursor-pointer pt-1"
                  >
                    <span>افتح القسم {world.month}</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. STAGES 2, 3, 4 — CLEAN HORIZONTAL EDITORIAL ROWS (Warm Ivory Band) */}
      <section className="py-14 sm:py-16 bg-[#F8F7F4] border-y border-slate-200/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-1">
            <span className="text-[11px] font-black tracking-[0.14em] text-[#C8941D] uppercase block">
              المراحل المتقدمة (2 → 4)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
              التدرّج نحو الروبوتات والذكاء الاصطناعي
            </h2>
          </div>

          <div className="space-y-5">
            {UPPER_STAGES.map((stage) => (
              <article
                key={stage.num}
                className="rounded-xl bg-white border border-slate-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-4 aspect-[16/10] md:aspect-auto bg-slate-100">
                  <img
                    src={stage.image}
                    onError={(e) => {
                      e.currentTarget.src = stage.fallback;
                    }}
                    alt={stage.titleAr}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-8 p-6 sm:p-7 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-0.5 rounded bg-[#0B2341] text-[#E5B43B] font-mono text-xs font-black">
                        المرحلة {stage.num}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-400" dir="ltr">
                        {stage.titleEn}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#C8941D]">{stage.duration}</span>
                  </div>

                  <h3 className="text-xl font-black text-[#0B2341]">{stage.titleAr}</h3>

                  <p className="text-sm text-[#526072] font-medium leading-relaxed">
                    {stage.summaryAr}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                    <div>
                      <span className="block font-black text-[#0B2341] mb-1">المهارات:</span>
                      <p className="font-mono text-slate-500 leading-relaxed" dir="ltr">
                        {stage.skills}
                      </p>
                    </div>
                    <div>
                      <span className="block font-black text-[#0B2341] mb-1">المشاريع:</span>
                      <p className="font-mono text-slate-500 leading-relaxed" dir="ltr">
                        {stage.projects}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-bold text-[#0B2341] pt-1">
                    النتيجة: <span className="text-[#526072] font-semibold">{stage.outcomeAr}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STAGE 5 FINALE: AI EXPLORER ROBOT + MISSION QUOTE */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-7 sm:p-9 space-y-4">
              <span className="text-[11px] font-black tracking-[0.14em] text-[#C8941D] uppercase block">
                المرحلة 05 النهائية • AI Robotics
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
                مشروع التخرّج: AI Explorer Robot
              </h2>
              <p className="text-sm sm:text-base text-[#526072] font-medium leading-relaxed">
                يجمع الطفل كل المهارات في روبوت واحد: <strong className="text-[#0B2341]">Raspberry Pi</strong> لتشغيل الكاميرا والذكاء الاصطناعي، و<strong className="text-[#0B2341]">Arduino</strong> للتحكم في المحركات والحساسات.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-bold text-[#0B2341] pt-1">
                <li>• اكتشاف وتمييز الأشياء بالكاميرا</li>
                <li>• الاستجابة لأوامر صوتية بسيطة</li>
                <li>• تجنب العوائق أثناء الحركة</li>
                <li>• تتبع هدف محدد عبر Computer Vision</li>
              </ul>

              <div className="p-4 rounded-lg bg-[#F8F7F4] border-r-4 border-[#D4A024] text-xs sm:text-sm text-[#526072] font-medium leading-relaxed">
                <strong className="text-[#0B2341] font-mono ml-1.5" dir="ltr">
                  &ldquo;Find the red ball.&rdquo;
                </strong>
                يتعرّف الروبوت على الكرة الحمراء بالكاميرا ويتحرك نحوها تلقائياً مع تجنب العوائق.
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-100 min-h-[260px]">
              <img
                src="/images/academy/cta.jpg"
                onError={(e) => {
                  e.currentTarget.src = '/images/cards/month-6-ai.jpg';
                }}
                alt="AI Explorer Robot"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Prestige Navy Academy Mission Banner */}
          <div className="rounded-xl bg-[#0B2341] text-white px-7 py-9 text-center space-y-3">
            <span className="text-[11px] font-black tracking-[0.16em] text-[#E5B43B] uppercase block">
              رسالة الأكاديمية
            </span>
            <p className="text-lg sm:text-2xl font-black max-w-3xl mx-auto leading-relaxed" dir="ltr">
              &ldquo;I have an idea. I can design it, build it, program it, and make it intelligent.&rdquo;
            </p>
            <p className="text-xs text-white/65 max-w-2xl mx-auto">
              ملاحظة: مسار إنترنت الأشياء (<span className="font-mono">ESP32 / IoT</span>) متاح كمسار جانبي اختياري، وليس شرطاً للانتقال من Arduino إلى Raspberry Pi والروبوتات الذكية.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
