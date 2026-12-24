import { LessonDetail, QuizQuestion } from '../../types/curriculum';

/**
 * الاختبار الشامل للحصة 5 (12 سؤالاً بمستويين):
 * - المستوى 1 (6 أسئلة): أساسيات Arduino (يظهر وحده في المرحلة 1، وكجزء أول في المرحلة 2)
 * - المستوى 2 (6 أسئلة): مشروع حساس الماء والمظلة والإنذار (في المرحلة 2)
 */
const LESSON_5_STAGE_2_QUIZ: QuizQuestion[] = [
  // =========================================================
  // المستوى 1: أساسيات Arduino (6 أسئلة)
  // =========================================================
  {
    id: 'w5-l1-q1',
    level: 1,
    levelLabelAr: 'أساسيات Arduino',
    difficulty: 'easy',
    questionAr: 'في كود `Arduino`، ما الفرق بين دالة `setup()` ودالة `loop()`؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: '`setup()` تعمل مرة واحدة عند التشغيل، و`loop()` تتكرر باستمرار.',
        isCorrect: true,
        explanationAr: 'أحسنت! نهيّئ المنافذ في `setup()` ونفحص الحساس باستمرار في `loop()`.',
      },
      {
        id: 'opt-b',
        textAr: '`loop()` تعمل مرة واحدة ثم تتوقف اللوحة.',
        isCorrect: false,
        explanationAr: 'العكس تماماً: `setup()` تعمل مرة واحدة و`loop()` تتكرر بلا توقف.',
      },
      {
        id: 'opt-c',
        textAr: 'لا نحتاج كتابة `setup()` أبداً.',
        isCorrect: false,
        explanationAr: 'كل برنامج `Arduino` يحتاج دالتي `setup()` و`loop()`.',
      },
    ],
  },
  {
    id: 'w5-l1-q2',
    level: 1,
    levelLabelAr: 'أساسيات Arduino',
    difficulty: 'easy',
    questionAr: 'ما الفرق بين المنافذ التماثلية (`A0–A5`) والمنافذ الرقمية (`D0–D13`)؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: 'منافذ `A0–A5` للتغذية الكهربائية فقط.',
        isCorrect: false,
        explanationAr: 'التغذية هي `5V` و`GND`، أما `A0–A5` فلقراءة الحساسات التماثلية.',
      },
      {
        id: 'opt-b',
        textAr: 'التماثلية تقرأ أرقاماً متدرّجة (`0` إلى `1023`)، والرقمية تعمل بحالتين (`HIGH` / `LOW`).',
        isCorrect: true,
        explanationAr: 'ممتاز! لذلك نوصل حساس الماء بالمنفذ التماثلي `A0`.',
      },
      {
        id: 'opt-c',
        textAr: 'لا يوجد أي فرق بينهما.',
        isCorrect: false,
        explanationAr: 'التماثلية تقرأ قيماً متدرجة والرقمية تقرأ أو تخرج `HIGH` أو `LOW`.',
      },
    ],
  },
  {
    id: 'w5-l1-q3',
    level: 1,
    levelLabelAr: 'أساسيات Arduino',
    difficulty: 'easy',
    questionAr: 'ما قاعدة الأمان الأهم عند توصيل خطّي `5V` و`GND` على الـ `Breadboard`؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: 'توصيل `5V` مباشرة في `GND` لزيادة قوة السيرفو.',
        isCorrect: false,
        explanationAr: 'خطر! هذا يسبب تماساً كهربائياً ويوقف اللوحة.',
      },
      {
        id: 'opt-b',
        textAr: 'ترك سلك `GND` مفصولاً تماماً.',
        isCorrect: false,
        explanationAr: 'بدون `GND` لا يكتمل المسار الكهربائي ولا تعمل أي قطعة.',
      },
      {
        id: 'opt-c',
        textAr: '`5V` في الخط الموجب `(+)` و`GND` في الخط السالب `(-)` وعدم ملامستهما مباشرة.',
        isCorrect: true,
        explanationAr: 'صحيح! ملامسة `5V` مع `GND` مباشرة تسبب تماساً كهربائياً (`Short Circuit`).',
      },
    ],
  },
  {
    id: 'w5-l1-q4',
    level: 1,
    levelLabelAr: 'أساسيات Arduino',
    difficulty: 'easy',
    questionAr: 'لماذا نوصّل مقاومة `220Ω` مع كل مصباح `LED` (الأخضر والأحمر)؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: 'لحماية المصباح من التيار الزائد ومنع احتراقه.',
        isCorrect: true,
        explanationAr: 'بطل! مقاومة `220Ω` قاعدة أمان أساسية مع كل مصباح `LED`.',
      },
      {
        id: 'opt-b',
        textAr: 'لتغيير لون المصباح من أخضر إلى أحمر.',
        isCorrect: false,
        explanationAr: 'المقاومة تخفف التيار لحماية الـ `LED` ولا تغيّر لونه.',
      },
      {
        id: 'opt-c',
        textAr: 'لتشغيل صوت البازر.',
        isCorrect: false,
        explanationAr: 'المقاومة خاصة بحماية مصابيح الـ `LED` فقط.',
      },
    ],
  },
  {
    id: 'w5-l1-q5',
    level: 1,
    levelLabelAr: 'أساسيات Arduino',
    difficulty: 'medium',
    questionAr: 'كيف نهيّئ المصابيح والبازر في `setup()`، وما الفرق بين `HIGH` و`LOW`؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: 'نهيّئها بـ `INPUT_PULLUP`، و`LOW` تشعل المصباح دائماً.',
        isCorrect: false,
        explanationAr: '`INPUT_PULLUP` للأزرار فقط، و`HIGH` هي التي تشعل المصباح.',
      },
      {
        id: 'opt-b',
        textAr: 'نهيّئها بـ `pinMode(pin, OUTPUT);`، و`HIGH` للتشغيل بينما `LOW` للإطفاء.',
        isCorrect: true,
        explanationAr: 'ممتاز! المصابيح والبازر مخرجات (`OUTPUT`)، و`HIGH` ترسل `5V` بينما `LOW` تقطعه.',
      },
      {
        id: 'opt-c',
        textAr: 'نهيّئها بـ `roof.attach(6)` وكلاهما يطفئ المصباح.',
        isCorrect: false,
        explanationAr: '`attach()` للسيرفو فقط، أما المصابيح فتُهيّأ بـ `OUTPUT`.',
      },
    ],
  },
  {
    id: 'w5-l1-q6',
    level: 1,
    levelLabelAr: 'أساسيات Arduino',
    difficulty: 'medium',
    questionAr: 'لماذا نكتب `Serial.begin(9600);` ونفتح شاشة `Serial Monitor`؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: 'لتدوير السيرفو بسرعة 9600 درجة.',
        isCorrect: false,
        explanationAr: '`9600` هي سرعة الاتصال بين اللوحة والحاسوب لعرض الأرقام.',
      },
      {
        id: 'opt-b',
        textAr: 'لإطفاء مصابيح الـ `LED` تلقائياً.',
        isCorrect: false,
        explanationAr: 'إطفاء المصابيح يكون عبر `digitalWrite(pin, LOW);`.',
      },
      {
        id: 'opt-c',
        textAr: 'لعرض أرقام الحساس مباشرة على الحاسوب ومعايرة العتبة بدقة.',
        isCorrect: true,
        explanationAr: 'أحسنت! `Serial Monitor` يرينا الرقم الحقيقي الذي يقرؤه `Arduino` لحظياً.',
      },
    ],
  },

  // =========================================================
  // المستوى 2: مشروع حساس الماء والمظلة والإنذار (6 أسئلة)
  // =========================================================
  {
    id: 'w5-l2-q1',
    level: 2,
    levelLabelAr: 'مشروع حساس الماء',
    difficulty: 'easy',
    questionAr: 'ما وظيفة الأمر `analogRead(A0);` في مشروع مظلة المطر الذكية؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: 'قراءة مستوى الماء على الحساس كرقم من `0` إلى `1023`.',
        isCorrect: true,
        explanationAr: 'أحسنت! كلما لمس الماء الخطوط النحاسية ارتفع الرقم على `A0`.',
      },
      {
        id: 'opt-b',
        textAr: 'تحريك محرك السيرفو مباشرة بدون مكتبة.',
        isCorrect: false,
        explanationAr: '`analogRead(A0)` للقراءة فقط، أما السيرفو فيتحرك بـ `roof.write()`.',
      },
      {
        id: 'opt-c',
        textAr: 'إشعال الليد الأخضر تلقائياً.',
        isCorrect: false,
        explanationAr: 'الـ `LED` يشتعل بأمر `digitalWrite(LED_GREEN, HIGH)`.',
      },
    ],
  },
  {
    id: 'w5-l2-q2',
    level: 2,
    levelLabelAr: 'مشروع حساس الماء',
    difficulty: 'easy',
    questionAr: 'ما التوصيل الصحيح لأسلاك محرك السيرفو `SG90` والمكتبة اللازمة لبرمجته؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: 'البرتقالي `GND` والأحمر `D9` بدون أي مكتبة.',
        isCorrect: false,
        explanationAr: 'الأحمر دائماً لـ `5V`، والبني لـ `GND`، والبرتقالي للإشارة `D9`.',
      },
      {
        id: 'opt-b',
        textAr: 'البني `GND`، الأحمر `5V`، البرتقالي `D9` — مع مكتبة `#include <Servo.h>`.',
        isCorrect: true,
        explanationAr: 'ممتاز! ومكتبة `Servo.h` تعطينا `attach(9)` و`write(90)`.',
      },
      {
        id: 'opt-c',
        textAr: 'توصيل السلك البرتقالي فقط مع `#include <Water.h>`.',
        isCorrect: false,
        explanationAr: 'المحرك يحتاج `5V` و`GND` و`D9` مع مكتبة `#include <Servo.h>`.',
      },
    ],
  },
  {
    id: 'w5-l2-q3',
    level: 2,
    levelLabelAr: 'مشروع حساس الماء',
    difficulty: 'medium',
    questionAr: 'إذا قرأ حساس الماء القيمة `water = 550`، ماذا يحدث للمخرجات الأربعة؟',
    category: 'predict-output',
    codeSnippet: `if (water > 300) {\n  roof.write(90);\n  digitalWrite(LED_GREEN, LOW);\n  digitalWrite(LED_RED, HIGH);\n  tone(BUZZER, 1000);\n}`,
    options: [
      {
        id: 'opt-a',
        textAr: 'يشتعل الأخضر والأحمر معاً وتبقى المظلة مفتوحة.',
        isCorrect: false,
        explanationAr: 'الكود يغلق المظلة (`90°`) ويطفئ الأخضر (`LOW`) ويشعل الأحمر والبازر.',
      },
      {
        id: 'opt-b',
        textAr: 'لا يتحرك أي شيء لأن `550` أصغر من `300`.',
        isCorrect: false,
        explanationAr: '`550` أكبر من `300`، لذلك يتحقق الشرط فوراً.',
      },
      {
        id: 'opt-c',
        textAr: 'يدور السيرفو إلى `90°`، ينطفئ الأخضر، يشتعل الأحمر، ويعمل البازر معاً.',
        isCorrect: true,
        explanationAr: 'بطل! لأن `550 > 300` تُنفَّذ جميع الأوامر الأربعة داخل `if` فوراً.',
      },
    ],
  },
  {
    id: 'w5-l2-q4',
    level: 2,
    levelLabelAr: 'مشروع حساس الماء',
    difficulty: 'medium',
    questionAr: 'إذا جفّفنا الحساس وأصبحت القيمة `water = 80`، أي كتلة ستعمل وماذا سيحدث؟',
    category: 'predict-output',
    codeSnippet: `if (water > 300) { ... }\nelse {\n  roof.write(0);\n  digitalWrite(LED_GREEN, HIGH);\n  digitalWrite(LED_RED, LOW);\n  noTone(BUZZER);\n}`,
    options: [
      {
        id: 'opt-a',
        textAr: 'تعمل `else`: تفتح المظلة (`0°`)، يضيء الأخضر (`D6`)، ينطفئ الأحمر، ويصمت البازر.',
        isCorrect: true,
        explanationAr: 'ممتاز! لأن `80` ليست أكبر من `300` يعود النظام فوراً لحالة الجفاف والأمان.',
      },
      {
        id: 'opt-b',
        textAr: 'تبقى المظلة مغلقة ويستمر البازر في الصفير.',
        isCorrect: false,
        explanationAr: 'عند `80` ينفّذ الآردوينو كتلة `else` فيفتح المظلة ويوقف البازر.',
      },
      {
        id: 'opt-c',
        textAr: 'يشتعل الليد الأحمر فقط.',
        isCorrect: false,
        explanationAr: 'داخل `else` يُطفأ الأحمر (`LOW`) ويضيء الأخضر (`HIGH`).',
      },
    ],
  },
  {
    id: 'w5-l2-q5',
    level: 2,
    levelLabelAr: 'مشروع حساس الماء',
    difficulty: 'medium',
    questionAr: 'ماذا يحدث لو نسينا `digitalWrite(LED_GREEN, LOW);` عند المطر، أو نسينا `noTone(BUZZER);` عند الجفاف؟',
    category: 'find-bug',
    codeSnippet: `// نسيان إطفاء الأخضر في المطر\n// أو نسيان noTone(BUZZER) في الجفاف`,
    options: [
      {
        id: 'opt-a',
        textAr: 'يتوقف البازر وينطفئ الأخضر تلقائياً بدون كتابة أوامر.',
        isCorrect: false,
        explanationAr: 'الآردوينو ينفّذ ما نكتبه فقط؛ لا يطفئ أي مخرج بدون أمر صريح.',
      },
      {
        id: 'opt-b',
        textAr: 'سيبقى الأخضر مشتعلاً مع الأحمر في المطر، وسيظل البازر يصفر حتى بعد الجفاف!',
        isCorrect: true,
        explanationAr: 'ذكي! كل مخرج نشغّله يحتاج أمراً لإيقافه في الحالة المعاكسة.',
      },
      {
        id: 'opt-c',
        textAr: 'تتعطل لوحة `Arduino` بالكامل.',
        isCorrect: false,
        explanationAr: 'لن تتعطل اللوحة، لكن المنطق سيعمل بشكل غير صحيح.',
      },
    ],
  },
  {
    id: 'w5-l2-q6',
    level: 2,
    levelLabelAr: 'مشروع حساس الماء',
    difficulty: 'hard',
    questionAr: 'ما التوصيل الصحيح للمنافذ وقاعدة الأمان الأهم عند اختبار حساس الماء بالماء الحقيقي؟',
    category: 'multiple-choice',
    options: [
      {
        id: 'opt-a',
        textAr: 'غمر الحساس ولوحة `Arduino` بالكامل داخل الماء.',
        isCorrect: false,
        explanationAr: 'خطر! الماء يلامس الخطوط النحاسية السفلية فقط ولا يقترب من `Arduino` أو `S + -`.',
      },
      {
        id: 'opt-b',
        textAr: 'توصيل جميع القطع في المنفذ `D9` معاً.',
        isCorrect: false,
        explanationAr: 'كل قطعة تحتاج منفذاً مستقلاً ليتمكن الكود من التحكم بها بدقة.',
      },
      {
        id: 'opt-c',
        textAr: 'الماء `A0`، الأخضر `D6`، الأحمر `D7`، البازر `D8`، السيرفو `D9` — ونبلّل الخطوط النحاسية السفلية فقط.',
        isCorrect: true,
        explanationAr: 'عبقري! هذا التوزيع بلا تعارض، وإبقاء الجزء العلوي (`S + -`) جافاً يحمي الحساس.',
      },
    ],
  },
];

export const WEEK_05_LESSON: LessonDetail = {
  week: 5,
  month: 2,
  worldId: 2,
  titleAr: 'حساس الماء وتحريك محرك السيرفو تلقائياً',
  titleEn: 'Water Sensor & SG90 Servo Motor Control',
  missionNameAr: 'مظلة المطر الذكية (حساس الماء + السيرفو)',
  missionNameEn: 'Smart Rain Roof (Water Sensor + Servo)',
  storySnippetAr:
    'عندما يلمس الماء حساس المطر، يدور محرك السيرفو تلقائياً ليغلق المظلة ويحمي الغسيل من البلل!',
  durationMinutes: 90,
  xpReward: 170,
  badgeId: 'rain-protector',
  isFullyImplemented: true,

  timeline: [
    {
      stage: 'lesson',
      titleAr: 'المرحلة 1 و 2: بناء المظلة والإنذار',
      duration: 55,
      icon: 'BookOpen',
      descriptionAr: 'بناء مظلة المطر بالسيرفو ثم تطويرها بالليد الأخضر والأحمر والبازر.',
    },
    {
      stage: 'quiz',
      titleAr: 'الاختبار الشامل (في المرحلة 2)',
      duration: 35,
      icon: 'Award',
      descriptionAr: 'المستوى 1: أساسيات Arduino • المستوى 2: مشروع حساس الماء.',
    },
  ],

  objectivesAr: [
    'قراءة حساس الماء على `A0` عبر `analogRead(A0)`.',
    'تحريك السيرفو `SG90` (`0° ↔ 90°`) عبر مكتبة `Servo.h`.',
    'إغلاق المظلة تلقائياً عند تجاوز العتبة `water > 300`.',
  ],

  conceptsAr: [
    'حساس الماء (`Water Sensor`)',
    'القراءة التماثلية `analogRead(A0)`',
    'مكتبة السيرفو `Servo.h`',
    'أمر الزاوية `roof.write(90)`',
    'شرط العتبة `if (water > 300)`',
  ],

  arduinoRoleAr:
    'يقرأ `Arduino UNO` مستوى الماء على `A0`.\nإذا تجاوز `300` يدير السيرفو (`D9`) إلى `90°` لإغلاق المظلة.\nعند الجفاف يعيده إلى `0°`.',

  story: {
    titleAr: 'حماية الغسيل من المطر تلقائياً',
    characterSpeaker: 'robo',
    contentAr: [
      'نبني نموذج بيت صغير بحبل غسيل ومظلة متحركة.\nعند سقوط الماء على الحساس يدور السيرفو فوراً ويغطّي الغسيل.',
    ],
    glitchActionAr:
      'كيف يشعر الآردوينو بوجود الماء؟\nوكيف يحرّك المظلة لزاوية محددة بدقة؟',
    callToActionAr:
      'نقرأ `A0` بـ `analogRead()` ونحرّك السيرفو بـ `roof.write(90)`.',
  },

  theory: {
    titleAr: 'حساس الماء ومحرك السيرفو',
    summaryAr: 'حساس الماء يقرأ على `A0` والسيرفو يتحرك على `D9`.',
    sections: [
      {
        headingAr: 'حساس الماء وقراءة `analogRead(A0)`',
        contentAr:
          'عند ملامسة الماء للخطوط النحاسية يرتفع الرقم على `A0` (`0` إلى `1023`).',
        bulletPointsAr: [
          'جاف ← رقم قريب من `0`.',
          'وجود ماء ← أكبر من `300`: `int water = analogRead(A0);`',
        ],
        noteAr: 'راقب الرقم المباشر في `Serial Monitor` (`9600`).',
      },
      {
        headingAr: 'محرك السيرفو `SG90` ومكتبة `Servo.h`',
        contentAr:
          'يتوقف السيرفو عند الزاوية التي نحددها بدقة (`0°` إلى `180°`).',
        bulletPointsAr: [
          'الربط بـ `D9`: `roof.attach(9);`',
          'عند المطر: `if (water > 300) roof.write(90);`',
          'عند الجفاف: `else roof.write(0);`',
        ],
        noteAr: 'أسلاك `SG90`: بني `GND` • أحمر `5V` • برتقالي `D9`.',
      },
    ],
  },

  components: [
    {
      id: 'arduino-uno',
      nameAr: 'لوحة Arduino UNO R3',
      nameEn: 'Arduino UNO R3',
      count: 1,
      descriptionAr: 'تقرأ إشارة حساس الماء وترسل أمر الزاوية إلى السيرفو.',
      roleAr: 'قراءة A0 وتوجيه محرك السيرفو عبر D9.',
      icon: 'Cpu',
    },
    {
      id: 'water-sensor',
      nameAr: 'حساس المطر والماء (Water Sensor)',
      nameEn: 'Water / Rain Level Sensor',
      count: 1,
      descriptionAr: 'لوحة حمراء بخطوط نحاسية تكشف ملامسة الماء فوراً.',
      roleAr: 'S في A0، و(+) في 5V، و(-) في GND.',
      icon: 'Droplets',
    },
    {
      id: 'servo-sg90',
      nameAr: 'محرك السيرفو (SG90 Micro Servo)',
      nameEn: 'SG90 Micro Servo',
      count: 1,
      descriptionAr: 'يحرّك المظلة بدقة بين زاوية الفتح (0°) والإغلاق (90°).',
      roleAr: 'البرتقالي في D9، الأحمر في 5V، والبني في GND.',
      icon: 'Cog',
    },
    {
      id: 'breadboard',
      nameAr: 'لوحة التجارب (Breadboard)',
      nameEn: 'Solderless Breadboard',
      count: 1,
      descriptionAr: 'توزيع خطّي 5V و GND بين الحساس والسيرفو بنظام.',
      roleAr: 'خط (+) لـ 5V وخط (-) لـ GND.',
      icon: 'Layers',
    },
    {
      id: 'jumper-wires',
      nameAr: 'أسلاك توصيل (Jumper Wires)',
      nameEn: 'Jumper Wires',
      count: 8,
      descriptionAr: 'أسلاك Male-to-Male و Male-to-Female لربط القطع.',
      roleAr: 'تغذية الحساس والسيرفو وربط إشارتَي A0 و D9.',
      icon: 'Cable',
    },
  ],

  circuit: {
    descriptionAr:
      'نوزّع `5V` و`GND` على الـ `Breadboard`، ثم نوصل حساس الماء بـ `A0` ومحرك السيرفو بـ `D9`.',
    diagramImage: '/images/lesson5-rain-servo-circuit.svg',
    wiringSteps: [
      {
        step: 1,
        instructionAr: 'وصّل `5V` في الخط الموجب `(+)` و`GND` في الخط السالب `(-)` على الـ `Breadboard`.',
        color: '#1E293B',
        from: '5V & GND',
        to: 'خطّا (+) و (-)',
      },
      {
        step: 2,
        instructionAr: 'حساس الماء: وصّل `(+)` في الخط الموجب و`(-)` في الخط السالب.',
        color: '#EF4444',
        from: '5V & GND',
        to: 'حساس الماء (+ / -)',
      },
      {
        step: 3,
        instructionAr: 'حساس الماء: وصّل طرف الإشارة `S` في المنفذ `A0`.',
        color: '#0284C7',
        from: 'A0',
        to: 'حساس الماء (S)',
        cautionAr: 'بلّل الخطوط النحاسية السفلية فقط — أبقِ المنافذ `S + -` جافة تماماً.',
      },
      {
        step: 4,
        instructionAr: 'السيرفو (`SG90`): وصّل السلك الأحمر في `(+)` والبني في `(-)`.',
        color: '#78350F',
        from: '5V & GND',
        to: 'السيرفو (أحمر / بني)',
      },
      {
        step: 5,
        instructionAr: 'السيرفو (`SG90`): وصّل السلك البرتقالي في المنفذ `D9`.',
        color: '#F59E0B',
        from: 'D9',
        to: 'السيرفو (البرتقالي)',
        cautionAr: 'لا تُدر ذراع السيرفو بقوة بيدك أثناء تشغيله لحماية التروس الداخلية.',
      },
    ],
  },

  code: {
    brokenCode: '',
    brokenCodeExplanationAr: '',
    bugsList: [],
    repairedCode: `// المرحلة 1: مظلة المطر الذكية (حساس الماء A0 + السيرفو D9) — الحصة 5
#include <Servo.h>

Servo roof; // تعريف محرك السيرفو

void setup() {
  roof.attach(9);     // ربط السيرفو بالمنفذ D9
  roof.write(0);      // المظلة مفتوحة في البداية (0 درجة)
  Serial.begin(9600); // لمتابعة قراءة الماء في Serial Monitor
}

void loop() {
  int water = analogRead(A0); // قراءة حساس الماء (0 إلى 1023)
  Serial.println(water);

  if (water > 300) {
    roof.write(90);   // يوجد ماء ← أغلق المظلة لحماية الغسيل!
  } else {
    roof.write(0);    // جاف ← افتح المظلة للشمس!
  }

  delay(200);
}`,
    repairedCodeExplanationAr:
      'يربط الكود السيرفو بالمنفذ `D9`.\nيقرأ حساس الماء عبر `analogRead(A0)`.\nإذا تجاوز `300` يدور السيرفو إلى `90°`، وإلا يعود إلى `0°`.',
  },

  challengeLevels: [],

  stages: [
    {
      id: 'stage-1',
      labelAr: 'المرحلة 1: مظلة المطر الأساسية',
      shortLabelAr: 'المرحلة 1',
      fileName: 'rain_roof_servo.ino',
      titleAr: 'حساس الماء وتحريك محرك السيرفو تلقائياً',
      missionNameAr: 'مظلة المطر الذكية (حساس الماء + السيرفو)',
      missionNameEn: 'Smart Rain Roof (Water Sensor + Servo)',
      arduinoRoleAr:
        'يقرأ `Arduino UNO` مستوى الماء على `A0`.\nإذا تجاوز `300` يدير السيرفو (`D9`) إلى `90°` لإغلاق المظلة.\nعند الجفاف يعيده إلى `0°`.',
      objectivesAr: [
        'قراءة حساس الماء على `A0` عبر `analogRead(A0)`.',
        'تحريك السيرفو `SG90` (`0° ↔ 90°`) عبر مكتبة `Servo.h`.',
        'إغلاق المظلة تلقائياً عند تجاوز العتبة `water > 300`.',
      ],
      conceptsAr: [
        'حساس الماء (`Water Sensor`)',
        'القراءة التماثلية `analogRead(A0)`',
        'مكتبة السيرفو `Servo.h`',
        'أمر الزاوية `roof.write(90)`',
        'شرط العتبة `if (water > 300)`',
      ],
      story: {
        titleAr: 'المرحلة 1: حماية الغسيل من المطر تلقائياً',
        characterSpeaker: 'robo',
        contentAr: [
          'نبني نموذج بيت صغير بحبل غسيل ومظلة متحركة.\nعند سقوط الماء على الحساس يدور السيرفو فوراً ويغطّي الغسيل.',
        ],
        glitchActionAr:
          'كيف يشعر الآردوينو بوجود الماء؟\nوكيف يحرّك المظلة لزاوية محددة بدقة؟',
        callToActionAr:
          'نقرأ `A0` بـ `analogRead()` ونحرّك السيرفو بـ `roof.write(90)`.',
      },
      theory: {
        titleAr: 'حساس الماء ومحرك السيرفو',
        summaryAr: 'حساس الماء يقرأ على `A0` والسيرفو يتحرك على `D9`.',
        sections: [
          {
            headingAr: 'حساس الماء وقراءة `analogRead(A0)`',
            contentAr:
              'عند ملامسة الماء للخطوط النحاسية يرتفع الرقم على `A0` (`0` إلى `1023`).',
            bulletPointsAr: [
              'جاف ← رقم قريب من `0`.',
              'وجود ماء ← أكبر من `300`: `int water = analogRead(A0);`',
            ],
            noteAr: 'راقب الرقم المباشر في `Serial Monitor` (`9600`).',
          },
          {
            headingAr: 'محرك السيرفو `SG90` ومكتبة `Servo.h`',
            contentAr:
              'يتوقف السيرفو عند الزاوية التي نحددها بدقة (`0°` إلى `180°`).',
            bulletPointsAr: [
              'الربط بـ `D9`: `roof.attach(9);`',
              'عند المطر: `if (water > 300) roof.write(90);`',
              'عند الجفاف: `else roof.write(0);`',
            ],
            noteAr: 'أسلاك `SG90`: بني `GND` • أحمر `5V` • برتقالي `D9`.',
          },
        ],
      },
      components: [
        {
          id: 'arduino-uno',
          nameAr: 'لوحة Arduino UNO R3',
          nameEn: 'Arduino UNO R3',
          count: 1,
          descriptionAr: 'تقرأ إشارة حساس الماء وترسل أمر الزاوية إلى السيرفو.',
          roleAr: 'قراءة A0 وتوجيه محرك السيرفو عبر D9.',
          icon: 'Cpu',
        },
        {
          id: 'water-sensor',
          nameAr: 'حساس المطر والماء (Water Sensor)',
          nameEn: 'Water / Rain Level Sensor',
          count: 1,
          descriptionAr: 'لوحة حمراء بخطوط نحاسية تكشف ملامسة الماء فوراً.',
          roleAr: 'S في A0، و(+) في 5V، و(-) في GND.',
          icon: 'Droplets',
        },
        {
          id: 'servo-sg90',
          nameAr: 'محرك السيرفو (SG90 Micro Servo)',
          nameEn: 'SG90 Micro Servo',
          count: 1,
          descriptionAr: 'يحرّك المظلة بدقة بين زاوية الفتح (0°) والإغلاق (90°).',
          roleAr: 'البرتقالي في D9، الأحمر في 5V، والبني في GND.',
          icon: 'Cog',
        },
        {
          id: 'breadboard',
          nameAr: 'لوحة التجارب (Breadboard)',
          nameEn: 'Solderless Breadboard',
          count: 1,
          descriptionAr: 'توزيع خطّي 5V و GND بين الحساس والسيرفو بنظام.',
          roleAr: 'خط (+) لـ 5V وخط (-) لـ GND.',
          icon: 'Layers',
        },
        {
          id: 'jumper-wires',
          nameAr: 'أسلاك توصيل (Jumper Wires)',
          nameEn: 'Jumper Wires',
          count: 8,
          descriptionAr: 'أسلاك Male-to-Male و Male-to-Female لربط القطع.',
          roleAr: 'تغذية الحساس والسيرفو وربط إشارتَي A0 و D9.',
          icon: 'Cable',
        },
      ],
      circuit: {
        descriptionAr:
          'نوزّع `5V` و`GND` على الـ `Breadboard`، ثم نوصل حساس الماء بـ `A0` ومحرك السيرفو بـ `D9`.',
        diagramImage: '/images/lesson5-rain-servo-circuit.svg',
        wiringSteps: [
          {
            step: 1,
            instructionAr: 'وصّل `5V` في الخط الموجب `(+)` و`GND` في الخط السالب `(-)` على الـ `Breadboard`.',
            color: '#1E293B',
            from: '5V & GND',
            to: 'خطّا (+) و (-)',
          },
          {
            step: 2,
            instructionAr: 'حساس الماء: وصّل `(+)` في الخط الموجب و`(-)` في الخط السالب.',
            color: '#EF4444',
            from: '5V & GND',
            to: 'حساس الماء (+ / -)',
          },
          {
            step: 3,
            instructionAr: 'حساس الماء: وصّل طرف الإشارة `S` في المنفذ `A0`.',
            color: '#0284C7',
            from: 'A0',
            to: 'حساس الماء (S)',
            cautionAr: 'بلّل الخطوط النحاسية السفلية فقط — أبقِ المنافذ `S + -` جافة تماماً.',
          },
          {
            step: 4,
            instructionAr: 'السيرفو (`SG90`): وصّل السلك الأحمر في `(+)` والبني في `(-)`.',
            color: '#78350F',
            from: '5V & GND',
            to: 'السيرفو (أحمر / بني)',
          },
          {
            step: 5,
            instructionAr: 'السيرفو (`SG90`): وصّل السلك البرتقالي في المنفذ `D9`.',
            color: '#F59E0B',
            from: 'D9',
            to: 'السيرفو (البرتقالي)',
            cautionAr: 'لا تُدر ذراع السيرفو بقوة بيدك أثناء تشغيله لحماية التروس الداخلية.',
          },
        ],
      },
      code: {
        brokenCode: '',
        brokenCodeExplanationAr: '',
        bugsList: [],
        repairedCode: `// المرحلة 1: مظلة المطر الذكية (حساس الماء A0 + السيرفو D9) — الحصة 5
#include <Servo.h>

Servo roof; // تعريف محرك السيرفو

void setup() {
  roof.attach(9);     // ربط السيرفو بالمنفذ D9
  roof.write(0);      // المظلة مفتوحة في البداية (0 درجة)
  Serial.begin(9600); // لمتابعة قراءة الماء في Serial Monitor
}

void loop() {
  int water = analogRead(A0); // قراءة حساس الماء (0 إلى 1023)
  Serial.println(water);

  if (water > 300) {
    roof.write(90);   // يوجد ماء ← أغلق المظلة لحماية الغسيل!
  } else {
    roof.write(0);    // جاف ← افتح المظلة للشمس!
  }

  delay(200);
}`,
        repairedCodeExplanationAr:
          'يربط الكود السيرفو بالمنفذ `D9`.\nيقرأ حساس الماء عبر `analogRead(A0)`.\nإذا تجاوز `300` يدور السيرفو إلى `90°`، وإلا يعود إلى `0°`.',
      },
      // المرحلة 1 تحتوي على اختبار المستوى الأول فقط (أساسيات Arduino)
      quiz: LESSON_5_STAGE_2_QUIZ.filter((q) => q.level === 1),
    },
    {
      id: 'stage-2',
      labelAr: 'المرحلة 2: نظام الإنذار (أخضر + أحمر + بازر + سيرفو)',
      shortLabelAr: 'المرحلة 2: الإنذار',
      fileName: 'rain_alarm_stage2.ino',
      titleAr: 'إشارة الأمان الخضراء ونظام إنذار المطر (LED أخضر + أحمر + بازر + سيرفو)',
      missionNameAr: 'مظلة المطر الذكية مع إشارة الأمان والإنذار',
      missionNameEn: 'Smart Rain Roof + Green/Red LEDs & Buzzer',
      arduinoRoleAr:
        'يقرأ حساس الماء على `A0`.\nفي الجفاف (`water <= 300`): يفتح المظلة (`0°`) ويشعل الأخضر (`D6`).\nعند المطر (`water > 300`): يغلق المظلة (`90°`)، يطفئ الأخضر، ويشعل الأحمر (`D7`) والبازر (`D8`).',
      objectivesAr: [
        'إضافة مصباح `LED` أخضر (`D6`) للجو الجاف والآمن ومصباح أحمر (`D7`) للتحذير.',
        'إضافة طنان صوتي (`Buzzer`) على `D8` لتنبيه المطر.',
        'التحكم بـ 4 مخرجات متزامنة داخل `if / else`.',
      ],
      conceptsAr: [
        'مصباح الأمان الأخضر (`D6`)',
        'مصباح التحذير الأحمر (`D7`)',
        'صوت الإنذار `tone(8, 1000)`',
        'تبديل الحالات بـ `if / else`',
      ],
      story: {
        titleAr: 'المرحلة 2: إشارة الأمان وإنذار المطر',
        characterSpeaker: 'robo',
        contentAr: [
          'نضيف مصباح `LED` أخضر للجو الجاف، ومصباحاً أحمر وبازر للتحذير.\nعند الجفاف يضيء الأخضر، وعند لمس الماء تغلق المظلة ويشتعل الأحمر ويصفر البازر.',
        ],
        glitchActionAr:
          'كيف نظهر حالة الأمان بالأخضر في الجفاف؟\nوكيف نبدّلها فوراً إلى الأحمر والبازر وإغلاق المظلة عند المطر؟',
        callToActionAr:
          'نضبط المخرجات الأربعة داخل `if (water > 300)` وعكسها داخل `else`.',
      },
      theory: {
        titleAr: 'التحكم بـ 4 مخرجات حسب الطقس',
        summaryAr: 'الجو جاف (أخضر + مظلة مفتوحة) أو مطر (أحمر + بازر + مظلة مغلقة).',
        sections: [
          {
            headingAr: 'حالة المطر (`water > 300`)',
            contentAr: 'عند لمس الماء للحساس تُنفَّذ الأوامر التالية معاً:',
            bulletPointsAr: [
              'إغلاق المظلة وإطفاء الأخضر: `roof.write(90); digitalWrite(LED_GREEN, LOW);`',
              'إشعال الأحمر والبازر: `digitalWrite(LED_RED, HIGH); tone(BUZZER, 1000);`',
            ],
            noteAr: 'ضع مقاومة `220Ω` مع كل مصباح `LED` لحمايته.',
          },
          {
            headingAr: 'حالة الجو الجاف والآمن (`else`)',
            contentAr: 'عند تجفيف الحساس يعود النظام لحالة الأمان:',
            bulletPointsAr: [
              'فتح المظلة وإشعال الأخضر: `roof.write(0); digitalWrite(LED_GREEN, HIGH);`',
              'إطفاء الأحمر والبازر: `digitalWrite(LED_RED, LOW); noTone(BUZZER);`',
            ],
            noteAr: 'الأخضر (`D6`) والأحمر (`D7`) والبازر (`D8`) والسيرفو (`D9`) تعمل معاً بلا تعارض.',
          },
        ],
      },
      components: [
        {
          id: 'stage1-rain-roof',
          nameAr: 'دارة المرحلة 1 كما هي',
          nameEn: 'Stage 1 Circuit (Arduino + Water Sensor + SG90)',
          count: 1,
          descriptionAr: 'نحتفظ بحساس الماء (A0) ومحرك السيرفو (D9) بدون تغيير.',
          roleAr: 'A0 لحساس الماء و D9 للسيرفو مع 5V و GND.',
          icon: 'Cpu',
        },
        {
          id: 'green-led',
          nameAr: 'مصباح LED أخضر (الجو جاف وآمن)',
          nameEn: 'Green LED 5mm',
          count: 1,
          descriptionAr: 'يضيء بالأخضر عندما يكون الجو جافاً والمظلة مفتوحة.',
          roleAr: 'الطويلة (+) في D6 والقصيرة (-) عبر 220Ω إلى GND.',
          icon: 'Lightbulb',
        },
        {
          id: 'red-led',
          nameAr: 'مصباح LED أحمر (تحذير مطر)',
          nameEn: 'Red LED 5mm',
          count: 1,
          descriptionAr: 'يضيء بالأحمر فور ملامسة الماء لحساس المطر.',
          roleAr: 'الطويلة (+) في D7 والقصيرة (-) عبر 220Ω إلى GND.',
          icon: 'Lightbulb',
        },
        {
          id: 'resistors-220-2',
          nameAr: 'مقاومتان 220Ω',
          nameEn: '2x 220Ω Resistors',
          count: 2,
          descriptionAr: 'لحماية المصباحين الأخضر والأحمر من التيار الزائد.',
          roleAr: 'مقاومة واحدة مع الطرف القصير (-) لكل مصباح LED.',
          icon: 'Shield',
        },
        {
          id: 'piezo-buzzer',
          nameAr: 'طنان صوتي (Piezo Buzzer)',
          nameEn: 'Piezo Buzzer',
          count: 1,
          descriptionAr: 'يصدر صوت إنذار فوري عند ملامسة الماء للحساس.',
          roleAr: 'الموجب (+) في D8 والسالب (-) في GND.',
          icon: 'Volume2',
        },
        {
          id: 'alarm-wires',
          nameAr: '6 أسلاك توصيل إضافية',
          nameEn: '6x Jumper Wires',
          count: 6,
          descriptionAr: 'لربط الأخضر (D6) والأحمر (D7) والبازر (D8) مع السالب.',
          roleAr: 'أخضر لـ D6، أحمر لـ D7، بنفسجي لـ D8، وأسود لـ GND.',
          icon: 'Cable',
        },
      ],
      circuit: {
        descriptionAr:
          'نُبقي دارة المرحلة 1 (`A0` و`D9`) كما هي، ونضيف: الليد الأخضر على `D6`، والأحمر على `D7` (بمقاومتَي `220Ω`)، والبازر على `D8`.',
        diagramImage: '/images/lesson5-stage2-rain-alarm-circuit.svg',
        wiringSteps: [
          {
            step: 1,
            instructionAr: 'أبقِ دارة المرحلة 1 كما هي: حساس الماء في `A0` والسيرفو في `D9`.',
            color: '#0284C7',
            from: 'A0 & D9',
            to: 'دارة المرحلة 1',
          },
          {
            step: 2,
            instructionAr: 'الليد الأخضر (جاف وآمن): الطويلة `(+)` في `D6`، والقصيرة `(-)` عبر `220Ω` إلى `(-)`.',
            color: '#10B981',
            from: 'D6 → 220Ω',
            to: 'الليد الأخضر (D6)',
          },
          {
            step: 3,
            instructionAr: 'الليد الأحمر (مطر): الطويلة `(+)` في `D7`، والقصيرة `(-)` عبر `220Ω` إلى `(-)`.',
            color: '#E11D48',
            from: 'D7 → 220Ω',
            to: 'الليد الأحمر (D7)',
            cautionAr: 'كل مصباح يحتاج مقاومة `220Ω` لحمايته.',
          },
          {
            step: 4,
            instructionAr: 'البازر: الموجب `(+)` في `D8` والسالب `(-)` في الخط السالب `(-)`.',
            color: '#7C3AED',
            from: 'D8',
            to: 'البازر (D8)',
          },
        ],
      },
      code: {
        brokenCode: '',
        brokenCodeExplanationAr: '',
        bugsList: [],
        repairedCode: `// المرحلة 2: مظلة المطر + ليد أخضر (D6) + ليد أحمر (D7) + بازر (D8) — الحصة 5
#include <Servo.h>

Servo roof;
const int LED_GREEN = 6; // ليد أخضر: الجو جاف وآمن
const int LED_RED   = 7; // ليد أحمر: تحذير مطر
const int BUZZER    = 8; // طنان صوتي (Buzzer)

void setup() {
  roof.attach(9);             // ربط السيرفو بالمنفذ D9
  roof.write(0);              // المظلة مفتوحة في البداية
  pinMode(LED_GREEN, OUTPUT); // تهيئة الليد الأخضر
  pinMode(LED_RED, OUTPUT);   // تهيئة الليد الأحمر
  pinMode(BUZZER, OUTPUT);    // تهيئة البازر
  Serial.begin(9600);
}

void loop() {
  int water = analogRead(A0); // قراءة حساس الماء (0 إلى 1023)
  Serial.println(water);

  if (water > 300) {
    roof.write(90);                // 1. أغلق المظلة
    digitalWrite(LED_GREEN, LOW);  // 2. أطفئ الليد الأخضر
    digitalWrite(LED_RED, HIGH);   // 3. أشعل الليد الأحمر
    tone(BUZZER, 1000);            // 4. شغّل البازر
  } else {
    roof.write(0);                 // افتح المظلة
    digitalWrite(LED_GREEN, HIGH); // الجو جاف وآمن ← أشعل الأخضر
    digitalWrite(LED_RED, LOW);    // أطفئ الأحمر
    noTone(BUZZER);                // أوقف البازر
  }

  delay(200);
}`,
        repairedCodeExplanationAr:
          'في الجفاف يضيء الليد الأخضر (`D6`) وتبقى المظلة مفتوحة.\nعند لمس الماء ينطفئ الأخضر، وتغلق المظلة (`90°`)، ويشتعل الأحمر (`D7`) والبازر (`D8`) معاً.',
      },
      quiz: LESSON_5_STAGE_2_QUIZ,
    },
  ],

  quiz: LESSON_5_STAGE_2_QUIZ,
};
