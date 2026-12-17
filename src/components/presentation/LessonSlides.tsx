import React, { useState } from 'react';
import {
  ArrowLeft,
  Code2,
  Cpu,
  Lightbulb,
  Play,
  Sparkles,
  Wrench,
  X,
  ZoomIn,
} from 'lucide-react';
import { LessonDetail } from '../../types/curriculum';
import { PresentationSlide } from './types';
import { CharacterAvatar } from '../characters/CharacterAvatars';
import { FormattedText } from '../common/FormattedText';
import { TodayConceptLab } from '../lesson/TodayConceptLab';
import { CircuitPlayground3D } from '../simulator/CircuitPlayground3D';
import { CodeSimulationEngine } from '../simulator/CodeSimulationEngine';
import { ArduinoCodeEditor } from './ArduinoCodeEditor';
import { soundFx } from '../../services/sound/webAudio';

interface LessonSlidesProps {
  lesson: LessonDetail;
  slide: PresentationSlide;
  monthLabelAr: string;
  stageId?: string;
  stageLabelAr?: string;
  stageFileName?: string;
  onStartPresentation: () => void;
  onJumpToQuiz: () => void;
}

export const LessonSlides: React.FC<LessonSlidesProps> = ({
  lesson,
  slide,
  monthLabelAr,
  stageId,
  stageLabelAr,
  stageFileName,
  onStartPresentation,
  onJumpToQuiz,
}) => {
  const [codeTab, setCodeTab] = useState<'code' | 'simulator'>('code');
  const [isDiagramZoomed, setIsDiagramZoomed] = useState(false);

  const sketchFileName =
    stageFileName ||
    (lesson.week === 1
      ? 'speed_duel.ino'
      : lesson.week === 2
      ? 'memory_game.ino'
      : lesson.week === 3
      ? 'piano_5buttons.ino'
      : `lesson_${String(lesson.week).padStart(2, '0')}.ino`);

  // 1. COVER SLIDE — Bright, joyful, ONE clear focus
  if (slide.kind === 'cover') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 py-4 max-w-2xl mx-auto">
        <span className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-xs sm:text-sm font-black">
          {monthLabelAr} • الحصة {lesson.week}
          {stageLabelAr ? ` • ${stageLabelAr}` : ''}
        </span>

        <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-[36px] bg-gradient-to-br from-sky-100 via-amber-50 to-emerald-100 border-4 border-white shadow-soft flex items-center justify-center">
          <CharacterAvatar
            character={lesson.story.characterSpeaker || 'robo'}
            size="xl"
            expression="excited"
          />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 leading-tight">
            {lesson.missionNameAr}
          </h1>
          <p className="text-base sm:text-lg font-bold text-slate-500 leading-relaxed">
            {lesson.titleAr}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onStartPresentation}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 border-b-4 border-sky-700 active:border-b-0 active:translate-y-0.5 text-white font-black text-base sm:text-lg transition-all"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>هيا نبدأ الدرس!</span>
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onJumpToQuiz}
            className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-violet-50 hover:bg-violet-100 text-violet-700 font-black text-sm sm:text-base transition-all"
          >
            <span>اذهب للاختبار ⭐</span>
          </button>
        </div>
      </div>
    );
  }

  // 2. STORY & GOAL SLIDE — Clean, simple storybook feel
  if (slide.kind === 'idea') {
    return (
      <div className="flex-1 flex flex-col justify-center gap-7 max-w-3xl mx-auto w-full">
        <div className="text-center space-y-2">
          <span className="inline-block px-4 py-1 rounded-full bg-amber-100 text-amber-800 text-xs sm:text-sm font-black">
            📖 قصة مشروع اليوم
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-800 leading-tight">
            {lesson.story.titleAr}
          </h2>
        </div>

        <div className="rounded-3xl bg-sky-50/70 border-2 border-sky-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5">
          <div className="w-20 h-20 rounded-3xl bg-white border-2 border-sky-100 flex items-center justify-center shrink-0 shadow-2xs">
            <CharacterAvatar character="robo" size="md" expression="excited" />
          </div>
          <p className="text-base sm:text-xl font-bold text-slate-800 leading-relaxed text-center sm:text-right">
            <FormattedText text={lesson.story.contentAr[0] || lesson.storySnippetAr} />
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-3xl bg-orange-50/80 border-2 border-orange-100 p-5 space-y-2">
            <div className="text-sm font-black text-orange-600">🧩 التحدي اليوم</div>
            <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
              <FormattedText text={lesson.story.glitchActionAr} />
            </p>
          </div>

          <div className="rounded-3xl bg-emerald-50/80 border-2 border-emerald-100 p-5 space-y-2">
            <div className="text-sm font-black text-emerald-600">🤖 كيف يساعدنا آردوينو؟</div>
            <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
              <FormattedText text={lesson.arduinoRoleAr} />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 3. CORE CONCEPTS SLIDE — Calm, spacious, max 2–3 key cards
  if (slide.kind === 'concepts') {
    const sections = lesson.theory.sections.slice(0, 2);
    const cardTints = [
      'bg-sky-50/70 border-sky-100',
      'bg-emerald-50/70 border-emerald-100',
    ];

    return (
      <div className="flex-1 flex flex-col justify-center gap-6 max-w-4xl mx-auto w-full">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-sky-100 text-sky-700 text-xs sm:text-sm font-black">
            <Lightbulb className="w-4 h-4" />
            <span>فكرة الدرس ببساطة</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
            {lesson.theory.titleAr}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((sec, idx) => (
            <div
              key={idx}
              className={`rounded-3xl border-2 p-6 space-y-3 flex flex-col justify-between ${
                cardTints[idx % cardTints.length]
              }`}
            >
              <div className="space-y-3">
                <h3 className="text-lg sm:text-xl font-black text-slate-800">
                  {sec.headingAr}
                </h3>
                <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
                  <FormattedText text={sec.contentAr} />
                </p>
                {sec.bulletPointsAr && sec.bulletPointsAr.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {sec.bulletPointsAr.slice(0, 2).map((bp, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2 text-sm font-bold text-slate-700 leading-relaxed"
                      >
                        <span className="text-sky-500 mt-0.5">✦</span>
                        <FormattedText text={bp} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {sec.noteAr && (
                <div className="p-3.5 rounded-2xl bg-white/90 text-xs sm:text-sm font-black text-slate-700">
                  💡 <FormattedText text={sec.noteAr} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 4. INTERACTIVE CONCEPT LAB / HOW IT WORKS SLIDE
  if (slide.kind === 'interactive-concept') {
    if (lesson.week === 1 || lesson.week === 2 || lesson.week === 3) {
      return (
        <div className="flex-1 flex flex-col justify-center gap-5">
          <div className="text-center space-y-1">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs sm:text-sm font-black">
              <Sparkles className="w-4 h-4" />
              <span>
                {lesson.week === 3
                  ? stageId === 'stage-2'
                    ? 'بيانو الـ DJ التفاعلي 🎛️'
                    : 'بيانو تفاعلي 🎹'
                  : 'جرّب بنفسك'}
              </span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
              {lesson.week === 1
                ? 'شاهد الفرق بين millis() و delay()'
                : lesson.week === 2
                ? 'جرّب كيف تحفظ المصفوفة الألوان!'
                : stageId === 'stage-2'
                ? 'لفّ مقبض الـ DJ (A0) واعزف النغمات!'
                : 'اضغط على الأزرار واعزف نغمات الآردوينو!'}
            </h2>
          </div>
          <TodayConceptLab lesson={lesson} stageId={stageId} />
        </div>
      );
    }

    return (
      <div className="flex-1 flex flex-col justify-center gap-7 max-w-4xl mx-auto w-full">
        <div className="text-center space-y-2">
          <span className="inline-block px-4 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs sm:text-sm font-black">
            ⚙️ كيف يعمل المشروع؟
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
            3 خطوات بسيطة لفهم الفكرة
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-sky-50 border-2 border-sky-100 p-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-sky-500 text-white text-2xl font-black mx-auto flex items-center justify-center">
              1
            </div>
            <h3 className="text-lg font-black text-slate-800">المدخلات</h3>
            <p className="text-sm font-bold text-slate-600 leading-relaxed">
              الأزرار أو الحساسات ترسل الإشارة للوحة.
            </p>
          </div>

          <div className="rounded-3xl bg-amber-50 border-2 border-amber-100 p-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-900 text-2xl font-black mx-auto flex items-center justify-center">
              2
            </div>
            <h3 className="text-lg font-black text-slate-800">آردوينو يفكّر</h3>
            <p className="text-sm font-bold text-slate-600 leading-relaxed">
              <FormattedText text={lesson.arduinoRoleAr} />
            </p>
          </div>

          <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-100 p-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white text-2xl font-black mx-auto flex items-center justify-center">
              3
            </div>
            <h3 className="text-lg font-black text-slate-800">النتيجة</h3>
            <p className="text-sm font-bold text-slate-600 leading-relaxed">
              تشتعل الأضواء أو يعمل الصوت أو تتحرك القطعة!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5. HARDWARE COMPONENTS SLIDE — Clean, uniform, symmetrical cards
  if (slide.kind === 'components') {
    return (
      <div className="flex-1 flex flex-col justify-center gap-6 max-w-4xl mx-auto w-full">
        <div className="text-center space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-50 text-amber-700 text-xs sm:text-sm font-black">
            <Wrench className="w-4 h-4" />
            <span>حقيبة القطع</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
            القطع التي نحتاجها اليوم
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {lesson.components.map((comp) => (
            <div
              key={comp.id}
              className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex flex-col items-center text-center justify-between gap-3"
            >
              <span className="w-11 h-11 rounded-2xl bg-white border border-sky-200 text-sky-600 font-black text-base font-mono flex items-center justify-center shadow-2xs">
                {comp.count}×
              </span>
              <div className="space-y-1">
                <div className="font-black text-sm sm:text-base text-slate-800 leading-snug">
                  {comp.nameAr}
                </div>
                <p className="text-xs font-medium text-slate-500 line-clamp-2 leading-relaxed">
                  {comp.roleAr}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 6. WIRING STEPS SLIDE — Clean diagram on top + organized compact pin strip below (or neat table)
  if (slide.kind === 'wiring') {
    const hasDiagram = Boolean(lesson.circuit.diagramImage);

    return (
      <div className="flex-1 flex flex-col justify-center gap-5 max-w-5xl mx-auto w-full">
        <div className="text-center space-y-1">
          <span className="inline-block px-4 py-1 rounded-full bg-sky-50 text-sky-700 text-xs sm:text-sm font-black">
            🔌 مخطط التوصيل
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
            كيف نوصل القطع معاً؟
          </h2>
        </div>

        {hasDiagram ? (
          <div className="space-y-4">
            {/* Clean Large Centered Wiring Diagram */}
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setIsDiagramZoomed(true);
              }}
              className="group relative w-full rounded-3xl bg-white border border-slate-200/90 overflow-hidden p-3 sm:p-4 transition-all hover:border-sky-300 cursor-zoom-in block"
              title="اضغط لتكبير الصورة"
            >
              <img
                src={lesson.circuit.diagramImage}
                alt={`مخطط توصيل دارة ${lesson.missionNameAr}`}
                className="w-full h-auto max-h-[300px] sm:max-h-[340px] object-contain mx-auto rounded-2xl"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 text-white text-xs font-bold opacity-85 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>تكبير</span>
              </span>
            </button>

            {/* Neat Uniform Horizontal Pin Strip (No cluttered stacked boxes!) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {lesson.circuit.wiringSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="p-3 rounded-2xl bg-slate-50/80 border border-slate-200/75 text-center space-y-1.5 flex flex-col items-center justify-center"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: ws.color }}
                    />
                    <span className="font-mono text-xs font-black text-sky-700" dir="ltr">
                      {ws.from}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-700 leading-snug">
                    {ws.to}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Clean Single List Card (No noisy separated boxes!) */
          <div className="max-w-3xl mx-auto w-full rounded-3xl bg-slate-50/70 border border-slate-200/80 divide-y divide-slate-200/70 overflow-hidden">
            {lesson.circuit.wiringSteps.map((ws) => (
              <div
                key={ws.step}
                className="px-5 py-4 flex items-center justify-between gap-4 bg-white/70 hover:bg-white transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 font-black text-xs flex items-center justify-center shrink-0">
                    {ws.step}
                  </span>
                  <span
                    className="w-3 h-3 rounded-full shrink-0 border border-slate-300"
                    style={{ backgroundColor: ws.color }}
                  />
                  <p className="text-sm font-bold text-slate-800 leading-relaxed">
                    <FormattedText text={ws.instructionAr} />
                  </p>
                </div>

                <span
                  className="hidden sm:inline-block px-3 py-1 rounded-xl bg-slate-100 text-slate-700 font-mono text-xs font-bold shrink-0"
                  dir="ltr"
                >
                  {ws.from}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Fullscreen Zoom Lightbox for Wiring Image */}
        {isDiagramZoomed && lesson.circuit.diagramImage && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8 animate-lab-enter"
            onClick={() => setIsDiagramZoomed(false)}
            role="dialog"
            aria-modal="true"
            aria-label="صورة الدارة مكبرة"
          >
            <div
              className="relative max-w-6xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsDiagramZoomed(false)}
                className="absolute top-3 left-3 w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lesson.circuit.diagramImage}
                alt={`مخطط توصيل دارة ${lesson.missionNameAr}`}
                className="w-full max-h-[82vh] object-contain rounded-2xl"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // 7. 3D CIRCUIT LAB SLIDE — Clean, calm stage
  if (slide.kind === 'lab-3d') {
    return (
      <div className="flex-1 flex flex-col gap-4">
        <div className="text-center space-y-1">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-sky-100 text-sky-700 text-xs sm:text-sm font-black">
            <Cpu className="w-4 h-4" />
            <span>المختبر ثلاثي الأبعاد</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
            شاهد الدارة ثلاثية الأبعاد (3D)
          </h2>
        </div>
        <div className="rounded-3xl overflow-hidden border border-slate-200/80">
          <CircuitPlayground3D lessonWeek={lesson.week} stageId={stageId} />
        </div>
      </div>
    );
  }

  // 8. CODE & SIMULATOR SLIDE — Bright, calm, uncluttered
  return (
    <div className="flex-1 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-black mb-1">
            <Code2 className="w-3.5 h-3.5" />
            <span>البرمجة</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
            كود المشروع وتجربته
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-2xl bg-slate-100 gap-1">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setCodeTab('code');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                codeTab === 'code'
                  ? 'bg-white text-sky-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              محرّر الكود (VS Code)
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setCodeTab('simulator');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                codeTab === 'simulator'
                  ? 'bg-white text-sky-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              جرّب التشغيل ⚡
            </button>
          </div>
        </div>
      </div>

      {codeTab === 'code' ? (
        <div className="space-y-4 flex-1 flex flex-col">
          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
            <FormattedText text={lesson.code.repairedCodeExplanationAr} />
          </div>

          <ArduinoCodeEditor
            initialCode={lesson.code.repairedCode}
            fileName={sketchFileName}
          />

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={onJumpToQuiz}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-700 border-b-4 border-violet-800 text-white text-sm sm:text-base font-black transition-all"
            >
              <span>جاهز للاختبار الممتع! ⭐</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <CodeSimulationEngine weekNumber={lesson.week} />
      )}
    </div>
  );
};
