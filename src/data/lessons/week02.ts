import { LessonDetail } from '../../types/curriculum';

export const WEEK_02_LESSON: LessonDetail = {
  week: 2,
  month: 1,
  worldId: 1,
  titleAr: 'المصفوفات والحلقات والدوال — تحدّي الذاكرة (4 ألوان)',
  titleEn: 'Arrays, Random, Loops & Functions — 4-Color Memory Challenge',
  missionNameAr: 'تحدّي الذاكرة — 4 ألوان وفرصة الإنقاذ (1 ضد 1)',
  missionNameEn: 'Memory Challenge — 4 Colors & Second Chance Duel',
  storySnippetAr:
    'غليتش مسح ذاكرة روبو فلم يعد يتذكر ترتيب الأضواء! لنساعده في بناء لعبة تحدّي الذاكرة بالألوان الأربعة (🔴 أحمر، 🟢 أخضر، 🔵 أزرق، 🟡 أصفر) مع بطولة بين طفلين وفرصة الإنقاذ!',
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
      descriptionAr: 'كيف تحفظ المصفوفة تسلسل الألوان الأربعة وتكافئ اللاعبين بالنقاط وفرصة الإنقاذ.',
    },
    {
      stage: 'lab',
      titleAr: 'المختبر العملي',
      duration: 55,
      icon: 'Cpu',
      descriptionAr: 'تركيب 4 لمبات (أحمر، أخضر، أزرق، أصفر) و4 أزرار وطنان على Breadboard وتشغيل البطولة.',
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
      descriptionAr: 'بطولة تحدّي الذاكرة بـ 4 ألوان مع فرصة الإنقاذ وميض النقاط وتحديد الفائز!',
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
    'استخدام المصفوفات (Arrays) لتخزين تسلسل الألوان الأربعة (🔴 أحمر، 🟢 أخضر، 🔵 أزرق، 🟡 أصفر).',
    'استخدام الأرقام العشوائية random(0, 4) لإنشاء تسلسلات متجددة.',
    'تطبيق الحلقات (for و while) لتكرار عرض الأضواء ووميض المصباح بعدد نقاط اللاعب.',
    'برمجة وضع المنافسة بين طفلين مع ميزة فرصة الإنقاذ (Second Chance) لزيادة الحماس.',
    'حفظ نتائج اللاعبين في متغيرات وإعلان الفائز بوميض النقاط والنغمة الاحتفالية.',
  ],

  conceptsAr: [
    'المصفوفات (Arrays)',
    'الأرقام العشوائية random(0, 4)',
    'الحلقات (for / while Loops)',
    'الشروط وفرصة الإنقاذ (Second Chance)',
    'الدوال والمتغيرات (p1Score / p2Score)',
  ],

  arduinoRoleAr:
    'لوحة Arduino UNO تشغّل تسلسل الألوان الأربعة (D6 أحمر، D7 أخضر، D8 أزرق، D10 أصفر) عبر الأزرار (D2-D5)، تمنح اللاعب الثاني فرصة الإنقاذ عند خطأ الأول، تومض الضوء بعدد النقاط، وتعلن الفائز عبر الطنان D9!',

  story: {
    titleAr: 'ذاكرة روبو الضائعة وبطولة الألوان الأربعة!',
    characterSpeaker: 'robo',
    contentAr: [
      'يا أبطال! 🤖 لوح الذاكرة في مختبر روبو يضم 4 ألوان: أحمر 🔴، أخضر 🟢، أزرق 🔵، وأصفر 🟡! لكنني أنسى ترتيبها بسرعة!',
      'نريد بناء بطولة **Memory Challenge (1 ضد 1)**: يلعب الأول حتى يخطئ، فيحصل الثاني على **فرصة الإنقاذ** لإعادة نفس التسلسل وكسب نقطة إضافية، ثم يكمل دوره بنفس الصعوبة!',
    ],
    glitchActionAr:
      'عطّل غليتش مصفوفة الألوان الأربعة وحذف متغيرات النقاط وفرصة الإنقاذ، فلم يعد الآردوينو يعرف من الفائز ولا يومض بنقاطه!',
    callToActionAr:
      'كيف نحفظ تسلسل الـ 4 ألوان في مصفوفة، ونبرمج فرصة الإنقاذ، ونجعل الآردوينو يومض ضوء اللاعب بعدد نقاطه؟',
  },

  theory: {
    titleAr: 'المصفوفات + الحلقات + النقاط: سر البطولة! 💡',
    summaryAr:
      'المصفوفة (Array) تحفظ ترتيب الألوان الأربعة (0 إلى 3)، والمتغيرات تحفظ نقاط كل لاعب لتحديد الفائز ووميض ضوئه!',
    sections: [
      {
        headingAr: '1. المصفوفة (Array) للألوان الأربعة 🔴🟢🔵🟡',
        contentAr:
          'نرمز لكل لون برقم داخل المصفوفة `sequence[20]`: (0 = أحمر 🔴، 1 = أخضر 🟢، 2 = أزرق 🔵، 3 = أصفر 🟡) ونضيف لوناً جديداً بـ `random(0, 4)`.',
        codeExample: `int sequence[20];
sequence[0] = 0; // أحمر 🔴
sequence[1] = 1; // أخضر 🟢
sequence[2] = 2; // أزرق 🔵
sequence[3] = 3; // أصفر 🟡`,
        noteAr: 'الدالة random(0, 4) تختار رقماً عشوائياً من 0 إلى 3 (أي أحد الألوان الأربعة).',
      },
      {
        headingAr: '2. فرصة الإنقاذ (Second Chance) وحفظ النقاط 🏆',
        contentAr:
          'عندما يخطئ اللاعب الأول، نعطي اللاعب الثاني فرصة إعادة نفس التسلسل المحفوظ! وإذا نجح يحصل على نقطة إضافية في المتغير `p2Score`.',
        codeExample: `int p1Score = 0, p2Score = 0;
if (secondChanceSuccess()) {
  p2Score++; // نقطة إنقاذ إضافية للاعب الثاني!
}`,
        noteAr: 'كل مستوى ينجح فيه اللاعب يضيف +1 إلى متغير نقاطه الخاص.',
      },
      {
        headingAr: '3. وميض النقاط وتتويج الفائز بالضوء والنغمة ✨',
        contentAr:
          'عند نهاية البطولة، نستخدم حلقة `for` ليومض مصباح اللاعب بعدد مرات يساوي نقاطه، ثم يضيء لون الفائز مع نغمة احتفالية!',
        codeExample: `for (int i = 0; i < winnerScore; i++) {
  flashLed(winnerColor, 220); // يومض الضوء بعدد النقاط!
}`,
        noteAr: 'بهذه الطريقة يرى اللاعبون النتيجة عملياً على الأضواء وليس على الشاشة فقط!',
      },
    ],
  },

  components: [
    {
      id: 'arduino-uno',
      nameAr: 'لوحة Arduino Uno',
      nameEn: 'Arduino Uno R3',
      count: 1,
      descriptionAr: 'تولّد التسلسلات العشوائية للألوان الأربعة، تحفظ النقاط، وتدير فرصة الإنقاذ.',
      roleAr: 'إدارة المصفوفة، احتساب النقاط، وتتويج الفائز.',
      icon: 'Cpu',
    },
    {
      id: 'leds-4colors',
      nameAr: '4 مصابيح LED (🔴 أحمر، 🟢 أخضر، 🔵 أزرق، 🟡 أصفر)',
      nameEn: 'Red, Green, Blue & Yellow LEDs',
      count: 4,
      descriptionAr: 'تعرض تسلسل الأضواء، وتومض بعدد نقاط اللاعب في النهاية.',
      roleAr: 'أحمر D6، أخضر D7، أزرق D8، أصفر D10.',
      icon: 'Zap',
    },
    {
      id: 'push-buttons-4',
      nameAr: '4 أزرار ضاغطة (Push Buttons)',
      nameEn: '4 Push Buttons',
      count: 4,
      descriptionAr: 'يضغط عليها اللاعبان لإدخال ترتيب الألوان الأربعة.',
      roleAr: 'أحمر D2، أخضر D3، أزرق D4، أصفر D5 (عبر INPUT_PULLUP).',
      icon: 'ToggleRight',
    },
    {
      id: 'resistors-220-4',
      nameAr: '4 مقاومات 220Ω',
      nameEn: '4x 220Ω Resistors',
      count: 4,
      descriptionAr: 'تحمي المصابيح الأربعة من التيار الزائد.',
      roleAr: 'توضع على التوالي مع الطرف القصير (-) لكل مصباح LED.',
      icon: 'Shield',
    },
    {
      id: 'buzzer',
      nameAr: 'طنان صوتي (Buzzer)',
      nameEn: 'Piezo Buzzer',
      count: 1,
      descriptionAr: 'نغمة مميزة لكل لون من الألوان الأربعة، وصوت الخسارة، ونغمة الفوز الاحتفالية.',
      roleAr: 'موصول بالمنفذ الرقمي D9.',
      icon: 'Volume2',
    },
    {
      id: 'breadboard',
      nameAr: 'لوحة التجارب (Breadboard)',
      nameEn: 'Breadboard',
      count: 1,
      descriptionAr: 'لتثبيت المصابيح الأربعة والأزرار الأربعة والمقاومات وتوصيل السالب المشترك.',
      roleAr: 'تنظيم الدارة بشكل مرتب وآمن.',
      icon: 'Layers',
    },
  ],

  circuit: {
    descriptionAr:
      'دارة تحدّي الذاكرة بـ 4 ألوان: 4 أزرار (D2 أحمر، D3 أخضر، D4 أزرق، D5 أصفر) تقابلها 4 مصابيح محمية بـ 220Ω (D6 أحمر، D7 أخضر، D8 أزرق، D10 أصفر) مع طنان صوتي على D9 وخط GND مشترك.',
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
        instructionAr: 'ركّب الأصفر 🟡: الزر بـ D5 والسالب (-)، واللمبة الصفراء (+) بـ D10 عبر مقاومة 220Ω للسالب.',
        color: '#EAB308',
        from: 'D5 & D10',
        to: 'زر ولمبة الأصفر 🟡',
        cautionAr: 'انتبه: نستخدم D10 للأصفر لأن D9 محجوز للطنان الصوتي!',
      },
      {
        step: 6,
        instructionAr: 'وصّل الطرف الموجب (+) للطنان الصوتي بمنفذ D9، والطرف السالب (-) بالخط السالب المشترك.',
        color: '#F59E0B',
        from: 'Arduino D9',
        to: 'Piezo Buzzer (+)',
      },
    ],
  },

  code: {
    brokenCode: `// ⚠️ كود غليتش المعطوب: ينقصه اللون الأصفر وفرصة الإنقاذ وحفظ النقاط!
int leds[3] = {6, 7, 8}; // ⚠️ ثغرة 1: وضع 3 ألوان فقط ونسي الأصفر (D10)!
int btns[3] = {2, 3, 4};
int sequence[20];

void setup() {
  for (int i = 0; i < 3; i++) {
    pinMode(leds[i], OUTPUT);
    pinMode(btns[i], INPUT); // ⚠️ ثغرة 2: نسي INPUT_PULLUP!
  }
}

void loop() {
  // ⚠️ ثغرة 3: لا توجد متغيرات p1Score أو p2Score ولا فرصة إنقاذ ولا وميض للنقاط!
  digitalWrite(leds[0], HIGH);
  delay(400);
  digitalWrite(leds[0], LOW);
}`,
    brokenCodeExplanationAr:
      'نسي غليتش اللون الرابع (الأصفر D5/D10)، ونسي INPUT_PULLUP للأزرار، وحذف متغيرات النقاط وفرصة الإنقاذ وميض النتيجة!',
    bugsList: [
      {
        line: 2,
        bugAr: 'تحديد 3 ألوان فقط ونسيان اللون الرابع الأصفر (زر D5 ولمبة D10).',
        fixAr: 'تحديث المصفوفات لتشمل 4 ألوان: {6, 7, 8, 10} و {2, 3, 4, 5}.',
        impactAr: 'المصباح والزر الأصفر لا يعملان في اللعبة.',
      },
      {
        line: 9,
        bugAr: 'استخدام INPUT بدل INPUT_PULLUP.',
        fixAr: 'تغييره إلى INPUT_PULLUP للأزرار الأربعة.',
        impactAr: 'تظهر ضغطات عشوائية خاطئة في الأزرار.',
      },
      {
        line: 14,
        bugAr: 'عدم حفظ نقاط اللاعبين أو برمجة فرصة الإنقاذ وميض الفائز.',
        fixAr: 'إضافة p1Score و p2Score ودالة فرصة الإنقاذ ودالة blinkScore().',
        impactAr: 'لا يمكن التنافس بين طفلين ولا إعلان الفائز.',
      },
    ],
    repairedCode: `/*
  ===============================================================
  🏆 بطولة تحدّي الذاكرة — 4 ألوان + وضع المنافسة + فرصة الإنقاذ!
  - الأزرار: أحمر(D2)، أخضر(D3)، أزرق(D4)، أصفر(D5)
  - اللمبات: أحمر(D6)، أخضر(D7)، أزرق(D8)، أصفر(D10)
  - الطنان: (D9)
  ===============================================================
*/

const int BTN_PINS[4]    = {2, 3, 4, 5};     // 🔴 🟢 🔵 🟡
const int LED_PINS[4]    = {6, 7, 8, 10};    // 🔴 🟢 🔵 🟡
const int COLOR_TONES[4] = {330, 440, 554, 659};
const int BUZZER_PIN     = 9;

const int MAX_LEVEL = 20;
int sequence[MAX_LEVEL]; // مصفوفة تسلسل الألوان
int p1Score = 0;         // نقاط اللاعب 1
int p2Score = 0;         // نقاط اللاعب 2

// دالة إضاءة لون معين مع نغمته
void flashColor(int colorIdx, int durationMs) {
  digitalWrite(LED_PINS[colorIdx], HIGH);
  tone(BUZZER_PIN, COLOR_TONES[colorIdx], durationMs);
  delay(durationMs);
  digitalWrite(LED_PINS[colorIdx], LOW);
  delay(140);
}

// دالة عرض التسلسل حتى المستوى المطلوب
void showSequence(int len) {
  delay(450);
  for (int i = 0; i < len; i++) {
    flashColor(sequence[i], 380);
  }
}

// دالة انتظار ضغط الطفل على أحد الأزرار الـ 4
int waitForButton() {
  while (true) {
    for (int c = 0; c < 4; c++) {
      if (digitalRead(BTN_PINS[c]) == LOW) {
        flashColor(c, 200);
        while (digitalRead(BTN_PINS[c]) == LOW);
        return c;
      }
    }
  }
}

// دالة التحقق من إجابة اللاعب لتسلسل بطول len
bool checkPlayerInput(int len) {
  for (int i = 0; i < len; i++) {
    if (waitForButton() != sequence[i]) {
      return false; // أخطأ اللاعب!
    }
  }
  return true;
}

// دالة وميض ضوء اللاعب بعدد نقاطه!
void blinkScore(int ledIdx, int score) {
  for (int i = 0; i < score; i++) {
    flashColor(ledIdx, 220);
    delay(180);
  }
}

// دالة تتويج الفائز بالضوء والنغمة الاحتفالية
void celebrateWinner(int winnerLedIdx) {
  digitalWrite(LED_PINS[winnerLedIdx], HIGH);
  int melody[4] = {523, 659, 784, 1046};
  for (int i = 0; i < 4; i++) {
    tone(BUZZER_PIN, melody[i], 180);
    delay(200);
  }
  delay(2000);
  digitalWrite(LED_PINS[winnerLedIdx], LOW);
}

// تشغيل دور لاعب كامل يرجع عدد المستويات المنجزة
int playTurn(int playerNum) {
  int score = 0;
  for (int level = 1; level <= MAX_LEVEL; level++) {
    sequence[level - 1] = random(0, 4); // اختيار لون من الـ 4 ألوان
    showSequence(level);
    if (checkPlayerInput(level)) {
      score++;
      tone(BUZZER_PIN, 880, 100);
      delay(400);
    } else {
      tone(BUZZER_PIN, 180, 400); // صوت الخطأ
      delay(500);
      // ⭐ فرصة الإنقاذ عند خطأ اللاعب 1: تنبيه صوتي ثم يعيد اللاعب 2 نفس التسلسل!
      if (playerNum == 1) {
        tone(BUZZER_PIN, 600, 150); // إشارة فرصة الإنقاذ
        delay(300);
        showSequence(level);
        if (checkPlayerInput(level)) {
          p2Score++; // نقطة إضافية للاعب 2!
          tone(BUZZER_PIN, 988, 250); // نغمة نجاح الإنقاذ
        }
      }
      break;
    }
  }
  return score;
}

void setup() {
  for (int i = 0; i < 4; i++) {
    pinMode(BTN_PINS[i], INPUT_PULLUP);
    pinMode(LED_PINS[i], OUTPUT);
  }
  pinMode(BUZZER_PIN, OUTPUT);
  randomSeed(analogRead(A0));

  // وميض ترحيبي بالألوان الـ 4 لتأكيد جاهزية اللعبة
  for (int i = 0; i < 4; i++) {
    digitalWrite(LED_PINS[i], HIGH);
    tone(BUZZER_PIN, COLOR_TONES[i], 120);
    delay(150);
    digitalWrite(LED_PINS[i], LOW);
  }
}

void loop() {
  p1Score = 0; p2Score = 0;

  // إشارة بدء دور اللاعب 1 (وميضان للمصباح الأحمر 🔴)
  flashColor(0, 200); delay(100); flashColor(0, 200); delay(600);
  p1Score = playTurn(1);

  delay(1200);

  // إشارة بدء دور اللاعب 2 (وميضان للمصباح الأزرق 🔵)
  flashColor(2, 200); delay(100); flashColor(2, 200); delay(600);
  p2Score += playTurn(2);

  delay(800);

  // وميض ضوء كل لاعب بعدد نقاطه (تواصل فيزيائي خالص بالأضواء)
  blinkScore(0, p1Score); // وميض الأحمر بنقاط اللاعب 1
  delay(800);
  blinkScore(2, p2Score); // وميض الأزرق بنقاط اللاعب 2
  delay(1000);

  // إعلان البطل وتتويجه بالضوء المستمر والنغمة الاحتفالية
  if (p1Score >= p2Score) {
    celebrateWinner(0); // إضاءة الأحمر مع لحن النصر
  } else {
    celebrateWinner(2); // إضاءة الأزرق مع لحن النصر
  }
  delay(3500);
}`,
    repairedCodeExplanationAr:
      'برنامج كامل يدير الألوان الأربعة (أحمر، أخضر، أزرق، أصفر)، يحتفظ بنقاط اللاعبين في `p1Score` و`p2Score`، يمنح اللاعب الثاني **فرصة الإنقاذ** عند خطأ الأول لنيل نقطة إضافية، يومض ضوء كل لاعب بعدد نقاطه، ثم يشعل لون الفائز مع نغمة احتفالية!',
  },

  challengeLevels: [
    {
      level: 'explorer',
      titleAr: 'مستوى المستكشف (4 ألوان)',
      titleEn: 'Explorer Tier',
      targetAudienceAr: 'للمبتدئين — تجميع الدارة ذات الـ 4 ألوان.',
      goalAr: 'توصيل اللمبات الأربع والأزرار الأربعة والطنان وتجربة تسلسل الألوان.',
      tasksAr: [
        'توصيل الأزرار D2, D3, D4, D5 واللمبات D6, D7, D8, D10 مع مقاومات 220Ω.',
        'الوصول إلى المستوى 5 بنجاح في تحدّي الألوان الأربعة.',
      ],
      hintAr: 'استعمل `random(0, 4)` ليظهر اللون الأصفر ضمن الاحتمالات!',
    },
    {
      level: 'builder',
      titleAr: 'مستوى البنّاء (فرصة الإنقاذ)',
      titleEn: 'Builder Tier',
      targetAudienceAr: 'للمتوسطين — تفعيل منافسة اللاعبين وفرصة الإنقاذ.',
      goalAr: 'برمجة دور اللاعب 1 ثم منح اللاعب 2 فرصة إعادة التسلسل نفسه عند الخطأ لكسب +1 نقطة.',
      tasksAr: [
        'حفظ نقاط اللاعبين في `p1Score` و `p2Score`.',
        'عند خطأ اللاعب 1، استدعاء `showSequence(level)` للاعب 2 لمنحه فرصة الإنقاذ.',
      ],
      hintAr: 'تذكّر أن تزيد `p2Score++` فور نجاح اللاعب 2 في فرصة الإنقاذ.',
    },
    {
      level: 'inventor',
      titleAr: 'مستوى المخترع (وميض النقاط والتتويج)',
      titleEn: 'Inventor Tier',
      targetAudienceAr: 'للمتقدمين — إخراج النتيجة بالضوء والصوت.',
      goalAr: 'برمجة دالة `blinkScore()` لوميض ضوء اللاعب بعدد نقاطه، ثم تتويج البطل بنغمة احتفالية.',
      tasksAr: [
        'استخدام حلقة `for (int i = 0; i < score; i++)` للوميض بعدد النقاط.',
        'مقارنة `p1Score` و `p2Score` لإضاءة لون الفائز وعزف لحن النصر.',
      ],
      hintAr: 'اجمع النوتات `{523, 659, 784, 1046}` في مصفوفة لعزف لحن احتفالي!',
    },
  ],

  inventorChallenge: {
    titleAr: 'طوّر بطولة تحدّي الذاكرة بطريقتك! 🏆',
    character: 'robo',
    scenarioAr:
      'رائع! الآن لدينا 4 ألوان (🔴🟢🔵🟡) وفرصة الإنقاذ وميض النقاط. كيف ستطوّر البطولة لتصبح أكثر حماساً؟',
    questionAr:
      'إذا أخطأ اللاعب الثاني أيضاً، هل تمنح اللاعب الأول فرصة إنقاذ متبادلة؟ أم تجعل الأضواء أسرع في المستويات العليا؟ اشرح خطتك!',
    starterPromptAr:
      'اكتب فكرتك هنا بالعربية أو بكود C++ (مثال: نمنح اللاعب الأول فرصة إنقاذ أيضاً أو نسرّع وقت الإضاءة)...',
    keySignals: [
      { keywords: ['متغير', 'score', 'p1', 'p2', 'نقاط'], labelAr: 'استخدام متغيرات النقاط' },
      { keywords: ['إنقاذ', 'فرصة', 'chance', 'شرط', 'if'], labelAr: 'تطبيق شرط فرصة الإنقاذ' },
      { keywords: ['وميض', 'blink', 'for', 'حلقة', 'سرعة', 'delay'], labelAr: 'استخدام الحلقات للوميض أو السرعة' },
    ],
    ideas: [
      {
        id: 'mutual-rescue',
        titleAr: '⚡ إنقاذ متبادل للطرفين',
        descriptionAr: 'تطبيق فرصة الإنقاذ أيضاً للاعب الأول عندما يخطئ اللاعب الثاني!',
        badgeAr: 'تحدي العدالة',
      },
      {
        id: 'speed-boost',
        titleAr: '🚀 سرعة متزايدة بعد المستوى 5',
        descriptionAr: 'تقليص زمن إضاءة كل لون في `flashColor()` كلما ارتفع المستوى.',
        badgeAr: 'تحدي السرعة',
      },
      {
        id: 'tie-breaker',
        titleAr: '🔥 جولة فاصلة عند التعادل',
        descriptionAr: 'إذا تساوى `p1Score == p2Score` تبدأ جولة سريعة لتحديد البطل!',
        badgeAr: 'تحدي البطولة',
      },
    ],
    hintAr:
      'في دالة `playTurn()` أضف شرطاً للتعامل مع خطأ اللاعب 2 أيضاً، أو قلل `durationMs` كل مستوى باستخدام `max(150, 380 - level * 25)`.',
  },

  quiz: [
    {
      id: 'q1',
      difficulty: 'easy',
      questionAr: 'كم لوناً نستخدم في بطولة تحدّي الذاكرة الجديدة، وما رقم دالة العشوائية المناسبة لها؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: '4 ألوان (🔴🟢🔵🟡)، ونستخدم `random(0, 4)` لتوليد رقم من 0 إلى 3.',
          isCorrect: true,
          explanationAr: 'أحسنت! `random(0, 4)` تعطي الأرقام 0، 1، 2، 3 لكل لون من الألوان الأربعة.',
        },
        {
          id: 'opt-b',
          textAr: 'لونان فقط، ونستخدم `random(0, 2)`.',
          isCorrect: false,
          explanationAr: 'نستخدم 4 ألوان: أحمر، أخضر، أزرق، وأصفر!',
        },
        {
          id: 'opt-c',
          textAr: '4 ألوان، ونستخدم `random(1, 3)`.',
          isCorrect: false,
          explanationAr: 'ترقيم المصفوفات يبدأ من 0، وللـ 4 ألوان نستخدم `random(0, 4)`.',
        },
      ],
    },
    {
      id: 'q2',
      difficulty: 'easy',
      questionAr: 'في المصفوفة `int sequence[4] = {0, 1, 2, 3};` ما اللون المخزن في `sequence[3]`؟',
      category: 'predict-output',
      codeSnippet: `// 0=أحمر 🔴، 1=أخضر 🟢، 2=أزرق 🔵، 3=أصفر 🟡
int sequence[4] = {0, 1, 2, 3};`,
      options: [
        {
          id: 'opt-a',
          textAr: 'اللون الأصفر 🟡 (الرقم 3).',
          isCorrect: true,
          explanationAr: 'ممتاز! الموقع `[0]` للأول، `[1]` للثاني، `[2]` للثالث، و`[3]` للرابع وهو الأصفر.',
        },
        {
          id: 'opt-b',
          textAr: 'اللون الأزرق 🔵.',
          isCorrect: false,
          explanationAr: 'الأزرق في `[2]`، بينما `[3]` هو العنصر الرابع (الأصفر).',
        },
      ],
    },
    {
      id: 'q3',
      difficulty: 'medium',
      questionAr: 'ماذا يحدث في ميزة «فرصة الإنقاذ» عندما يخطئ اللاعب الأول؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'يعرض الآردوينو نفس التسلسل للاعب الثاني؛ وإذا نجح يحصل على نقطة إضافية!',
          isCorrect: true,
          explanationAr: 'رائع! هذا يجعل اللاعب الثاني متيقظاً طوال وقت لعب الأول ويزيد الإثارة!',
        },
        {
          id: 'opt-b',
          textAr: 'يفوز اللاعب الأول فوراً.',
          isCorrect: false,
          explanationAr: 'الذي يخطئ يخسر دوره، ويحصل اللاعب الثاني على فرصة إنقاذ ونقطة إضافية إن نجح!',
        },
      ],
    },
    {
      id: 'q4',
      difficulty: 'medium',
      questionAr: 'ماذا تفعل دالة `blinkScore(ledIdx, score)` في نهاية البطولة؟',
      category: 'predict-output',
      codeSnippet: `for (int i = 0; i < score; i++) {
  flashColor(ledIdx, 220);
}`,
      options: [
        {
          id: 'opt-a',
          textAr: 'تومض مصباح اللاعب بعدد مرات يساوي نقاطه ليعرف الجميع نتيجته!',
          isCorrect: true,
          explanationAr: 'صحيح! إذا كانت نقاطك 4 فستتكرر الحلقة 4 مرات ويومض الضوء 4 مرات.',
        },
        {
          id: 'opt-b',
          textAr: 'تحذف نقاط اللاعبين إلى الصفر.',
          isCorrect: false,
          explanationAr: 'الحلقة `for` تعبّر عن النقاط بوميض الضوء.',
        },
      ],
    },
    {
      id: 'q5',
      difficulty: 'medium',
      questionAr: 'أين يخزّن الآردوينو مجموع نقاط اللاعب الأول واللاعب الثاني؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'في متغيرين برمجيين مثل `p1Score` و `p2Score`.',
          isCorrect: true,
          explanationAr: 'بطل! المتغيرات تحفظ نتيجة كل لاعب حتى نقارنها ونعلن الفائز في النهاية.',
        },
        {
          id: 'opt-b',
          textAr: 'داخل سلك الـ GND الأسود.',
          isCorrect: false,
          explanationAr: 'الأسلاك تنقل الكهرباء فقط، أما النقاط فتُحفظ في المتغيرات البرمجية.',
        },
      ],
    },
    {
      id: 'q6',
      difficulty: 'hard',
      questionAr: 'في نهاية البطولة، كيف يعلن الآردوينو عن الفائز عملياً على الدارة؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'يضيء لون الفائز باستمرار ويصدر نغمة احتفالية عبر الطنان الصوتي.',
          isCorrect: true,
          explanationAr: 'رائع! هكذا تجمع البطولة بين البرمجة والضوء والصوت لتتويج البطل.',
        },
        {
          id: 'opt-b',
          textAr: 'يطفئ جميع الأضواء ولا يصدر أي صوت.',
          isCorrect: false,
          explanationAr: 'بل يضيء لون الفائز ويعزف نغمة النصر!',
        },
      ],
    },
  ],
};
