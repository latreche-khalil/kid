import React, { useEffect, useState } from 'react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { toast } from 'sonner';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Download,
  Printer,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { LessonDetail } from '../../types/curriculum';
import { PresentationSlide } from './types';
import { FormattedText, stripEmojis } from '../common/FormattedText';
import { TodayConceptLab } from '../lesson/TodayConceptLab';
import { ArduinoCodeEditor } from './ArduinoCodeEditor';
import { getLessonCardImage } from '../../data/curriculum/cardArtwork';
import {
  findLibraryComponentByText,
  LibraryComponent,
} from '../../data/componentsLibrary';
import { soundFx } from '../../services/sound/webAudio';

interface LessonSlidesProps {
  lesson: LessonDetail;
  slide: PresentationSlide;
  monthLabelAr: string;
  stageId?: string;
  stageLabelAr?: string;
  stageFileName?: string;
  hasQuiz?: boolean;
  nextStageLabelAr?: string;
  onNextStage?: () => void;
  onStartPresentation: () => void;
  onJumpToQuiz: () => void;
}

/**
 * Renders a concept bullet cleanly: if it includes a multi-word C++ statement
 * (e.g. `int shift = map(...);` or `tone(9, freq + shift);`), splits the code
 * onto its own crisp LTR line so Arabic RTL punctuation never scrambles it.
 */
const ConceptBullet: React.FC<{ text: string }> = ({ text }) => {
  const cleaned = stripEmojis(text);
  const stmtMatch = cleaned.match(/`([^`]*(?:;|=|map\(|tone\(|analogRead\(|digitalWrite\()[^`]*)`/);

  if (stmtMatch && stmtMatch[1].length >= 16) {
    const codeStmt = stmtMatch[1].trim();
    const proseOnly = cleaned
      .replace(stmtMatch[0], '')
      .replace(/[:!،.]\s*$/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();

    return (
      <div className="space-y-2 flex-1 min-w-0">
        {proseOnly && (
          <div className="text-sm sm:text-[15px] font-semibold text-[#0B2341] leading-relaxed">
            <FormattedText text={proseOnly} />
          </div>
        )}
        <pre
          dir="ltr"
          className="px-3.5 py-2 rounded-md bg-[#F8F7F4] border border-slate-200/90 font-mono text-xs sm:text-[13px] font-semibold text-[#0B2341] overflow-x-auto leading-relaxed"
        >
          <code>{codeStmt}</code>
        </pre>
      </div>
    );
  }

  return (
    <span className="text-sm sm:text-[15px] font-semibold text-[#0B2341] leading-relaxed">
      <FormattedText text={cleaned} />
    </span>
  );
};

interface ClassroomTestGuide {
  expectedAr: string[];
  problems: { issue: string; fix: string }[];
  challengeAr: string;
}

function getClassroomTestAndFixes(week: number, stageId?: string): ClassroomTestGuide {
  if (week === 1) {
    return {
      expectedAr: [
        'بعد الصافرة، أسرع لاعب يضغط زره تشتعل لمبته فوراً.',
        'الضغط قبل الصافرة يُكتشف تلقائياً عبر `millis()`.',
      ],
      problems: [
        { issue: 'اللمبة لا تضيء', fix: 'تحقق من الطويلة `(+)` ومقاومة `220Ω` وسلك `GND`.' },
        { issue: 'الزر مضغوط دائماً', fix: 'استخدم `INPUT_PULLUP` ووصّل الطرف الثاني في `GND`.' },
        { issue: 'لا يوجد صوت', fix: 'وصّل `(+)` للطنان في `D9` و`(-)` في `GND`.' },
      ],
      challengeAr: 'غيّر مدة الانتظار العشوائي في الكود إلى 2–5 ثوانٍ.',
    };
  }
  if (week === 2) {
    return {
      expectedAr: [
        'تومض الألوان الثلاثة عشوائياً، ثم تكرّرها بالأزرار بنفس الترتيب.',
        'كل جولة ناجحة تضيف لوناً جديداً تلقائياً.',
      ],
      problems: [
        { issue: 'زر يشغّل لوناً خطأ', fix: 'طابق أرقام `btnPins` مع `ledPins`.' },
        { issue: 'لمبة لا تضيء', fix: 'افحص مقاومة `220Ω` وسلك `GND`.' },
        { issue: 'التسلسل يتكرر دائماً', fix: 'أضف `randomSeed(analogRead(A0));` في `setup()`.' },
      ],
      challengeAr: 'سرّع عرض الأضواء قليلاً مع كل مستوى جديد.',
    };
  }
  if (week === 4 && stageId === 'stage-2') {
    return {
      expectedAr: [
        '`D2–D5` تعزف النغمات.\nلفّ المقبض (`A0`) يغيّر حدة الصوت بسلاسة.',
        'الزر الخامس (`D6`) يبدّل بين البيانو والأركيد.',
      ],
      problems: [
        { issue: 'المقبض لا يغيّر الصوت', fix: 'الأوسط في `A0`.\nالجانبيان في `5V` و`GND`.' },
        { issue: 'الصوت لا يتوقف', fix: 'أضف `else noTone(9);` في نهاية `loop()`.' },
        { issue: 'زر لا يعزف', fix: 'افحص سلكه الموصول بالخط السالب `(-)`.' },
      ],
      challengeAr: 'غيّر أرقام `map()` إلى `(-150, 350)` ولاحظ اتساع مدى الصوت.',
    };
  }
  if (week === 4) {
    return {
      expectedAr: [
        '`D2–D5` تعزف (دو، ري، مي، فا).\nيتوقف الصوت فور رفع اليد.',
        'الزر الخامس (`D6`) يبدّل بين البيانو والأركيد (`freq * 2`).',
      ],
      problems: [
        { issue: 'لا يوجد صوت', fix: 'وصّل `(+)` في `D9` و`(-)` في `GND`.' },
        { issue: 'الصوت لا يتوقف', fix: 'تحقق من `else noTone(9);` و`INPUT_PULLUP`.' },
        { issue: 'الزر الأول على `D1` في الصورة', fix: 'وصّل الأزرار على `D2–D6` في الدارة الحقيقية.' },
      ],
      challengeAr: 'أضف لحناً ترحيبياً قصيراً داخل `setup()`.',
    };
  }
  if (week === 5 && stageId === 'stage-2') {
    return {
      expectedAr: [
        'في الجفاف (`water <= 300`):\nتفتح المظلة (`0°`).\nيضيء الليد الأخضر (`D6`) كإشارة أمان، وينطفئ الأحمر والبازر.',
        'عند لمس الماء (`water > 300`):\nيدور السيرفو (`90°`) وينطفئ الأخضر.\nيشتعل الليد الأحمر (`D7`) ويصفر البازر (`D8`).',
      ],
      problems: [
        { issue: 'الأخضر أو الأحمر لا يشتعل', fix: 'الرجل الطويلة `(+)` في `D6` للأخضر و`D7` للأحمر.\nالقصيرة `(-)` عبر مقاومة `220Ω` إلى `GND`.' },
        { issue: 'الأخضر والأحمر مشتعلان معاً', fix: 'تأكد من كتابة `digitalWrite(LED_GREEN, LOW);` داخل `if`.' },
        { issue: 'البازر لا يتوقف بعد التجفيف', fix: 'تأكد من وجود `noTone(BUZZER);` داخل `else`.' },
      ],
      challengeAr: 'اجعل الليد الأحمر يومض والصوت يتقطع كل `200ms` أثناء المطر.',
    };
  }
  if (week === 5) {
    return {
      expectedAr: [
        'عند ملامسة الماء (`water > 300`) يدور السيرفو إلى `90°` فوراً.',
        'عند تجفيف الحساس (`water <= 300`) يعود السيرفو إلى `0°` لفتح المظلة.',
      ],
      problems: [
        { issue: 'السيرفو لا يتحرك', fix: 'البني في `GND`.\nالأحمر في `5V`.\nالبرتقالي في `D9`.' },
        { issue: 'الحساس لا يشعر بالماء', fix: 'افتح `Serial Monitor` (`9600`).\nعدّل العتبة `300` حسب الرقم الظاهر.' },
        { issue: 'السيرفو يهتز أو يعلّق', fix: 'ثبّت سلكَي `5V` و`GND`.\nجفّف الجزء العلوي `S + -`.' },
      ],
      challengeAr: 'انتقل للمرحلة 2 لإضافة الليد الأحمر والبازر لإنذار المطر المتكامل.',
    };
  }
  return {
    expectedAr: [
      'بعد رفع الكود، تعمل عناصر المشروع وفق المنطق المبرمج.',
      'افتح `Serial Monitor` (`9600`) لمتابعة القراءات.',
    ],
    problems: [
      { issue: 'الدارة لا تعمل', fix: 'افحص سلك `GND` وثبات القطع في الـ Breadboard.' },
      { issue: 'لمبة LED لا تضيء', fix: 'افحص الرجل الطويلة `(+)` ومقاومة `220Ω` ورقم المنفذ.' },
      { issue: 'فشل رفع الكود', fix: 'اختر `Arduino Uno` ومنفذ `COM` الصحيح من `Tools`.' },
    ],
    challengeAr: 'عدّل قيمة `delay()` ولاحظ تغيّر سرعة المشروع.',
  };
}

/**
 * Crisp 1-row visual concept diagram for instant understanding on classroom projectors.
 */
const ConceptVisualStrip: React.FC<{ week: number; stageId?: string }> = ({
  week,
  stageId,
}) => {
  if (week === 1) {
    return (
      <div className="rounded-xl bg-[#F8F7F4] border border-slate-200/80 p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-rose-700">
            <span className="font-mono" dir="ltr">delay(3000)</span>
            <span>يتجمّد ولا يقرأ الأزرار</span>
          </div>
          <div className="h-2.5 rounded bg-rose-200 overflow-hidden">
            <div className="h-full w-full bg-rose-500/70" />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[#0B2341]">
            <span className="font-mono" dir="ltr">millis()</span>
            <span className="text-emerald-700">يعدّ الوقت ويراقب D2 و D3 معاً</span>
          </div>
          <div className="grid grid-cols-6 gap-1 h-2.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="rounded bg-[#0B2341]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (week === 2) {
    return (
      <div className="rounded-xl bg-[#F8F7F4] border border-slate-200/80 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-black text-[#C8941D]">شكل المصفوفة في الذاكرة</span>
        <div className="flex items-center gap-2 font-mono text-xs font-bold" dir="ltr">
          {[
            { idx: 0, val: '0 أحمر', dot: '#DC2626' },
            { idx: 1, val: '1 أخضر', dot: '#059669' },
            { idx: 2, val: '2 أزرق', dot: '#2563EB' },
          ].map((cell) => (
            <span
              key={cell.idx}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-slate-200 text-[#0B2341]"
            >
              <span className="text-slate-400">[{cell.idx}]</span>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cell.dot }} />
              <span className="font-sans">{cell.val}</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (week === 3) {
    return (
      <div className="rounded-xl bg-[#F8F7F4] border border-slate-200/80 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-black text-[#C8941D]">مسار عدّاد حلقة for</span>
        <div className="flex items-center gap-1.5 font-mono text-xs font-black" dir="ltr">
          {[0, 1, 2, 3, 4].map((n) => (
            <React.Fragment key={n}>
              <span className="px-2.5 py-1 rounded bg-[#0B2341] text-[#E5B43B]">i={n}</span>
              {n < 4 && <span className="text-slate-400">→</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (week === 4 && stageId === 'stage-2') {
    return (
      <div className="rounded-xl bg-[#F8F7F4] border border-slate-200/80 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs font-bold" dir="ltr">
        <div className="flex items-center gap-2 text-[#0B2341]">
          <span className="px-2 py-0.5 rounded bg-white border border-slate-200">A0: 0</span>
          <span className="text-slate-400">───────</span>
          <span className="px-2 py-0.5 rounded bg-white border border-slate-200">1023</span>
        </div>
        <span className="px-3 py-1 rounded bg-[#0B2341] text-[#E5B43B] font-black">
          map(knob, 0, 1023, -100, 200)
        </span>
        <div className="flex items-center gap-2 text-[#0B2341]">
          <span className="px-2 py-0.5 rounded bg-[#FDF6E3] border border-[#E5B43B]/60">-100 Hz</span>
          <span className="text-slate-400">───────</span>
          <span className="px-2 py-0.5 rounded bg-[#FDF6E3] border border-[#E5B43B]/60">+200 Hz</span>
        </div>
      </div>
    );
  }

  if (week === 4) {
    return (
      <div className="rounded-xl bg-[#F8F7F4] border border-slate-200/80 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-black text-[#C8941D]">سلّم الترددات (Hz)</span>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {[
            { ar: 'دو', pin: 'D2', hz: '262 Hz' },
            { ar: 'ري', pin: 'D3', hz: '294 Hz' },
            { ar: 'مي', pin: 'D4', hz: '330 Hz' },
            { ar: 'فا', pin: 'D5', hz: '349 Hz' },
          ].map((n) => (
            <span
              key={n.pin}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-slate-200 text-[#0B2341]"
            >
              <span>{n.ar}</span>
              <span className="font-mono text-[#C8941D]" dir="ltr">{n.hz}</span>
            </span>
          ))}
          <span className="px-2.5 py-1 rounded bg-[#0B2341] text-[#E5B43B] font-mono text-[11px]" dir="ltr">
            D6: ×2 Arcade
          </span>
        </div>
      </div>
    );
  }

  if (week === 5 && stageId === 'stage-2') {
    return (
      <div className="rounded-xl bg-[#F8F7F4] border border-slate-200/80 px-5 py-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-emerald-600 text-white font-black">
            جاف وآمن
          </span>
          <span className="px-2 py-1 rounded bg-white border border-emerald-200 text-emerald-700 font-mono" dir="ltr">
            D6 Green ON
          </span>
          <span className="px-2 py-1 rounded bg-white border border-slate-200 text-[#0B2341] font-mono" dir="ltr">
            D9: 0°
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-[#0B2341] text-[#E5B43B] font-black">
            مطر &gt; 300
          </span>
          <span className="px-2 py-1 rounded bg-rose-50 border border-rose-200 text-rose-700 font-mono" dir="ltr">
            D7 Red ON
          </span>
          <span className="px-2 py-1 rounded bg-violet-50 border border-violet-200 text-violet-700 font-mono" dir="ltr">
            D8 Buzzer
          </span>
          <span className="px-2 py-1 rounded bg-white border border-slate-200 text-[#0B2341] font-mono" dir="ltr">
            D9: 90°
          </span>
        </div>
      </div>
    );
  }

  if (week === 5) {
    return (
      <div className="rounded-xl bg-[#F8F7F4] border border-slate-200/80 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold">
        <span className="px-3 py-1.5 rounded bg-white border border-slate-200 text-[#0B2341] font-mono" dir="ltr">
          Water Sensor (A0)
        </span>
        <span className="text-slate-400 hidden sm:inline">→</span>
        <span className="px-3 py-1.5 rounded bg-[#0B2341] text-[#E5B43B] font-mono font-black" dir="ltr">
          if (water &gt; 300)
        </span>
        <span className="text-slate-400 hidden sm:inline">→</span>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1.5 rounded bg-[#FDF6E3] border border-[#E5B43B]/60 text-[#0B2341]">
            مطر: <code className="font-mono" dir="ltr">write(90)</code>
          </span>
          <span className="px-2.5 py-1.5 rounded bg-white border border-slate-200 text-[#526072]">
            جاف: <code className="font-mono" dir="ltr">write(0)</code>
          </span>
        </div>
      </div>
    );
  }

  return null;
};

export const LessonSlides: React.FC<LessonSlidesProps> = ({
  lesson,
  slide,
  monthLabelAr,
  stageId,
  stageLabelAr,
  stageFileName,
  hasQuiz = true,
  nextStageLabelAr,
  onNextStage,
  onStartPresentation,
  onJumpToQuiz,
}) => {
  const [activeWireStep, setActiveWireStep] = useState<number>(0);
  const [wiringMode, setWiringMode] = useState<'steps' | 'pinout'>('steps');
  const [inspectLibComp, setInspectLibComp] = useState<LibraryComponent | null>(null);

  useEffect(() => {
    setActiveWireStep(0);
    setWiringMode('steps');
    setInspectLibComp(null);
  }, [lesson.week, stageId, slide.id]);

  const sketchFileName =
    stageFileName ||
    (lesson.week === 1
      ? 'speed_duel.ino'
      : lesson.week === 2
      ? 'memory_game.ino'
      : lesson.week === 4
      ? 'piano_5buttons.ino'
      : lesson.week === 5
      ? 'rain_roof_servo.ino'
      : `lesson_${String(lesson.week).padStart(2, '0')}.ino`);

  const handlePrintLessonPdf = () => {
    soundFx.playClick();
    toast.success('اختر "حفظ كـ PDF" من نافذة الطباعة لحفظ ورقة الحصة بالعربية');
    window.setTimeout(() => window.print(), 250);
  };

  // =========================================================================
  // 1. COVER SLIDE — Clean Editorial 2-Column Split (Zero Nested Boxes)
  // =========================================================================
  if (slide.kind === 'cover') {
    const coverImg = getLessonCardImage(lesson.week, lesson.month);

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-black tracking-[0.12em] text-[#C8941D]">
            {monthLabelAr} • الحصة {lesson.week}
            {stageLabelAr ? ` • ${stripEmojis(stageLabelAr)}` : ''}
          </p>

          <h1 className="text-3xl sm:text-5xl font-black text-[#0B2341] leading-[1.2]">
            <FormattedText text={lesson.missionNameAr} />
          </h1>

          <p className="text-base sm:text-lg font-medium text-[#526072] leading-relaxed">
            {lesson.titleAr}
          </p>

          <ul className="space-y-3 pt-4 border-t border-slate-200/80">
            {lesson.objectivesAr.slice(0, 3).map((obj, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base font-semibold text-[#0B2341] leading-relaxed"
              >
                <Check className="w-4 h-4 text-[#D4A024] shrink-0 mt-1.5 stroke-[2.5]" />
                <FormattedText text={obj} />
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <button
              type="button"
              onClick={onStartPresentation}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer"
            >
              <span>ابدأ الدرس</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-slate-200/80 aspect-[4/3] bg-slate-50">
            <img
              src={coverImg}
              alt={lesson.missionNameAr}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. PROJECT IDEA SLIDE — Pure Editorial Typography (ZERO Boxes)
  // =========================================================================
  if (slide.kind === 'idea') {
    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
            01 • فكرة المشروع
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0B2341] leading-tight">
            <FormattedText text={lesson.story.titleAr} />
          </h2>
        </div>

        <blockquote className="relative pr-6 py-1 text-lg sm:text-2xl font-bold text-[#0B2341] leading-[1.9]">
          <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1 bg-[#D4A024]" />
          <FormattedText text={lesson.story.contentAr[0] || lesson.storySnippetAr} />
        </blockquote>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-7 border-t border-slate-200">
          <div className="space-y-2.5">
            <h3 className="text-xs font-black tracking-[0.12em] text-[#C8941D]">
              التحدّي اليوم
            </h3>
            <div className="text-base sm:text-lg font-medium text-[#526072] leading-[1.85]">
              <FormattedText text={lesson.story.glitchActionAr} />
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-black tracking-[0.12em] text-[#0B2341]">
              دور Arduino UNO
            </h3>
            <div className="text-base sm:text-lg font-medium text-[#526072] leading-[1.85]">
              <FormattedText text={lesson.arduinoRoleAr} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. CORE CONCEPTS SLIDE — ONE Focused Concept Per Slide (Zero Crowding!)
  // =========================================================================
  if (slide.kind === 'concepts') {
    const sections = lesson.theory.sections.slice(0, 2);
    const secIdx = Math.min(slide.sectionIndex ?? 0, Math.max(0, sections.length - 1));
    const sec = sections[secIdx];
    const isLastConcept = secIdx === sections.length - 1;

    if (!sec) return null;

    const cleanHeading = stripEmojis(sec.headingAr).replace(/^\d+\.\s*/, '');

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
            المفهوم الأساسي • 0{secIdx + 1} من 0{sections.length}
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0B2341] leading-snug">
            <FormattedText text={cleanHeading} />
          </h2>
        </div>

        <article className="rounded-xl bg-white border border-slate-200/90 overflow-hidden">
          <div className={`h-1 w-full ${secIdx === 0 ? 'bg-[#0B2341]' : 'bg-[#D4A024]'}`} />
          <div className="p-6 sm:p-7 space-y-5">
            <div className="text-base sm:text-lg font-medium text-[#374151] leading-[1.9]">
              <FormattedText text={sec.contentAr} />
            </div>

            {sec.bulletPointsAr && sec.bulletPointsAr.length > 0 && (
              <ul className="space-y-3.5 pt-2 border-t border-slate-100">
                {sec.bulletPointsAr.slice(0, 3).map((bp, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4A024] shrink-0 mt-2.5" />
                    <ConceptBullet text={bp} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {sec.noteAr && (
            <div className="px-6 sm:px-7 py-3.5 bg-[#F8F7F4] border-t border-slate-200/70 text-xs sm:text-sm font-bold text-[#0B2341] leading-relaxed">
              <FormattedText text={sec.noteAr} />
            </div>
          )}
        </article>

        {/* Crisp 1-Row Visual Concept Diagram on the Final Concept Slide */}
        {isLastConcept && <ConceptVisualStrip week={lesson.week} stageId={stageId} />}
      </div>
    );
  }

  // =========================================================================
  // 4. INTERACTIVE EXPERIMENT / HOW IT WORKS SLIDE
  // =========================================================================
  if (slide.kind === 'interactive-concept') {
    if (lesson.week >= 1 && lesson.week <= 5) {
      return (
        <div className="space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
              03 • التجربة المباشرة
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
              {lesson.week === 1
                ? 'الفرق بين millis() و delay()'
                : lesson.week === 2
                ? 'كيف تحفظ المصفوفة ترتيب الألوان'
                : lesson.week === 3
                ? 'تجربة حلقة التكرار (for loop) مع 5 مصابيح LED'
                : lesson.week === 5
                ? stageId === 'stage-2'
                  ? 'اختبر إشارة الأمان الخضراء ونظام إنذار المطر'
                  : 'اختبر حساس الماء وحركة المظلة (SG90)'
                : stageId === 'stage-2'
                ? 'مقبض الـ DJ مع أزرار البيانو'
                : 'العزف المباشر على أزرار البيانو'}
            </h2>
          </div>
          <TodayConceptLab lesson={lesson} stageId={stageId} />
        </div>
      );
    }

    return (
      <div className="space-y-9">
        <div className="space-y-2">
          <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
            03 • آلية العمل
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0B2341]">
            كيف يعمل المشروع في 3 خطوات
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="pt-5 border-t-2 border-slate-200 space-y-2.5">
            <span className="font-mono text-xs font-black text-[#C8941D]" dir="ltr">
              01 • INPUT
            </span>
            <h3 className="text-xl font-black text-[#0B2341]">المدخلات</h3>
            <p className="text-base text-[#526072] font-medium leading-[1.85]">
              تستقبل اللوحة الإشارات من الأزرار أو الحساسات الموصولة بالدارة.
            </p>
          </div>

          <div className="pt-5 border-t-2 border-[#0B2341] space-y-2.5">
            <span className="font-mono text-xs font-black text-[#C8941D]" dir="ltr">
              02 • ARDUINO UNO
            </span>
            <h3 className="text-xl font-black text-[#0B2341]">المعالجة</h3>
            <p className="text-base text-[#0B2341] font-medium leading-[1.85]">
              <FormattedText text={lesson.arduinoRoleAr} />
            </p>
          </div>

          <div className="pt-5 border-t-2 border-[#D4A024] space-y-2.5">
            <span className="font-mono text-xs font-black text-[#C8941D]" dir="ltr">
              03 • OUTPUT
            </span>
            <h3 className="text-xl font-black text-[#0B2341]">المخرجات</h3>
            <p className="text-base text-[#526072] font-medium leading-[1.85]">
              تظهر النتيجة العملية فوراً بالضوء أو الصوت أو الحركة على الدارة.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5. REQUIRED COMPONENTS SLIDE — Clean Real Photo Grid
  // =========================================================================
  if (slide.kind === 'components') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2 pb-4 border-b border-slate-200/80">
          <div className="space-y-1">
            <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
              04 • المكونات المطلوبة
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
              قطع الدارة اليوم
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {lesson.week === 5 && (
              <a
                href="/downloads/rain-roof-clothes-cutouts.pdf"
                download="rain-roof-clothes-cutouts.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#FDF6E3] hover:bg-[#F8ECC8] border border-[#E5B43B]/70 text-xs font-black text-[#0B2341] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#C8941D]" />
                <span>قصاصات الملابس للطباعة (PDF)</span>
              </a>
            )}
            <span className="text-xs font-medium text-slate-400">
              اضغط على أي قطعة لشرحها السريع
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {lesson.components.map((comp) => {
            const libMatch = findLibraryComponentByText(`${comp.nameAr} ${comp.nameEn}`);
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => {
                  if (libMatch) {
                    soundFx.playClick();
                    setInspectLibComp(libMatch);
                  }
                }}
                className={`group text-right rounded-xl border border-slate-200/90 bg-white overflow-hidden flex flex-col justify-between transition-colors ${
                  libMatch ? 'hover:border-[#0B2341] cursor-pointer' : 'cursor-default'
                }`}
              >
                <div className="relative h-36 sm:h-40 w-full bg-white border-b border-slate-100 flex items-center justify-center p-2.5 overflow-hidden">
                  {libMatch?.image ? (
                    <img
                      src={libMatch.image}
                      alt={comp.nameAr}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                    />
                  ) : (
                    <span className="text-3xl">{libMatch ? libMatch.emoji : '⚙️'}</span>
                  )}
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#0B2341] text-[#E5B43B] font-mono text-xs font-black">
                    {comp.count}×
                  </span>
                </div>

                <div className="p-3.5 space-y-1">
                  <div className="font-black text-sm text-[#0B2341] leading-snug">
                    {comp.nameAr}
                  </div>
                  <p className="text-xs text-[#526072] font-medium leading-relaxed line-clamp-2">
                    {comp.roleAr}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Component Quick Reference Modal */}
        {inspectLibComp && (
          <div
            className="fixed inset-0 z-50 bg-[#0B2341]/55 flex items-center justify-center p-4"
            onClick={() => setInspectLibComp(null)}
            role="dialog"
            aria-modal="true"
            aria-label={inspectLibComp.nameAr}
          >
            <div
              className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-2xl p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-black text-[#0B2341]">
                    {inspectLibComp.nameAr}
                  </h3>
                  <p className="text-xs font-mono text-[#C8941D]" dir="ltr">
                    {inspectLibComp.nameEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectLibComp(null)}
                  className="w-8 h-8 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {inspectLibComp.image && (
                <div className="rounded-lg bg-white border border-slate-200 p-3 h-56 flex items-center justify-center">
                  <img
                    src={inspectLibComp.image}
                    alt={inspectLibComp.nameAr}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              <p className="text-sm font-semibold text-[#0B2341] leading-relaxed">
                <FormattedText text={inspectLibComp.whatIsItAr} />
              </p>
              <p className="text-sm font-medium text-[#526072] leading-relaxed">
                <FormattedText text={inspectLibComp.howItWorksAr} />
              </p>
              <div className="p-3.5 rounded-lg bg-[#FDF6E3] border-r-3 border-[#D4A024] text-xs font-bold text-[#0B2341]">
                <FormattedText text={inspectLibComp.safetyTipAr} />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 6. CIRCUIT ASSEMBLY — Side-by-Side Diagram + Steps / Instant Pinout Table
  // =========================================================================
  if (slide.kind === 'wiring') {
    const hasDiagram = Boolean(lesson.circuit.diagramImage);
    const steps = lesson.circuit.wiringSteps;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-slate-200/80">
          <div className="space-y-1">
            <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
              05 • خطوات التركيب
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
              توصيل الدارة خطوة بخطوة
            </h2>
          </div>

          <div className="inline-flex p-0.5 rounded-md bg-[#F8F7F4] border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setWiringMode('steps');
              }}
              className={`px-3.5 py-1.5 rounded transition-colors cursor-pointer ${
                wiringMode === 'steps'
                  ? 'bg-[#0B2341] text-white'
                  : 'text-slate-600 hover:text-[#0B2341]'
              }`}
            >
              خطوة بخطوة
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setWiringMode('pinout');
              }}
              className={`px-3.5 py-1.5 rounded transition-colors cursor-pointer ${
                wiringMode === 'pinout'
                  ? 'bg-[#0B2341] text-white'
                  : 'text-slate-600 hover:text-[#0B2341]'
              }`}
            >
              جدول المنافذ السريع
            </button>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${
            hasDiagram ? 'lg:grid-cols-12' : ''
          } gap-6 items-start`}
        >
          {/* Diagram Column with Subtle Zoom */}
          {hasDiagram && (
            <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 overflow-hidden">
              <TransformWrapper initialScale={1} minScale={1} maxScale={3.5}>
                {({ zoomIn, zoomOut, resetTransform }) => (
                  <div className="relative">
                    <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-0.5 bg-white/95 border border-slate-200 rounded-md p-0.5">
                      <button
                        type="button"
                        onClick={() => zoomIn()}
                        className="p-1.5 rounded hover:bg-slate-100 text-[#0B2341] cursor-pointer"
                        title="تكبير"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => zoomOut()}
                        className="p-1.5 rounded hover:bg-slate-100 text-[#0B2341] cursor-pointer"
                        title="تصغير"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => resetTransform()}
                        className="p-1.5 rounded hover:bg-slate-100 text-[#0B2341] cursor-pointer"
                        title="إعادة الحجم"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <TransformComponent
                      wrapperStyle={{ width: '100%', maxHeight: '420px' }}
                      contentStyle={{ width: '100%', display: 'flex', justifyContent: 'center' }}
                    >
                      <img
                        src={lesson.circuit.diagramImage}
                        alt={`مخطط توصيل دارة ${lesson.missionNameAr}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full max-h-[410px] object-contain p-3 select-none"
                      />
                    </TransformComponent>
                  </div>
                )}
              </TransformWrapper>
            </div>
          )}

          {/* Steps List OR Instant 2-Column Pinout Reference Table */}
          {wiringMode === 'pinout' ? (
            <div className={`${hasDiagram ? 'lg:col-span-5' : 'max-w-3xl'} rounded-xl border border-slate-200 overflow-hidden bg-white`}>
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-[#0B2341] text-white text-xs font-black">
                    <th className="py-3 px-4">القطعة</th>
                    <th className="py-3 px-4 text-left" dir="ltr">Arduino Pin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {steps.map((ws) => (
                    <tr key={ws.step} className="hover:bg-[#F8F7F4] transition-colors">
                      <td className="py-3 px-4 font-bold text-[#0B2341]">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
                            style={{ backgroundColor: ws.color }}
                          />
                          <span>{ws.to}</span>
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-black text-[#C8941D] text-left" dir="ltr">
                        {ws.from}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className={`${hasDiagram ? 'lg:col-span-5' : 'max-w-3xl'} divide-y divide-slate-200/80 border-y border-slate-200/80`}>
              {steps.map((ws, idx) => {
                const isSelected = idx === activeWireStep;
                return (
                  <button
                    key={ws.step}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setActiveWireStep(idx);
                    }}
                    className={`w-full text-right py-3.5 px-3.5 transition-colors cursor-pointer space-y-1.5 relative ${
                      isSelected ? 'bg-[#F8F7F4]' : 'bg-white hover:bg-slate-50/70'
                    }`}
                  >
                    {isSelected && (
                      <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1 bg-[#D4A024]" />
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-[#C8941D]">
                          0{ws.step}
                        </span>
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
                          style={{ backgroundColor: ws.color }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-bold text-[#0B2341]" dir="ltr">
                        {ws.from} → {ws.to}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-[#0B2341] leading-relaxed">
                      <FormattedText text={ws.instructionAr} />
                    </p>

                    {isSelected && ws.cautionAr && (
                      <p className="text-xs font-bold text-[#9A7214] flex items-center gap-1.5 pt-0.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <FormattedText text={ws.cautionAr} />
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 7. ARDUINO CODE SLIDE (Light-Mode VS Code + Download .ino + Print PDF)
  // =========================================================================
  if (slide.kind === 'code') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-slate-200/80">
          <div className="space-y-1">
            <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
              06 • كود Arduino
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
              كتابة وتحميل البرنامج
            </h2>
          </div>

          <button
            type="button"
            onClick={handlePrintLessonPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-[#0B2341] transition-colors cursor-pointer"
            title="طباعة أو حفظ ورقة الحصة كملف PDF"
          >
            <Printer className="w-3.5 h-3.5 text-[#C8941D]" />
            <span>حفظ PDF</span>
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-sm sm:text-base text-[#526072] font-medium leading-relaxed">
            <FormattedText text={lesson.code.repairedCodeExplanationAr} />
          </p>

          <ArduinoCodeEditor
            initialCode={lesson.code.repairedCode}
            fileName={sketchFileName}
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 8. TEST, TROUBLESHOOT & CHALLENGE — One Scannable 2-Column Layout
  // =========================================================================
  const classroomGuide = getClassroomTestAndFixes(lesson.week, stageId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div className="space-y-1">
          <p className="text-xs font-black tracking-[0.14em] text-[#C8941D]">
            07 • التشغيل وحل المشاكل
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0B2341]">
            جرّب مشروعك وتحدّى نفسك
          </h2>
        </div>

        {hasQuiz ? (
          <button
            type="button"
            onClick={onJumpToQuiz}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0B2341] hover:bg-[#13345D] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
          >
            <span>انتقل إلى الاختبار التفاعلي</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : onNextStage && nextStageLabelAr ? (
          <button
            type="button"
            onClick={onNextStage}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E0AE2C] hover:bg-[#C9971A] text-[#0B2341] font-black text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
          >
            <span>انتقل إلى {stripEmojis(nextStageLabelAr)}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Right Column: Expected Output + Challenge */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-3">
            <h3 className="text-sm font-black text-[#0B2341]">النتيجة المنتظرة</h3>
            <ul className="space-y-3">
              {classroomGuide.expectedAr.map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm sm:text-[15px] font-medium text-[#374151] leading-[1.85]"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1.5 stroke-[2.5]" />
                  <FormattedText text={line} />
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-lg bg-[#F8F7F4] border border-slate-200/80 pr-5 pl-5 py-4 space-y-1.5">
            <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1 bg-[#D4A024]" />
            <div className="text-xs font-black text-[#C8941D]">
              تحدّي إضافي • Challenge Yourself
            </div>
            <p className="text-sm sm:text-[15px] font-bold text-[#0B2341] leading-relaxed">
              <FormattedText text={classroomGuide.challengeAr} />
            </p>
          </div>
        </div>

        {/* Left Column: Common Problems & Fixes */}
        <div className="lg:col-span-6 space-y-3">
          <h3 className="text-sm font-black text-[#0B2341]">أشهر المشاكل وحلّها</h3>
          <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
            {classroomGuide.problems.map((p, idx) => (
              <div key={idx} className="py-3 space-y-1">
                <div className="text-sm font-black text-[#0B2341]">
                  <FormattedText text={p.issue} />
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#526072] leading-relaxed">
                  <strong className="text-[#C8941D]">الحل: </strong>
                  <FormattedText text={p.fix} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
