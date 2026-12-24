import React from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Bot,
  Brain,
  Code2,
  Cpu,
  Eye,
  GraduationCap,
  Layers,
  Play,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import { StudentProfile } from '../../types/student';
import { SlidePart } from '../../components/presentation/types';
import { soundFx } from '../../services/sound/webAudio';

interface HomePageProps {
  activeProfile: StudentProfile;
  onNavigateToProgram: () => void;
  onNavigateToMap: () => void;
  onNavigateToProjects: () => void;
  onNavigateToLesson: (week: number, part?: SlidePart) => void;
}

const FIVE_PILLARS = [
  {
    icon: Cpu,
    titleAr: 'إلكترونيات عملية',
    descAr: 'تركيب الدوائر والحساسات بـ Arduino UNO.',
  },
  {
    icon: Bot,
    titleAr: 'روبوتات متقدمة',
    descAr: 'تصميم الحركة والتنقل والتوجيه الذاتي.',
  },
  {
    icon: Terminal,
    titleAr: 'Python و Raspberry Pi',
    descAr: 'برمجة الحواسيب المصغّرة ودمج الكاميرات.',
  },
  {
    icon: Eye,
    titleAr: 'ذكاء اصطناعي مرئي',
    descAr: 'تعلّم الآلة وتمييز الصور والأوامر الصوتية.',
  },
  {
    icon: ShieldCheck,
    titleAr: 'بيئة تعليمية آمنة',
    descAr: 'مناهج منظّمة وواضحة للأطفال (8–14 سنة).',
  },
];

const ACADEMY_PROGRAMS = [
  {
    stage: 'المرحلة 1 • 6 أشهر',
    titleAr: 'أساسيات Arduino والإلكترونيات',
    descAr: 'تعلّم الدوائر والبرمجة وبناء الألعاب والمشاريع التفاعلية.',
    image: '/images/academy/stage-1.jpg',
    fallback: '/images/cards/lesson-1-speed.jpg',
    action: 'map' as const,
  },
  {
    stage: 'المرحلة 2 • 3–4 أشهر',
    titleAr: 'الروبوتات المتقدمة',
    descAr: 'تصميم الروبوت، التحكم بالمحركات، تتبّع الخط والمتاهات.',
    image: '/images/academy/stage-2.jpg',
    fallback: '/images/cards/month-4-robotics.jpg',
    action: 'program' as const,
  },
  {
    stage: 'المرحلة 3 • 3–4 أشهر',
    titleAr: 'Python و Raspberry Pi',
    descAr: 'الانتقال إلى الحواسيب المصغّرة، Linux، ودمج الكاميرات.',
    image: '/images/academy/stage-3.jpg',
    fallback: '/images/cards/month-5-python.jpg',
    action: 'program' as const,
  },
  {
    stage: 'المرحلة 4 • 3–4 أشهر',
    titleAr: 'الذكاء الاصطناعي والرؤية',
    descAr: 'تصنيف الصور، حركات اليد، اكتشاف الأشياء والأوامر الصوتية.',
    image: '/images/academy/stage-4.jpg',
    fallback: '/images/cards/month-6-ai.jpg',
    action: 'program' as const,
  },
  {
    stage: 'المرحلة 5 • مشروع التخرّج',
    titleAr: 'AI Explorer Robot',
    descAr: 'بناء روبوت ذكي متكامل يرى بالكاميرا ويتبع الأهداف ويتجنب العوائق.',
    image: '/images/academy/cta.jpg',
    fallback: '/images/cards/month-6-ai.jpg',
    action: 'program' as const,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateToProgram,
  onNavigateToMap,
  onNavigateToProjects,
  onNavigateToLesson,
}) => {
  return (
    <div className="bg-white text-[#0B2341]">
      {/* 1. PRESTIGE SPLIT HERO (Bright Future International Academy Architecture) */}
      <section className="relative bg-[#F8F7F4] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-20 lg:pt-14 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Right Column (RTL): Authoritative 2-Line Navy + Gold Display Headline */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-right">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.18] tracking-tight">
              <span className="block text-[#0B2341]">نصنع العقول الفضولية.</span>
              <span className="block text-[#D4A024]">ونبني مبتكري المستقبل.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#526072] font-medium max-w-lg mx-auto lg:mx-0 leading-[1.85]">
              أكاديمية عملية منظّمة تقود الأطفال من أول دارة <strong className="text-[#0B2341]">Arduino UNO</strong> عبر الروبوتات و<strong className="text-[#0B2341]">Python</strong> حتى بناء روبوت ذكي مدعوم بالذكاء الاصطناعي.
            </p>

            {/* Two Crisp Rectangular Buttons (Exact Bright Future Pattern) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onNavigateToProgram();
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <span>استكشف البرنامج</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onNavigateToMap();
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md bg-white hover:bg-slate-50 text-[#0B2341] border border-[#0B2341]/25 font-bold text-sm transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#D4A024] fill-[#D4A024]" />
                <span>تصفّح الحصص</span>
              </button>
            </div>
          </div>

          {/* Left Column (RTL): Crisp Sunlit Classroom Photo + Subtle Gold Seal */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden shadow-[0_20px_45px_-15px_rgba(11,35,65,0.2)] border border-white aspect-[16/10] bg-slate-100">
              <img
                src="/images/academy/hero.jpg"
                onError={(e) => {
                  e.currentTarget.src = '/images/cards/hero-eduplay.jpg';
                }}
                alt="طلاب أكاديمية المبتكرون الصغار يبنون مشاريع Arduino والروبوتات"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Subtle Floating Gold Seal Badge (Matching 'A Legacy of Excellence') */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-4 -left-3 bg-white rounded-xl shadow-edu-card border border-slate-100 px-4 py-3">
              <span className="w-10 h-10 rounded-full bg-[#FDF6E3] border border-[#E5B43B]/60 flex items-center justify-center text-[#C8941D] shrink-0">
                <Award className="w-5 h-5" />
              </span>
              <div className="leading-tight">
                <span className="block text-xs font-black text-[#0B2341]">مسار أكاديمي متكامل</span>
                <span className="block text-[11px] font-bold text-[#9A7214]">5 مراحل • Arduino → AI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING DEEP NAVY 5-PILLAR RIBBON (Exact Bright Future Signature Strip) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 -mt-10 relative z-10">
        <div className="rounded-xl bg-[#0B2341] text-white px-6 py-7 shadow-[0_18px_38px_-12px_rgba(11,35,65,0.35)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {FIVE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.titleAr} className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-full border border-[#D4A024]/55 flex items-center justify-center text-[#E5B43B] shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="space-y-1">
                  <h2 className="text-sm font-black text-white">{pillar.titleAr}</h2>
                  <p className="text-xs text-white/70 leading-relaxed">{pillar.descAr}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. ABOUT OUR ACADEMY SPLIT BAND (White Surface — Exact 3-Column Balance) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Right (5 cols): Editorial Copy + CTA + Inline Outline Counters */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[11px] font-black tracking-[0.14em] text-[#C8941D] uppercase block">
              عن الأكاديمية
            </span>

            <h2 className="text-3xl sm:text-4xl font-black leading-[1.22]">
              <span className="block text-[#0B2341]">التميّز في الهندسة</span>
              <span className="block text-[#D4A024]">وصناعة المبتكرين</span>
            </h2>

            <p className="text-sm sm:text-base text-[#526072] font-medium leading-[1.85]">
              لا نكتفي بتعليم الأطفال توصيل الأسلاك — بل ندرّبهم على التفكير الهندسي خطوة بخطوة:
              كيف يصمّمون الفكرة، يبنون الروبوت، يبرمجونه، ويجعلونه ذكياً يتفاعل مع العالم.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onNavigateToProgram();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>تعرّف على المسار الكامل</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            {/* 3 Clean Inline Counters (Matching 25+ / 1500+ / 100+) */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4">
              <div>
                <div className="text-xl font-black font-mono text-[#0B2341]">5</div>
                <div className="text-[11px] font-bold text-slate-500">مراحل أكاديمية</div>
              </div>
              <div>
                <div className="text-xl font-black font-mono text-[#0B2341]">24+</div>
                <div className="text-[11px] font-bold text-slate-500">حصة تطبيقية</div>
              </div>
              <div>
                <div className="text-xl font-black font-mono text-[#0B2341]">31+</div>
                <div className="text-[11px] font-bold text-slate-500">مكوّن حقيقي</div>
              </div>
            </div>
          </div>

          {/* Center (4 cols): Clean Architectural STEM Lab Photo */}
          <div className="lg:col-span-4">
            <div className="rounded-xl overflow-hidden shadow-edu-card border border-slate-100 aspect-[4/3] bg-slate-100">
              <img
                src="/images/academy/lab.jpg"
                onError={(e) => {
                  e.currentTarget.src = '/images/cards/month-3-electronics.jpg';
                }}
                alt="مختبر الروبوتات والإلكترونيات في أكاديمية المبتكرون الصغار"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Left (3 cols): 3 Crisp Stacked Stat Cards (Matching 15:1, 30+, 20+) */}
          <div className="lg:col-span-3 space-y-3.5">
            <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-4">
              <span className="w-11 h-11 rounded-lg bg-[#F8F7F4] text-[#0B2341] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <div className="text-lg font-black font-mono text-[#0B2341]">8–14</div>
                <div className="text-xs font-medium text-slate-500">الفئة العمرية المستهدفة</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-4">
              <span className="w-11 h-11 rounded-lg bg-[#FDF6E3] text-[#C8941D] flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5" />
              </span>
              <div>
                <div className="text-lg font-black font-mono text-[#0B2341]">31+</div>
                <div className="text-xs font-medium text-slate-500">قطعة ومستشعر في المختبر</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-4">
              <span className="w-11 h-11 rounded-lg bg-[#F8F7F4] text-[#0B2341] flex items-center justify-center shrink-0">
                <Brain className="w-5 h-5" />
              </span>
              <div>
                <div className="text-lg font-black font-mono text-[#0B2341]">AI</div>
                <div className="text-xs font-medium text-slate-500">مشروع AI Explorer Robot</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DISCOVER OUR PROGRAMS — 5 CLEAN UNIFORM CARDS IN ONE ROW (Warm Ivory Surface) */}
      <section className="bg-[#F8F7F4] py-16 sm:py-20 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-[11px] font-black tracking-[0.14em] text-[#C8941D] uppercase block">
              المسار الأكاديمي
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B2341]">
              اكتشف المراحل الخمس
            </h2>
            <p className="text-sm text-[#526072] font-medium">
              منهج متدرّج يبدأ بالإلكترونيات وينتهي ببناء روبوتات ذكية ترى وتتفاعل مع محيطها.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ACADEMY_PROGRAMS.map((prog) => (
              <article
                key={prog.titleAr}
                onClick={() => {
                  soundFx.playClick();
                  if (prog.action === 'map') onNavigateToMap();
                  else onNavigateToProgram();
                }}
                className="group cursor-pointer rounded-xl bg-white border border-slate-200/80 shadow-xs hover:shadow-edu-hover overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={prog.image}
                      onError={(e) => {
                        e.currentTarget.src = prog.fallback;
                      }}
                      alt={prog.titleAr}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="text-sm sm:text-[15px] font-black text-[#0B2341] leading-snug">
                      {prog.titleAr}
                    </h3>
                    <p className="text-xs text-[#526072] font-medium leading-relaxed line-clamp-3">
                      {prog.descAr}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-1 text-[11px] font-black text-[#C8941D]">
                  {prog.stage}
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onNavigateToProgram();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <span>استعرض كل تفاصيل البرنامج</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. DEEP NAVY 5-METRIC STATS BAR */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-xl bg-[#0B2341] text-white px-6 py-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: Layers, val: '5', label: 'مراحل متكاملة' },
              { icon: BookOpen, val: '24', label: 'حصة تأسيسية' },
              { icon: Cpu, val: '31+', label: 'مكوّن إلكتروني' },
              { icon: Code2, val: 'C++ / Py', label: 'لغات برمجة حقيقية' },
              { icon: Award, val: '100%', label: 'تطبيق عملي ومشاريع' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center gap-3.5 justify-center sm:justify-start">
                  <Icon className="w-7 h-7 text-[#E5B43B] shrink-0 stroke-[1.6]" />
                  <div>
                    <div className="text-xl sm:text-2xl font-black font-mono text-white leading-none">
                      {stat.val}
                    </div>
                    <div className="text-[11px] font-medium text-white/70 mt-1">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. SPLIT CALL-TO-ACTION BANNER (Begin Your Journey) */}
      <section className="bg-[#F8F7F4] border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 h-64 sm:h-80 lg:h-[360px] w-full overflow-hidden bg-slate-200">
            <img
              src="/images/academy/cta.jpg"
              onError={(e) => {
                e.currentTarget.src = '/images/cards/lesson-3-piano.jpg';
              }}
              alt="أطفال يتعاونون في بناء وبرمجة الروبوت"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 px-6 sm:px-12 py-12 space-y-5">
            <span className="text-[11px] font-black tracking-[0.14em] text-[#C8941D] uppercase block">
              ابدأ اليوم
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B2341] leading-[1.22]">
              ابدأ رحلتك نحو
              <br />
              <span className="text-[#D4A024]">مستقبل الابتكار</span>
            </h2>
            <p className="text-sm sm:text-base text-[#526072] font-medium leading-relaxed max-w-md">
              افتح الحصة الأولى مباشرة بشرائح واضحة ومحرّر كود وتجارب تفاعلية، أو استعرض المشاريع التي سيبنيها الأطفال.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onNavigateToLesson(1, 'lesson');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E0AE2C] hover:bg-[#C9971A] text-[#0B2341] font-black text-sm transition-colors cursor-pointer"
              >
                <span>ابدأ الحصة الأولى</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onNavigateToProjects();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white hover:bg-slate-50 text-[#0B2341] border border-[#0B2341]/25 font-bold text-sm transition-colors cursor-pointer"
              >
                <span>استعرض المشاريع</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
