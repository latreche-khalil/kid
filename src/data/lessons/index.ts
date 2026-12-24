import { LessonDetail } from '../../types/curriculum';
import { WEEK_01_LESSON } from './week01';
import { WEEK_02_LESSON } from './week02';
import { WEEK_03_LESSON } from './week03';
import { WEEK_05_LESSON } from './week05';
import { LESSONS_DATA } from '../curriculum';
import { WORLDS_DATA } from '../curriculum/worlds';

export const LESSON_DETAILS_MAP: Record<number, LessonDetail> = {
  1: WEEK_01_LESSON,
  2: WEEK_02_LESSON,
  4: WEEK_03_LESSON,
  5: WEEK_05_LESSON,
};

/**
 * Returns complete lesson details for any week (1-24).
 * Weeks 1 & 2 use hand-crafted detailed modules; Weeks 3-24 generate
 * well-structured presentation slides and a balanced 5-question quiz
 * tailored to each lesson's objectives, concepts, and Arduino role.
 */
export function getLessonByWeek(weekNumber: number): LessonDetail {
  if (LESSON_DETAILS_MAP[weekNumber]) {
    return LESSON_DETAILS_MAP[weekNumber];
  }

  const summary = LESSONS_DATA.find((l) => l.week === weekNumber) || LESSONS_DATA[0];
  const world = WORLDS_DATA.find((w) => w.id === summary.worldId) || WORLDS_DATA[0];

  const mainConcept = summary.conceptsAr[0] || summary.titleAr;
  const secondConcept = summary.conceptsAr[1] || 'تنظيم الكود البرمجي';
  const mainObjective = summary.objectivesAr[0] || summary.titleAr;

  return {
    week: summary.week,
    month: summary.month,
    worldId: summary.worldId,
    titleAr: summary.titleAr,
    titleEn: summary.titleEn,
    missionNameAr: summary.missionNameAr,
    missionNameEn: summary.missionNameEn,
    storySnippetAr: summary.storySnippetAr,
    durationMinutes: 90,
    xpReward: summary.xpReward,
    badgeId: summary.badgeId,
    isFullyImplemented: true,

    timeline: [
      {
        stage: 'lesson',
        titleAr: 'تقديم الدرس وفهم المشروع',
        duration: 45,
        icon: 'BookOpen',
        descriptionAr: `عرض تقديمي لشرح ${summary.missionNameAr} والمفاهيم الأساسية والتركيب والكود.`,
      },
      {
        stage: 'quiz',
        titleAr: 'الاختبار التفاعلي',
        duration: 45,
        icon: 'Award',
        descriptionAr: 'أسئلة تفاعلية بنظام الشرائح للتأكد من فهم المشروع.',
      },
    ],

    objectivesAr: summary.objectivesAr,
    conceptsAr: summary.conceptsAr,
    arduinoRoleAr: summary.arduinoRoleAr,

    story: {
      titleAr: `مشروع الحصة: ${summary.missionNameAr}`,
      characterSpeaker: world.character,
      contentAr: [
        summary.storySnippetAr,
        `سنبني هذا المشروع باستخدام لوحة Arduino UNO R3 لتحقيق هدف واضح: ${summary.arduinoRoleAr}`,
      ],
      glitchActionAr: `التحدي الأساسي اليوم هو توظيف "${mainConcept}" بشكل دقيق حتى يعمل النظام دون أخطاء!`,
      callToActionAr: `كيف نطبّق ${summary.titleAr} عملياً لبناء ${summary.missionNameAr}؟`,
    },

    theory: {
      titleAr: `المفاهيم الأساسية في: ${summary.missionNameAr}`,
      summaryAr: `نتعرّف اليوم على: ${summary.conceptsAr.slice(0, 3).join(' • ')}.`,
      planStepsAr: [
        `فهم الفكرة: ${mainObjective}.`,
        'تجهيز لوحة Arduino UNO R3 وتوصيل العناصر بأمان على Breadboard.',
        `كتابة الكود البرمجي وتطبيق: ${mainConcept}.`,
        'تشغيل المشروع واختبار الفهم عبر شرائح الاختبار.',
      ],
      sections: [
        {
          headingAr: `1. ما هو ${mainConcept}؟`,
          contentAr: `في هذه الحصة نركّز على ${summary.titleAr} ونربطه بتطبيق عملي مباشر داخل مشروع "${summary.missionNameAr}".`,
          bulletPointsAr: summary.objectivesAr.slice(0, 3),
          noteAr: 'كل مفهوم برمجي يصبح سهلاً عندما نراه يعمل عملياً على الدارة!',
        },
        {
          headingAr: '2. دور لوحة Arduino UNO في المشروع',
          contentAr: summary.arduinoRoleAr,
          bulletPointsAr: [
            'تهيئة المنافذ مرة واحدة داخل دالة `setup()`.',
            'تنفيذ منطق المشروع ومراقبة الإشارات باستمرار داخل `loop()`.',
          ],
          noteAr: 'ابدأ دائماً بتوصيل الخط السالب `GND` قبل تشغيل الدارة.',
        },
      ],
    },

    components: [
      {
        id: 'arduino-uno',
        nameAr: 'لوحة آردوينو UNO R3',
        nameEn: 'Arduino UNO R3 Board',
        count: 1,
        descriptionAr: 'المتحكم الدقيق لإدارة وتشغيل المشروع.',
        roleAr: summary.arduinoRoleAr,
        icon: 'Cpu',
      },
      {
        id: 'breadboard',
        nameAr: 'لوحة تجارب Breadboard',
        nameEn: 'Solderless Breadboard',
        count: 1,
        descriptionAr: 'منصة التوصيل بدون لحام.',
        roleAr: 'تثبيت وتوصيل القطع والأسلاك بشكل منظم.',
        icon: 'Layers',
      },
      {
        id: 'jumpers',
        nameAr: 'أسلاك توصيل مرنة (Jumper Wires)',
        nameEn: 'Jumper Wires Pack',
        count: 8,
        descriptionAr: 'أسلاك ملونة لنقل الإشارات والتغذية.',
        roleAr: 'ربط منافذ الآردوينو بالمكونات وخطي التغذية.',
        icon: 'Zap',
      },
    ],

    circuit: {
      descriptionAr: `توصيل لوحة Arduino UNO R3 مع عناصر مشروع "${summary.missionNameAr}" على لوحة التجارب.`,
      diagramImage: summary.week === 3 ? '/images/lesson3-loops-circuit.svg' : undefined,
      wiringSteps:
        summary.week === 3
          ? [
              {
                step: 1,
                instructionAr: 'وصّل `GND` في الخط السالب `(-)` على الـ Breadboard.',
                color: '#1E293B',
                from: 'GND',
                to: 'الخط السالب (-)',
              },
              {
                step: 2,
                instructionAr: 'ضع 5 مصابيح `LED` متجاورة على الـ Breadboard.',
                color: '#059669',
                from: '5× LEDs',
                to: 'Breadboard',
              },
              {
                step: 3,
                instructionAr: 'وصّل الرجل الطويلة `(+)` لكل لمبة بالمنافذ `D2` إلى `D6` بالترتيب.',
                color: '#2563EB',
                from: 'D2 → D6',
                to: 'المصابيح الخمسة (+)',
              },
              {
                step: 4,
                instructionAr: 'وصّل الرجل القصيرة `(-)` لكل لمبة عبر مقاومة `220Ω` إلى `(-)`.',
                color: '#D97706',
                from: '5× 220Ω',
                to: 'الخط السالب (-)',
                cautionAr: 'كل لمبة تحتاج مقاومة `220Ω` لحمايتها.',
              },
            ]
          : [
              {
                step: 1,
                instructionAr: 'وصّل `GND` في الخط السالب `(-)` على الـ Breadboard.',
                color: '#1E293B',
                from: 'GND',
                to: 'الخط السالب (-)',
              },
              {
                step: 2,
                instructionAr: 'وصّل `5V` في الخط الموجب `(+)` على الـ Breadboard.',
                color: '#EF4444',
                from: '5V',
                to: 'الخط الموجب (+)',
                cautionAr: 'لا تلمس `5V` مع `GND` مباشرة.',
              },
              {
                step: 3,
                instructionAr: 'وصّل قطع المشروع بمنافذ الإشارة مع مقاومات الحماية.',
                color: '#3B82F6',
                from: 'Digital / Analog Pins',
                to: 'قطع المشروع',
              },
            ],
    },

    code: {
      brokenCode: `void setup() {
  Serial.begin(9600);
}

void loop() {
  delay(100);
}`,
      brokenCodeExplanationAr: 'نحتاج إلى تهيئة المنافذ وتنظيم منطق المشروع بوضوح.',
      bugsList: [
        {
          line: 2,
          bugAr: 'تحقق من تهيئة المنافذ في setup.',
          fixAr: 'استخدم pinMode لتهيئة المنافذ المناسبة.',
          impactAr: 'بدون التهيئة قد لا تستجيب العناصر بشكل صحيح.',
        },
      ],
      repairedCode: `// الحصة #${summary.week}: ${summary.missionNameAr}
// الموضوع: ${summary.titleEn}

void setup() {
  Serial.begin(9600);
  Serial.println("=== ${summary.missionNameEn} ===");
  Serial.println("System Ready!");
}

void loop() {
  // تنفيذ منطق المشروع خطوة بخطوة
  Serial.println("Running: ${summary.missionNameEn}");
  delay(1000);
}`,
      repairedCodeExplanationAr: `نهيئ المنافذ في \`setup()\` وننفّذ منطق المشروع في \`loop()\`.`,
    },

    challengeLevels: [],

    quiz: [
      {
        id: `w${summary.week}-q1`,
        difficulty: 'easy',
        questionAr: `ما هو المفهوم الرئيسي الذي نتعلّمه في الحصة ${summary.week} (${summary.missionNameAr})؟`,
        category: 'multiple-choice',
        options: [
          {
            id: 'opt-a',
            textAr: summary.titleAr,
            isCorrect: true,
            explanationAr: `أحسنت! محور هذه الحصة هو: ${summary.titleAr}.`,
          },
          {
            id: 'opt-b',
            textAr: 'حفظ الأكواد عن ظهر قلب دون فهم كيفية عمل الدارة',
            isCorrect: false,
            explanationAr: 'الهدف دائماً هو فهم الفكرة الهندسية وتطبيقها عملياً وليس الحفظ.',
          },
          {
            id: 'opt-c',
            textAr: 'تشغيل اللوحة بدون أي توصيلات أو برمجة',
            isCorrect: false,
            explanationAr: 'كل مشروع يجمع بين التوصيل الصحيح والبرمجة المنظمة.',
          },
        ],
      },
      {
        id: `w${summary.week}-q2`,
        difficulty: 'easy',
        questionAr: `ما الدور الأساسي للوحة Arduino UNO R3 في مشروع "${summary.missionNameAr}"؟`,
        category: 'multiple-choice',
        options: [
          {
            id: 'opt-a',
            textAr: summary.arduinoRoleAr,
            isCorrect: true,
            explanationAr: `صحيح! ${summary.arduinoRoleAr}`,
          },
          {
            id: 'opt-b',
            textAr: 'تعمل كشاشة تلفاز فقط بدون معالجة إشارات',
            isCorrect: false,
            explanationAr: 'الآردوينو متحكم دقيق (Microcontroller) يعالج الإشارات ويتحكم بالعناصر.',
          },
          {
            id: 'opt-c',
            textAr: 'لا نحتاج لوحة الآردوينو في هذا المشروع',
            isCorrect: false,
            explanationAr: 'لوحة Arduino UNO هي العقل المنفّذ للمشروع!',
          },
        ],
      },
      {
        id: `w${summary.week}-q3`,
        difficulty: 'medium',
        questionAr: 'عند توصيل الدارة على لوحة التجارب (Breadboard)، ما أول خطوة أساسية لإكمال المسار الكهربائي؟',
        category: 'multiple-choice',
        options: [
          {
            id: 'opt-a',
            textAr: 'توصيل منفذ `GND` بالخط السالب المشترك `(-)` على لوحة التجارب.',
            isCorrect: true,
            explanationAr: 'ممتاز! الخط السالب المشترك `GND` ضروري لإغلاق الدارة الكهربائية.',
          },
          {
            id: 'opt-b',
            textAr: 'توصيل `5V` مباشرة إلى `GND` بدون أي عنصر بينهما.',
            isCorrect: false,
            explanationAr: 'خطر! توصيل `5V` مباشرة مع `GND` يسبب تماساً كهربائياً (Short Circuit).',
          },
          {
            id: 'opt-c',
            textAr: 'ترك جميع الأسلاك مفصولة عن اللوحة.',
            isCorrect: false,
            explanationAr: 'بدون توصيل الأسلاك لا تمر الإشارات بين الآردوينو والمكونات.',
          },
        ],
      },
      {
        id: `w${summary.week}-q4`,
        difficulty: 'medium',
        questionAr: 'في كود الآردوينو، ما الفرق بين دالة `setup()` ودالة `loop()`؟',
        category: 'multiple-choice',
        codeSnippet: `void setup() {\n  // التهيئة\n}\nvoid loop() {\n  // التشغيل المستمر\n}`,
        options: [
          {
            id: 'opt-a',
            textAr: '`setup()` تعمل مرة واحدة عند التشغيل لتهيئة المنافذ، بينما `loop()` تتكرر باستمرار.',
            isCorrect: true,
            explanationAr: 'رائع! هذا هو الهيكل القياسي لكل برنامج Arduino.',
          },
          {
            id: 'opt-b',
            textAr: '`loop()` تعمل مرة واحدة فقط ثم تتوقف اللوحة.',
            isCorrect: false,
            explanationAr: 'العكس تماماً: `setup()` تعمل مرة واحدة و`loop()` تتكرر باستمرار.',
          },
          {
            id: 'opt-c',
            textAr: 'كلتاهما لا تعملان إلا عند الضغط على زر الإغلاق.',
            isCorrect: false,
            explanationAr: 'تبدأ اللوحة بـ `setup()` فور توصيل الطاقة ثم تنتقل فوراً إلى `loop()`.',
          },
        ],
      },
      {
        id: `w${summary.week}-q5`,
        difficulty: 'hard',
        questionAr: `أيّ مما يلي يُعد من أهداف ومفاهيم الحصة ${summary.week}؟`,
        category: 'multiple-choice',
        options: [
          {
            id: 'opt-a',
            textAr: `${mainObjective} وتوظيف ${secondConcept}.`,
            isCorrect: true,
            explanationAr: `ممتاز! هذا بالضبط ما يجمع بين الجانب النظري والتطبيقي في الحصة ${summary.week}.`,
          },
          {
            id: 'opt-b',
            textAr: 'تجاهل اختبار الدارة بعد كتابة الكود.',
            isCorrect: false,
            explanationAr: 'اختبار الدارة والتحقق من النتائج جزء أساسي من التفكير الهندسي.',
          },
          {
            id: 'opt-c',
            textAr: 'استخدام أسلاك عشوائية دون معرفة المنافذ.',
            isCorrect: false,
            explanationAr: 'تحديد المنافذ بدقة في الكود والتوصيل هو سر نجاح المشروع.',
          },
        ],
      },
    ],
  };
}
