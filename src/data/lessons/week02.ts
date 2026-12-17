import { LessonDetail } from '../../types/curriculum';

export const WEEK_02_LESSON: LessonDetail = {
  week: 2,
  month: 1,
  worldId: 1,
  titleAr: 'المصفوفات والحلقات والدوال — تحدّي الذاكرة (3 ألوان)',
  titleEn: 'Arrays, Random, Loops & Functions — 3-Color Memory Challenge',
  missionNameAr: 'تحدّي الذاكرة — 3 أزرار و3 مصابيح',
  missionNameEn: 'Memory Challenge — 3 Buttons & 3 LEDs',
  storySnippetAr:
    'غليتش مسح ذاكرة روبو فلم يعد يتذكر ترتيب الأضواء! لنساعده في بناء لعبة تحدّي الذاكرة بثلاثة ألوان (🔴 أحمر، 🟢 أخضر، 🔵 أزرق) باستخدام 3 أزرار و3 مصابيح!',
  durationMinutes: 120,
  xpReward: 150,
  badgeId: 'memory-champion',
  isFullyImplemented: true,

  timeline: [
    {
      stage: 'story',
      titleAr: 'القصة',
      duration: 10,
      icon: 'Film',
      descriptionAr: 'روبو يواجه لغز الذاكرة الضائعة مع غليتش ويحتاج إلى لعبة الألوان الأربعة.',
    },
    {
      stage: 'theory',
      titleAr: 'اكتشف الفكرة',
      duration: 15,
      icon: 'BookOpen',
      descriptionAr: 'كيف تحفظ المصفوفة تسلسل الألوان الثلاثة وتتحقق من ضغطات الأزرار.',
    },
    {
      stage: 'lab',
      titleAr: 'المختبر العملي',
      duration: 55,
      icon: 'Cpu',
      descriptionAr: 'تركيب 3 لمبات (أحمر، أخضر، أزرق) و3 أزرار وطنان على Breadboard وتشغيل اللعبة.',
    },
    {
      stage: 'break',
      titleAr: 'استراحة',
      duration: 5,
      icon: 'Coffee',
      descriptionAr: 'استراحة قصيرة للراحة وشرب الماء.',
    },
    {
      stage: 'games',
      titleAr: 'اللعبة الذكية',
      duration: 15,
      icon: 'Gamepad2',
      descriptionAr: 'تحدّي الذاكرة بـ 3 ألوان: تذكّر التسلسل ووصل إلى أعلى مستوى!',
    },
    {
      stage: 'quiz',
      titleAr: 'اختبر نفسك وابتكر',
      duration: 20,
      icon: 'Award',
      descriptionAr: 'اختبار سريع في المصفوفات والحلقات والدوال + تحدي تطوير البطولة.',
    },
  ],

  objectivesAr: [
    'استخدام المصفوفات (Arrays) لتخزين تسلسل الألوان الثلاثة (🔴 أحمر، 🟢 أخضر، 🔵 أزرق).',
    'استخدام الأرقام العشوائية random(0, 3) لإنشاء تسلسلات متجددة.',
    'تطبيق الحلقات (for و while) لعرض الأضواء وقراءة الأزرار الثلاثة.',
    'التحقق من إجابة اللاعب وإصدار صوت الخسارة وإنهاء الجولة فوراً عند الخطأ.',
  ],

  conceptsAr: [
    'المصفوفات (Arrays)',
    'الأرقام العشوائية random(0, 3)',
    'الحلقات (for / while Loops)',
    'الشروط (Conditions)',
    'الدوال (Functions)',
  ],

  arduinoRoleAr:
    'لوحة Arduino UNO تشغّل تسلسل الألوان الثلاثة (D6 أحمر، D7 أخضر، D8 أزرق) وتقرأ الأزرار الثلاثة (D2-D4)، وتصدر صوت الخسارة عبر الطنان D9 عند الخطأ!',

  story: {
    titleAr: 'ذاكرة روبو الضائعة وتحدّي الألوان الثلاثة!',
    characterSpeaker: 'robo',
    contentAr: [
      'يا أبطال! 🤖 لوح الذاكرة في مختبر روبو يضم 3 ألوان: أحمر 🔴، أخضر 🟢، وأزرق 🔵! لكنني أنسى ترتيبها بسرعة!',
      'نريد بناء لعبة **Memory Challenge** بسيطة وممتعة: يضيء الآردوينو تسلسلاً عشوائياً من الألوان الثلاثة، وعلى اللاعب الضغط على الأزرار الثلاثة بنفس الترتيب!',
    ],
    glitchActionAr:
      'عطّل غليتش مصفوفة الألوان الثلاثة وحذف التحقق من الأزرار، فلم يعد الآردوينو يعرف إذا ضغط الطفل اللون الصحيح أم أخطأ!',
    callToActionAr:
      'كيف نحفظ تسلسل الـ 3 ألوان في مصفوفة، ونقرأ الأزرار الثلاثة، وننهي الجولة بصوت الخسارة عند أول خطأ؟',
  },

  theory: {
    titleAr: 'المصفوفات + الحلقات + الشروط: سر تحدّي الذاكرة! 💡',
    summaryAr:
      'المصفوفة (Array) تحفظ ترتيب الألوان الثلاثة (0 إلى 2)، والحلقة تعرضها بالترتيب، والشرط يتحقق من ضغطة الزر!',
    sections: [
      {
        headingAr: '1. المصفوفة (Array) للألوان الثلاثة 🔴🟢🔵',
        contentAr:
          'نرمز لكل لون برقم داخل المصفوفة `sequence[20]`: (0 = أحمر 🔴، 1 = أخضر 🟢، 2 = أزرق 🔵) ونضيف لوناً جديداً بـ `random(0, 3)`.',
        codeExample: `int sequence[20];
sequence[0] = 0; // أحمر 🔴
sequence[1] = 1; // أخضر 🟢
sequence[2] = 2; // أزرق 🔵`,
        noteAr: 'الدالة random(0, 3) تختار رقماً عشوائياً من 0 إلى 2 (أي أحد الألوان الثلاثة).',
      },
      {
        headingAr: '2. قراءة الأزرار الثلاثة والتحقق من الخطأ ⚡',
        contentAr:
          'ننتظر ضغط الطفل على أحد الأزرار الثلاثة (D2, D3, D4)، وإذا لم يطابق `sequence[i]` يصدر الطنان صوت الخسارة وتنتهي الجولة فوراً!',
        codeExample: `if (waitForButton() != sequence[i]) {
  tone(BUZZER_PIN, 180, 500);
  level = 0;
  return;
}`,
        noteAr: 'استخدام INPUT_PULLUP يجعل ضغط الزر يعطي قيمة LOW نظيفة.',
      },
    ],
  },

  components: [
    {
      id: 'arduino-uno',
      nameAr: 'لوحة Arduino Uno',
      nameEn: 'Arduino Uno R3',
      count: 1,
      descriptionAr: 'تولّد التسلسلات العشوائية للألوان الثلاثة وتتحقق من ضغطات الأزرار.',
      roleAr: 'إدارة المصفوفة والأضواء والأزرار.',
      icon: 'Cpu',
    },
    {
      id: 'leds-3colors',
      nameAr: '3 مصابيح LED (🔴 أحمر، 🟢 أخضر، 🔵 أزرق)',
      nameEn: 'Red, Green & Blue LEDs',
      count: 3,
      descriptionAr: 'تعرض تسلسل الأضواء الثلاثة للمتسابق.',
      roleAr: 'أحمر D6، أخضر D7، أزرق D8.',
      icon: 'Zap',
    },
    {
      id: 'push-buttons-3',
      nameAr: '3 أزرار ضاغطة (Push Buttons)',
      nameEn: '3 Push Buttons',
      count: 3,
      descriptionAr: 'يضغط عليها اللاعب لإدخال ترتيب الألوان الثلاثة.',
      roleAr: 'أحمر D2، أخضر D3، أزرق D4 (عبر INPUT_PULLUP).',
      icon: 'ToggleRight',
    },
    {
      id: 'resistors-220-3',
      nameAr: '3 مقاومات 220Ω',
      nameEn: '3x 220Ω Resistors',
      count: 3,
      descriptionAr: 'تحمي المصابيح الثلاثة من التيار الزائد.',
      roleAr: 'توضع على التوالي مع الطرف القصير (-) لكل مصباح LED.',
      icon: 'Shield',
    },
    {
      id: 'buzzer',
      nameAr: 'طنان صوتي (Buzzer)',
      nameEn: 'Piezo Buzzer',
      count: 1,
      descriptionAr: 'نغمة مميزة لكل لون من الألوان الثلاثة، وصوت الخسارة عند الخطأ.',
      roleAr: 'موصول بالمنفذ الرقمي D9.',
      icon: 'Volume2',
    },
    {
      id: 'breadboard',
      nameAr: 'لوحة التجارب (Breadboard)',
      nameEn: 'Breadboard',
      count: 1,
      descriptionAr: 'لتثبيت المصابيح الثلاثة والأزرار الثلاثة والمقاومات وتوصيل السالب المشترك.',
      roleAr: 'تنظيم الدارة بشكل مرتب وآمن.',
      icon: 'Layers',
    },
  ],

  circuit: {
    descriptionAr:
      'دارة تحدّي الذاكرة بـ 3 ألوان: 3 أزرار (D2 أحمر، D3 أخضر، D4 أزرق) تقابلها 3 مصابيح محمية بـ 220Ω (D6 أحمر، D7 أخضر، D8 أزرق) مع طنان صوتي على D9 وخط GND مشترك.',
    wiringSteps: [
      {
        step: 1,
        instructionAr: 'وصّل منفذ GND في الآردوينو بالخط الأزرق السالب (-) في لوحة التجارب بسلك أسود.',
        color: '#1E293B',
        from: 'Arduino GND',
        to: 'الخط السالب (-) في Breadboard',
      },
      {
        step: 2,
        instructionAr: 'ركّب الأحمر 🔴: الزر بـ D2 والسالب (-)، واللمبة الحمراء (+) بـ D6 عبر مقاومة 220Ω للسالب.',
        color: '#EF4444',
        from: 'D2 & D6',
        to: 'زر ولمبة الأحمر 🔴',
      },
      {
        step: 3,
        instructionAr: 'ركّب الأخضر 🟢: الزر بـ D3 والسالب (-)، واللمبة الخضراء (+) بـ D7 عبر مقاومة 220Ω للسالب.',
        color: '#10B981',
        from: 'D3 & D7',
        to: 'زر ولمبة الأخضر 🟢',
      },
      {
        step: 4,
        instructionAr: 'ركّب الأزرق 🔵: الزر بـ D4 والسالب (-)، واللمبة الزرقاء (+) بـ D8 عبر مقاومة 220Ω للسالب.',
        color: '#3B82F6',
        from: 'D4 & D8',
        to: 'زر ولمبة الأزرق 🔵',
      },
      {
        step: 5,
        instructionAr: 'وصّل الطرف الموجب (+) للطنان الصوتي بمنفذ D9، والطرف السالب (-) بالخط السالب المشترك.',
        color: '#F59E0B',
        from: 'Arduino D9',
        to: 'Piezo Buzzer (+)',
      },
    ],
  },

  code: {
    brokenCode: `// ⚠️ كود غليتش المعطوب: ينقصه اللون الأزرق وINPUT_PULLUP والتحقق من الخطأ!
int leds[2] = {6, 7}; // ⚠️ ثغرة 1: وضع لونين فقط ونسي الأزرق (D8)!
int btns[2] = {2, 3};
int sequence[20];

void setup() {
  for (int i = 0; i < 2; i++) {
    pinMode(leds[i], OUTPUT);
    pinMode(btns[i], INPUT); // ⚠️ ثغرة 2: نسي INPUT_PULLUP!
  }
}

void loop() {
  // ⚠️ ثغرة 3: لا يتحقق من تطابق ضغطة الزر مع sequence[] ولا يصدر صوت الخسارة!
  digitalWrite(leds[0], HIGH);
  delay(400);
  digitalWrite(leds[0], LOW);
}`,
    brokenCodeExplanationAr:
      'نسي غليتش اللون الثالث (الأزرق D4/D8)، ونسي INPUT_PULLUP للأزرار، وحذف التحقق من إجابة اللاعب وإعادة الجولة عند الخطأ!',
    bugsList: [
      {
        line: 2,
        bugAr: 'تحديد لونين فقط ونسيان اللون الثالث الأزرق (زر D4 ولمبة D8).',
        fixAr: 'تحديث المصفوفات لتشمل 3 ألوان: {6, 7, 8} و {2, 3, 4}.',
        impactAr: 'المصباح والزر الأزرق لا يعملان في اللعبة.',
      },
      {
        line: 9,
        bugAr: 'استخدام INPUT بدل INPUT_PULLUP.',
        fixAr: 'تغييره إلى INPUT_PULLUP للأزرار الثلاثة.',
        impactAr: 'تظهر ضغطات عشوائية خاطئة في الأزرار.',
      },
      {
        line: 14,
        bugAr: 'عدم قراءة ضغطات الأزرار ومقارنتها مع التسلسل المحفوظ.',
        fixAr: 'إضافة التحقق `waitForButton() != sequence[i]` مع صوت الخسارة وإعادة level إلى 0 فوراً.',
        impactAr: 'اللعبة لا تتفاعل مع اللاعب ولا تنتهي عند الخطأ.',
      },
    ],
    repairedCode: `/*
  ===============================================================
  🎮 لعبة تحدّي الذاكرة — 3 ألوان (كود بسيط ومباشر بدون Serial)
  - الأزرار: أحمر(D2)، أخضر(D3)، أزرق(D4)
  - اللمبات: أحمر(D6)، أخضر(D7)، أزرق(D8)
  - الطنان: (D9)
  ===============================================================
*/

const int BTN_PINS[3]    = {2, 3, 4};     // 🔴 🟢 🔵
const int LED_PINS[3]    = {6, 7, 8};     // 🔴 🟢 🔵
const int COLOR_TONES[3] = {330, 440, 554};
const int BUZZER_PIN     = 9;

const int MAX_LEVEL = 20;
int sequence[MAX_LEVEL];
int level = 0;

// إضاءة لون واحد مع نغمته
void flashColor(int c, int ms) {
  digitalWrite(LED_PINS[c], HIGH);
  tone(BUZZER_PIN, COLOR_TONES[c], ms);
  delay(ms);
  digitalWrite(LED_PINS[c], LOW);
  delay(150);
}

// انتظار ضغط اللاعب على أحد الأزرار الثلاثة
int waitForButton() {
  while (true) {
    for (int c = 0; c < 3; c++) {
      if (digitalRead(BTN_PINS[c]) == LOW) {
        flashColor(c, 200);
        while (digitalRead(BTN_PINS[c]) == LOW);
        delay(30);
        return c;
      }
    }
  }
}

void setup() {
  for (int i = 0; i < 3; i++) {
    pinMode(BTN_PINS[i], INPUT_PULLUP);
    pinMode(LED_PINS[i], OUTPUT);
  }
  pinMode(BUZZER_PIN, OUTPUT);
  randomSeed(analogRead(A0));
}

void loop() {
  // إضافة لون عشوائي جديد للمستوى الحالي
  if (level < MAX_LEVEL) {
    sequence[level] = random(0, 3);
    level++;
  }

  // عرض تسلسل الأضواء مباشرة
  delay(500);
  for (int i = 0; i < level; i++) {
    flashColor(sequence[i], 380);
  }

  // التحقق من إجابة اللاعب — خطأ واحد ينهي الجولة فوراً دون فرصة ثانية
  for (int i = 0; i < level; i++) {
    if (waitForButton() != sequence[i]) {
      tone(BUZZER_PIN, 180, 500); // صوت الخسارة
      delay(1200);
      level = 0; // إعادة اللعبة من المستوى 1
      return;
    }
  }

  // نغمة نجاح المستوى والانتقال للتالي
  tone(BUZZER_PIN, 880, 120);
  delay(400);
}`,
    repairedCodeExplanationAr:
      'كود بسيط ومباشر لتشغيل لعبة تحدّي الذاكرة بـ 3 أزرار و3 مصابيح (أحمر، أخضر، أزرق): لا يضيء أي مصباح قبل بدء اللعب، يولّد التسلسل عشوائياً في `sequence[]`، وإذا أخطأ اللاعب يصدر صوت الخسارة وتنتهي جولته فوراً دون فرصة ثانية!',
  },

  challengeLevels: [
    {
      level: 'explorer',
      titleAr: 'مستوى المستكشف (3 ألوان)',
      titleEn: 'Explorer Tier',
      targetAudienceAr: 'للمبتدئين — تجميع الدارة ذات الـ 3 ألوان.',
      goalAr: 'توصيل اللمبات الثلاث والأزرار الثلاثة والطنان وتجربة تسلسل الألوان.',
      tasksAr: [
        'توصيل الأزرار D2, D3, D4 واللمبات D6, D7, D8 مع 3 مقاومات 220Ω.',
        'الوصول إلى المستوى 5 بنجاح في تحدّي الألوان الثلاثة.',
      ],
      hintAr: 'استعمل `random(0, 3)` ليختار الآردوينو بين الألوان الثلاثة (0، 1، 2)!',
    },
    {
      level: 'builder',
      titleAr: 'مستوى البنّاء (المصفوفة والحلقات)',
      titleEn: 'Builder Tier',
      targetAudienceAr: 'للمتوسطين — تخزين التسلسل والتحقق منه.',
      goalAr: 'حفظ التسلسل في `sequence[]` وتشغيله عبر حلقة `for`.',
      tasksAr: [
        'إضافة لون جديد عشوائياً في كل مستوى إلى المصفوفة.',
        'مقارنة ضغطات الأزرار الثلاثة مع عناصر المصفوفة.',
      ],
      hintAr: 'تأكد من تهيئة الأزرار بـ `INPUT_PULLUP`.',
    },
    {
      level: 'inventor',
      titleAr: 'مستوى المخترع (تحسين السرعة)',
      titleEn: 'Inventor Tier',
      targetAudienceAr: 'للمتقدمين — زيادة التحدي في المستويات العليا.',
      goalAr: 'تسريع عرض الألوان تدريجياً كلما ارتفع المستوى `level`.',
      tasksAr: [
        'تقليص زمن الإضاءة في `flashColor()` مع ارتفاع `level`.',
        'إضافة نغمة مميزة عند الوصول إلى المستوى 10.',
      ],
      hintAr: 'يمكنك حساب المدة عبر `max(160, 380 - level * 20)`.',
    },
  ],

  inventorChallenge: {
    titleAr: 'طوّر لعبة تحدّي الذاكرة بطريقتك! 🏆',
    character: 'robo',
    scenarioAr:
      'رائع! الآن لدينا لعبة تحدّي الذاكرة بـ 3 أزرار و3 مصابيح (🔴🟢🔵) تعمل بسلاسة. كيف ستطوّرها لتصبح أكثر حماساً؟',
    questionAr:
      'كيف تجعل الأضواء أسرع في المستويات العليا، أو كيف تضيف نغمة احتفالية إذا وصل اللاعب للمستوى 10؟ اشرح خطتك!',
    starterPromptAr:
      'اكتب فكرتك هنا بالعربية أو بكود C++ (مثال: نسرّع وقت الإضاءة كلما زاد level)...',
    keySignals: [
      { keywords: ['مصفوفة', 'sequence', 'array'], labelAr: 'استخدام المصفوفة' },
      { keywords: ['شرط', 'if', 'level'], labelAr: 'تطبيق شرط على المستوى' },
      { keywords: ['سرعة', 'delay', 'flashColor', 'for'], labelAr: 'تعديل سرعة الإضاءة أو الحلقات' },
    ],
    ideas: [
      {
        id: 'speed-boost',
        titleAr: '🚀 سرعة متزايدة بعد المستوى 5',
        descriptionAr: 'تقليص زمن إضاءة كل لون في `flashColor()` كلما ارتفع المستوى.',
        badgeAr: 'تحدي السرعة',
      },
      {
        id: 'victory-tune',
        titleAr: '🎵 نغمة بطل المستوى 10',
        descriptionAr: 'عزف لحن مميز على الطنان عندما يتجاوز اللاعب 10 مستويات متتالية!',
        badgeAr: 'تحدي البطل',
      },
    ],
    hintAr:
      'قلل مدة الإضاءة كل مستوى باستخدام `max(160, 380 - level * 20)` في دالة `flashColor()`.',
  },

  quiz: [
    {
      id: 'q1',
      difficulty: 'easy',
      questionAr: 'كم لوناً نستخدم في لعبة تحدّي الذاكرة، وما رقم دالة العشوائية المناسبة لها؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: '3 ألوان (🔴🟢🔵)، ونستخدم `random(0, 3)` لتوليد رقم من 0 إلى 2.',
          isCorrect: true,
          explanationAr: 'أحسنت! `random(0, 3)` تعطي الأرقام 0، 1، 2 لكل لون من الألوان الثلاثة.',
        },
        {
          id: 'opt-b',
          textAr: 'لونان فقط، ونستخدم `random(0, 2)`.',
          isCorrect: false,
          explanationAr: 'نستخدم 3 ألوان: أحمر، أخضر، وأزرق!',
        },
        {
          id: 'opt-c',
          textAr: '3 ألوان، ونستخدم `random(1, 3)`.',
          isCorrect: false,
          explanationAr: 'ترقيم المصفوفات يبدأ من 0، وللـ 3 ألوان نستخدم `random(0, 3)`.',
        },
      ],
    },
    {
      id: 'q2',
      difficulty: 'easy',
      questionAr: 'في المصفوفة `int sequence[3] = {0, 1, 2};` ما اللون المخزن في `sequence[2]`؟',
      category: 'predict-output',
      codeSnippet: `// 0=أحمر 🔴، 1=أخضر 🟢، 2=أزرق 🔵
int sequence[3] = {0, 1, 2};`,
      options: [
        {
          id: 'opt-a',
          textAr: 'اللون الأزرق 🔵 (الرقم 2).',
          isCorrect: true,
          explanationAr: 'ممتاز! الموقع `[0]` للأول، `[1]` للثاني، و`[2]` للثالث وهو الأزرق.',
        },
        {
          id: 'opt-b',
          textAr: 'اللون الأخضر 🟢.',
          isCorrect: false,
          explanationAr: 'الأخضر في `[1]`، بينما `[2]` هو العنصر الثالث (الأزرق).',
        },
      ],
    },
    {
      id: 'q3',
      difficulty: 'medium',
      questionAr: 'ماذا يحدث عندما يضغط اللاعب على زر خاطئ لا يطابق `sequence[i]`؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'يصدر الطنان صوت الخسارة وتنتهي الجولة فوراً لتعود اللعبة للمستوى الأول.',
          isCorrect: true,
          explanationAr: 'رائع! هذا يجعل اللعبة واضحة وسريعة بدون أي فرصة ثانية عند الخطأ.',
        },
        {
          id: 'opt-b',
          textAr: 'ينتقل اللاعب للمستوى التالي تلقائياً.',
          isCorrect: false,
          explanationAr: 'الخطأ ينهي الجولة ويُرجع `level = 0`.',
        },
      ],
    },
    {
      id: 'q4',
      difficulty: 'medium',
      questionAr: 'لماذا نهيئ الأزرار الثلاثة بالأمر `INPUT_PULLUP` داخل `setup()`؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'لحماية القراءة من التشويش فيكون الزر `HIGH` عادة و`LOW` عند الضغط فقط.',
          isCorrect: true,
          explanationAr: 'صحيح! بدون `INPUT_PULLUP` قد يلتقط الآردوينو ضغطات وهمية.',
        },
        {
          id: 'opt-b',
          textAr: 'لإضاءة المصابيح الثلاثة قبل بدء اللعبة.',
          isCorrect: false,
          explanationAr: 'الأزرار تستخدم `INPUT_PULLUP` للقراءة، أما المصابيح فتستخدم `OUTPUT`.',
        },
      ],
    },
    {
      id: 'q5',
      difficulty: 'medium',
      questionAr: 'لماذا نستخدم حلقة `for (int i = 0; i < level; i++)` لعرض تسلسل الأضواء؟',
      category: 'multiple-choice',
      codeSnippet: `for (int i = 0; i < level; i++) {\n  flashColor(sequence[i], 380);\n}`,
      options: [
        {
          id: 'opt-a',
          textAr: 'لتشغيل كل الألوان المخزنة في المصفوفة بالترتيب تلقائياً مهما زاد `level`.',
          isCorrect: true,
          explanationAr: 'ممتاز! بدلاً من تكرار الكود يدوياً، تعبر الحلقة `for` على كل خانة في `sequence[]` تلقائياً.',
        },
        {
          id: 'opt-b',
          textAr: 'لإطفاء الطنان الصوتي فقط.',
          isCorrect: false,
          explanationAr: 'الحلقة مسؤولة عن المرور على عناصر المصفوفة وعرضها بالترتيب.',
        },
        {
          id: 'opt-c',
          textAr: 'لإضاءة اللون الأحمر فقط في كل جولة.',
          isCorrect: false,
          explanationAr: 'تقرأ الحلقة `sequence[i]` في كل خطوة فتضيء اللون المحفوظ في تلك الخانة.',
        },
      ],
    },
    {
      id: 'q6',
      difficulty: 'hard',
      questionAr: 'ما فائدة كتابة دالة مخصصة مثل `flashColor(colorIndex, duration)` في الكود؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'تنظيم الكود وإعادة استخدام أمر إضاءة المصباح وتشغيل النغمة بدون تكرار.',
          isCorrect: true,
          explanationAr: 'بطل! الدوال (Functions) تجعل الكود نظيفاً وقصيراً وسهل التعديل.',
        },
        {
          id: 'opt-b',
          textAr: 'حذف جميع الألوان من المصفوفة.',
          isCorrect: false,
          explanationAr: 'الدالة تشغّل المصباح والنغمة المناسبة ولا تحذف المصفوفة.',
        },
        {
          id: 'opt-c',
          textAr: 'زيادة عدد الأزرار في الدارة إلى 10 أزرار.',
          isCorrect: false,
          explanationAr: 'عدد القطع الفيزيائية ثابت (3 أزرار و3 مصابيح)، والدالة تنظّم الكود فقط.',
        },
      ],
    },
  ],
};
