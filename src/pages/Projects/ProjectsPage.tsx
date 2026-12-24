import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { SlidePart } from '../../components/presentation/types';
import { soundFx } from '../../services/sound/webAudio';

interface ProjectsPageProps {
  onSelectLesson: (week: number, part?: SlidePart) => void;
}

type ProjectLevel = 'beginner' | 'intermediate' | 'advanced';

interface ShowcaseProject {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  level: ProjectLevel;
  levelLabelAr: string;
  month: number;
  weekRef: number;
  image: string;
  tags: string[];
}

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'speed-duel',
    titleAr: 'تحدّي الأسرع (1 ضد 1)',
    titleEn: '2-Player Speed Duel',
    descriptionAr: 'لعبة تنافسية بزرين ومصباحين وطنان تقيس سرعة استجابة اللاعبين بالملي ثانية عبر millis().',
    level: 'beginner',
    levelLabelAr: 'مبتدئ',
    month: 1,
    weekRef: 1,
    image: '/images/academy/hero.jpg',
    tags: ['Push Buttons', 'LEDs', 'millis()'],
  },
  {
    id: 'memory-challenge',
    titleAr: 'لعبة تحدّي الذاكرة (3 ألوان)',
    titleEn: '3-Color Memory Game',
    descriptionAr: 'يولّد الآردوينو تسلسلاً عشوائياً من الأضواء والنغمات وعلى الطفل تكراره باستخدام المصفوفات.',
    level: 'beginner',
    levelLabelAr: 'مبتدئ',
    month: 1,
    weekRef: 2,
    image: '/images/academy/lab.jpg',
    tags: ['Arrays', 'random()', 'Buzzer'],
  },
  {
    id: 'led-chaser',
    titleAr: 'شريط الأضواء المتتابع (Loops)',
    titleEn: 'Infinite LED Chaser',
    descriptionAr: 'تأثيرات ضوئية متتالية لـ 5 مصابيح LED يتم التحكم بسرعتها ونمطها عبر حلقات for و while.',
    level: 'beginner',
    levelLabelAr: 'مبتدئ',
    month: 1,
    weekRef: 3,
    image: '/images/academy/stage-1.jpg',
    tags: ['For Loop', 'LED Strip', '220Ω'],
  },
  {
    id: 'dj-piano',
    titleAr: 'بيانو الـ DJ الذكي (مرحلتان)',
    titleEn: 'Smart DJ Arduino Piano',
    descriptionAr: 'بيانو بـ 5 أزرار يعزف 4 نغمات مع زر الأركيد ومقبض Potentiometer على A0 لتغيير حدة الصوت.',
    level: 'beginner',
    levelLabelAr: 'مبتدئ',
    month: 1,
    weekRef: 4,
    image: '/images/academy/proj-breadboard.jpg',
    tags: ['tone()', 'Potentiometer', 'map()'],
  },
  {
    id: 'rain-roof',
    titleAr: 'مظلة المطر الذكية والإنذار (مرحلتان)',
    titleEn: 'Smart Rain Roof & Alarm System',
    descriptionAr: 'في الجفاف يضيء الليد الأخضر (D6) والمظلة مفتوحة، وعند لمس الماء (A0) يدور السيرفو (D9) ويشتعل الأحمر (D7) والبازر (D8).',
    level: 'beginner',
    levelLabelAr: 'مبتدئ',
    month: 2,
    weekRef: 5,
    image: '/images/academy/stage-2.jpg',
    tags: ['Water Sensor', 'SG90 Servo', 'LEDs & Buzzer'],
  },
  {
    id: 'night-light',
    titleAr: 'المصباح الليلي التلقائي',
    titleEn: 'Automatic Night Light',
    descriptionAr: 'نظام إنارة ذكي يستخدم حساس الضوء LDR ليشتعل تلقائياً عند حلول الظلام ويوفر الطاقة نهاراً.',
    level: 'intermediate',
    levelLabelAr: 'متوسط',
    month: 3,
    weekRef: 11,
    image: '/images/academy/stage-1.jpg',
    tags: ['LDR Sensor', 'analogRead()', 'LED'],
  },
  {
    id: 'distance-radar',
    titleAr: 'رادار قياس المسافة الذكي',
    titleEn: 'Distance Detection System',
    descriptionAr: 'يكشف الأجسام القريبة بحساس Ultrasonic HC-SR04 ويصدر تنبيهاً صوتياً متسارعاً عند الاقتراب.',
    level: 'intermediate',
    levelLabelAr: 'متوسط',
    month: 3,
    weekRef: 12,
    image: '/images/academy/proj-breadboard.jpg',
    tags: ['HC-SR04', 'Ultrasonic', 'Buzzer'],
  },
  {
    id: 'smart-parking',
    titleAr: 'نظام المواقف الذكي (Servo)',
    titleEn: 'Smart Parking System',
    descriptionAr: 'بوابة مواقف آلية تُفتح وتُغلق بسلاسة عبر محرك Servo Motor عند استشعار اقتراب سيارة.',
    level: 'intermediate',
    levelLabelAr: 'متوسط',
    month: 4,
    weekRef: 13,
    image: '/images/academy/stage-2.jpg',
    tags: ['Servo Motor', 'Ultrasonic', 'Gate'],
  },
  {
    id: 'obstacle-robot',
    titleAr: 'روبوت تفادي العقبات والمنزل الذكي',
    titleEn: 'Obstacle Avoiding Robot',
    descriptionAr: 'مركبة روبوتية ذاتية القيادة تتفادى العوائق تلقائياً وتُمهّد لمشروع التخرج في المنزل الذكي IoT.',
    level: 'advanced',
    levelLabelAr: 'متقدّم',
    month: 4,
    weekRef: 16,
    image: '/images/academy/cta.jpg',
    tags: ['DC Motors', 'Ultrasonic', 'Robotics'],
  },
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onSelectLesson }) => {
  const [levelFilter, setLevelFilter] = useState<ProjectLevel | 'all'>('all');

  const visibleProjects = SHOWCASE_PROJECTS.filter(
    (p) => levelFilter === 'all' || p.level === levelFilter
  );

  return (
    <div className="bg-white text-[#0B2341]">
      {/* Prestige Navy Header Banner */}
      <section className="bg-[#0B2341] text-white py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-2">
          <span className="text-[11px] font-black tracking-[0.16em] text-[#E5B43B] uppercase block">
            Projects Showcase • معرض الإنجازات
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            مشاريع <span className="text-[#E5B43B]">المبتكرون الصغار</span>
          </h1>
          <p className="text-sm sm:text-base text-white/75 font-medium max-w-2xl">
            المشاريع العملية التي يصمّمها ويبنيها الأطفال خلال مسار الأكاديمية — اضغط على أي مشروع للانتقال مباشرة إلى حصته.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-8">
        {/* Level Filter */}
        <div className="flex items-center gap-2 flex-wrap pb-4 border-b border-slate-200/80">
          {[
            { id: 'all', label: `كل المشاريع (${SHOWCASE_PROJECTS.length})` },
            { id: 'beginner', label: 'مبتدئ' },
            { id: 'intermediate', label: 'متوسط' },
            { id: 'advanced', label: 'متقدّم' },
          ].map((item) => {
            const isSelected = levelFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setLevelFilter(item.id as ProjectLevel | 'all');
                }}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B2341] text-white'
                    : 'bg-[#F8F7F4] border border-slate-200 text-slate-600 hover:border-[#0B2341]/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Projects Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.id}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={() => onSelectLesson(project.weekRef, 'lesson')}
              className="group cursor-pointer rounded-xl bg-white border border-slate-200/80 shadow-xs hover:shadow-edu-hover overflow-hidden flex flex-col justify-between transition-all"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.titleAr}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded bg-[#0B2341]/90 text-[#E5B43B] text-[11px] font-black">
                    {project.levelLabelAr}
                  </span>
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/95 text-[#0B2341] text-[10px] font-black">
                    الحصة {project.weekRef}
                  </span>
                </div>

                <div className="p-4 space-y-2.5">
                  <div>
                    <h2 className="text-base font-black text-[#0B2341] group-hover:text-[#C8941D] transition-colors leading-snug">
                      {project.titleAr}
                    </h2>
                    <p className="text-[11px] font-mono font-bold text-slate-400" dir="ltr">
                      {project.titleEn}
                    </p>
                  </div>

                  <p className="text-xs text-[#526072] font-medium leading-relaxed line-clamp-3">
                    {project.descriptionAr}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        dir="ltr"
                        className="px-2 py-0.5 rounded bg-[#F8F7F4] border border-slate-200/80 text-slate-600 font-mono text-[10px] font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-xs font-black text-[#0B2341] group-hover:text-[#C8941D] transition-colors">
                  <span>افتح الحصة المرتبطة</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </span>
                <span className="text-[11px] font-bold text-[#C8941D]">
                  القسم {project.month}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};
