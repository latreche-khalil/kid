import { LessonDetail } from '../../types/curriculum';

export const WEEK_03_LESSON: LessonDetail = {
  week: 4,
  month: 1,
  worldId: 1,
  titleAr: 'صناعة الصوت والنغمات بالأزرار — بيانو الآردوينو',
  titleEn: 'Making Music with Push Buttons & Buzzer — Arduino Piano',
  missionNameAr: 'بيانو الآردوينو بالأزرار (4 نغمات موسيقية) 🎹',
  missionNameEn: 'Arduino Button Piano (Do - Re - Mi - Fa)',
  storySnippetAr:
    'يريد روبو عزف معزوفة جميلة في حفلة المختبر، لكن آلة البيانو تعطلت! سنبني معاً بيانو إلكترونياً حقيقياً بـ 4 أزرار وطنان صوتي يعزف نغمات دو، ري، مي، فا!',
  durationMinutes: 90,
  xpReward: 160,
  badgeId: 'piano-maker',
  isFullyImplemented: true,

  timeline: [
    {
      stage: 'lesson',
      titleAr: 'الشرح وبناء البيانو',
      duration: 45,
      icon: 'BookOpen',
      descriptionAr: 'فهم النغمات والترددات وتوصيل 4 أزرار مع الطنان الصوتي وبرمجة البيانو.',
    },
    {
      stage: 'quiz',
      titleAr: 'الاختبار التفاعلي',
      duration: 45,
      icon: 'Award',
      descriptionAr: 'اختبار ممتع من 6 شرائح حول دالة tone() والأزرار والشروط.',
    },
  ],

  objectivesAr: [
    'عزف 4 نغمات موسيقية باستخدام دالة `tone()` وإيقافها بـ `noTone()`.',
    'توصيل **5 أزرار ضاغطة** (`D2`–`D5` للنغمات + الزر الخامس `D6` لتبديل الصوت) مع `INPUT_PULLUP`.',
    'تبديل صوت البيانو بين **بيانو 🎹** و**أركيد 👾** بضغطة على الزر الخامس.',
    'استخدام الشروط `if / else if / else` لتنظيم أوامر الأزرار بوضوح.',
  ],

  conceptsAr: [
    'دالة الصوت `tone(pin, freq)`',
    'إيقاف الصوت `noTone(pin)`',
    'التردد الصوتي بالهرتز (`Hz`)',
    'قراءة 5 أزرار عبر `INPUT_PULLUP`',
    'الشروط `if / else if / else`',
  ],

  arduinoRoleAr:
    'تقرأ لوحة Arduino UNO الأزرار الخمسة باستمرار: الأزرار `D2`–`D5` تعزف النغمات الأربع على الطنان (`D9`)، والزر الخامس (`D6`) يبدّل الصوت بين البيانو والأركيد!',

  story: {
    titleAr: 'حفلة روبو الموسيقية وبيانو الأزرار! 🎹',
    characterSpeaker: 'robo',
    contentAr: [
      'أهلاً يا أبطال! اليوم لدينا حفلة جميلة في المختبر، ونريد أن نبني **بيانو إلكترونياً** بأيدينا باستخدام لوحة الآردوينو و4 أزرار ضاغطة وطنان صوتي!',
      'كل زر سنضغط عليه سيعزف نغمة موسيقية مختلفة: **دو 🎵، ري 🎵، مي 🎵، فا 🎵**!',
    ],
    glitchActionAr:
      'الطنان الصوتي يصدر صوتاً واحداً مملاً فقط! كيف نجعله يعزف 4 نغمات موسيقية مختلفة حسب الزر الذي نضغطه؟',
    callToActionAr:
      'ما الرقم الذي يغيّر حدة الصوت في الآردوينو، وكيف نوقف الصوت فور رفع إصبعنا عن الزر؟',
  },

  theory: {
    titleAr: 'كيف يعزف الآردوينو الموسيقى؟ 🎵',
    summaryAr: 'نستخدم الترددات مع دالة `tone()` لعزف النغمات، و`else if` لقراءة كل زر بوضوح.',
    sections: [
      {
        headingAr: '1. سر النغمات: دالة `tone()` والتردد (`Hz`) 🔊',
        contentAr:
          'الصوت عبارة عن اهتزازات سريعة تُقاس بالهرتز (`Hz`). كلما زاد الرقم أصبح الصوت أعلى وأحدّ!',
        bulletPointsAr: [
          'نكتب `tone(BUZZER, 262)` لعزف نغمة **دو**، و`tone(BUZZER, 349)` لنغمة **فا**.',
          'عندما نرفع إصبعنا نكتب `noTone(BUZZER)` ليصمت البيانو فوراً.',
        ],
        noteAr: 'دو = 262 • ري = 294 • مي = 330 • فا = 349 هرتز!',
      },
      {
        headingAr: '2. الزر الخامس (`D6`): تبديل الصوت بين بيانو وأركيد 🎛️',
        contentAr:
          'بإضافة **زر خامس** على المنفذ `D6` نحفظ متغيراً اسمه `mode` يبدّل صوت النغمات الأربع بين وضعين ممتعين بضغطة واحدة!',
        bulletPointsAr: [
          'وضع البيانو (`mode = 0`): يعزف التردد الأصلي `freq` بصوت ناعم.',
          'وضع الأركيد (`mode = 1`): يعزف `freq * 2` بصوت حاد ومرح مثل ألعاب الفيديو!',
        ],
        noteAr: 'مع `INPUT_PULLUP` للأزرار الخمسة لا نحتاج أي مقاومات — التوصيل سهل ونظيف جداً!',
      },
    ],
  },

  components: [
    {
      id: 'arduino-uno',
      nameAr: 'لوحة آردوينو UNO R3',
      nameEn: 'Arduino UNO R3',
      count: 1,
      descriptionAr: 'العقل الذي يقرأ الأزرار ويعزف النغمات على الطنان.',
      roleAr: 'قراءة الأزرار D2–D5 وإخراج النغمات عبر D9.',
      icon: 'Cpu',
    },
    {
      id: 'push-buttons-4',
      nameAr: '4 أزرار للنغمات (دو، ري، مي، فا)',
      nameEn: '4x Note Push Buttons',
      count: 4,
      descriptionAr: 'تمثل مفاتيح البيانو الأربعة على لوحة التجارب.',
      roleAr: 'موصولة بالمنافذ D2، D3، D4، D5 والخط السالب GND.',
      icon: 'CircleDot',
    },
    {
      id: 'push-button-mode',
      nameAr: 'الزر الخامس (تبديل الصوت: بيانو / أركيد)',
      nameEn: '5th Mode Push Button',
      count: 1,
      descriptionAr: 'يبدّل بين وضع البيانو ووضع ألعاب الأركيد.',
      roleAr: 'موصول بالمنفذ D6 والخط السالب GND.',
      icon: 'Sparkles',
    },
    {
      id: 'buzzer',
      nameAr: 'طنان صوتي (Piezo Buzzer)',
      nameEn: 'Piezo Buzzer',
      count: 1,
      descriptionAr: 'السماعة الصغيرة التي تُخرج النغمات الموسيقية.',
      roleAr: 'الطرف الموجب (+) في D9 والطرف السالب (-) في GND.',
      icon: 'Volume2',
    },
    {
      id: 'breadboard',
      nameAr: 'لوحة التجارب (Breadboard)',
      nameEn: 'Solderless Breadboard',
      count: 1,
      descriptionAr: 'قاعدة نرتّب عليها الأزرار الأربعة كصفّ بيانو جميل.',
      roleAr: 'تثبيت الأزرار والطنان وتجميع خط السالب المشترك.',
      icon: 'Layers',
    },
    {
      id: 'jumper-wires',
      nameAr: 'أسلاك توصيل ملونة (Jumper Wires)',
      nameEn: 'Jumper Wires',
      count: 10,
      descriptionAr: 'لربط الأزرار والطنان بلوحة الآردوينو.',
      roleAr: 'أحمر، برتقالي، أخضر، أزرق للأزرار + أصفر للطنان + أسود للسالب.',
      icon: 'Cable',
    },
  ],

  circuit: {
    descriptionAr:
      'كل زر من الأزرار الـ 5 مستقل لوحده: طرف إلى منفذه في الآردوينو وطرف بسلك قصير مباشر إلى الخط السالب (-) بدون ربط أي زر بزر آخر، مع طنان صوتي على D9.',
    diagramImage: '/images/lesson3-piano-circuit.png',
    wiringSteps: [
      {
        step: 1,
        instructionAr: 'وصّل سلكاً أسود واحداً من `Arduino GND` إلى الخط السالب الأزرق `(-)` في لوحة التجارب.',
        color: '#1E293B',
        from: 'Arduino GND',
        to: 'الخط السالب (-)',
      },
      {
        step: 2,
        instructionAr: 'ثبّت زر **دو** 🔴 لوحده: سلك إلى `D2` وسلك أسود قصير مباشر إلى الخط السالب `(-)` أمامه.',
        color: '#EF4444',
        from: 'Arduino D2',
        to: 'زر دو (مستقل)',
      },
      {
        step: 3,
        instructionAr: 'ثبّت زر **ري** 🟠 (`D3`) وزر **مي** 🟢 (`D4`) وزر **فا** 🔵 (`D5`) — كل زر مستقل بسلك لمنفذه وسلك قصير مباشر إلى `(-)`.',
        color: '#10B981',
        from: 'D3, D4, D5',
        to: 'ري، مي، فا (كل زر مستقل)',
      },
      {
        step: 4,
        instructionAr: 'ثبّت **الزر الخامس البنفسجي** 🟣 لوحده: سلك إلى `D6` وسلك أسود قصير مباشر إلى `(-)` أمامه.',
        color: '#8B5CF6',
        from: 'Arduino D6',
        to: 'الزر الخامس (مستقل)',
      },
      {
        step: 5,
        instructionAr: 'ثبّت الطنان الصوتي (Buzzer): الموجب `(+)` إلى `D9` والسالب `(-)` بسلك أسود مباشر إلى الخط السالب `(-)`.',
        color: '#F59E0B',
        from: 'Arduino D9',
        to: 'Piezo Buzzer (+)',
        cautionAr: 'لا تربط الأزرار ببعضها — كل زر يذهب بسلك قصير مباشر إلى الخط السالب (-).',
      },
    ],
  },

  code: {
    brokenCode: `const int BTN_DO = 2;
const int BUZZER = 9;

void setup() {
  pinMode(BTN_DO, INPUT);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  if (digitalRead(BTN_DO) == LOW) {
    tone(BUZZER, 262);
  }
}`,
    brokenCodeExplanationAr:
      'في هذا الكود الناقص: لم نفعّل `INPUT_PULLUP`، ونسينا الأزرار الثلاثة الأخرى، ونسينا إيقاف الصوت بـ `noTone()`!',
    bugsList: [
      {
        line: 5,
        bugAr: 'استخدام INPUT بدل INPUT_PULLUP.',
        fixAr: 'تغييرها إلى pinMode(BTN_DO, INPUT_PULLUP).',
        impactAr: 'قد يصدر البيانو صوتاً عشوائياً بدون لمس الزر.',
      },
      {
        line: 12,
        bugAr: 'عدم كتابة else { noTone(BUZZER); }.',
        fixAr: 'إضافة noTone(BUZZER) عند عدم ضغط أي زر.',
        impactAr: 'سيبقى الصوت يعمل باستمرار حتى بعد رفع الإصبع!',
      },
    ],
    repairedCode: `// 🎹 بيانو الآردوينو بـ 5 أزرار (4 نغمات + زر تبديل الصوت) — الحصة 4
int mode = 0; // 0 = بيانو 🎹 | 1 = أركيد 👾

// دالة عزف النغمة حسب الوضع
void play(int freq) {
  if (mode == 0) tone(9, freq);     // 🎹 بيانو
  else           tone(9, freq * 2); // 👾 أركيد
}

void setup() {
  for (int p = 2; p <= 6; p++) pinMode(p, INPUT_PULLUP); // الأزرار الـ 5 (D2..D6)
  pinMode(9, OUTPUT);                                    // الطنان الصوتي (D9)
}

void loop() {
  // الزر الخامس (D6): التبديل بين البيانو والأركيد
  if (digitalRead(6) == LOW) {
    if (mode == 0) mode = 1;
    else           mode = 0;
    delay(300);
  }

  // أزرار النغمات الأربع (D2..D5)
  if (digitalRead(2) == LOW)      play(262); // دو 🎵
  else if (digitalRead(3) == LOW) play(294); // ري 🎵
  else if (digitalRead(4) == LOW) play(330); // مي 🎵
  else if (digitalRead(5) == LOW) play(349); // فا 🎵
  else                            noTone(9); // إيقاف الصوت عند رفع اليد
}`,
    repairedCodeExplanationAr:
      'كود بسيط ونظيف بـ 5 أزرار: الأزرار `D2`–`D5` تعزف النغمات الأربع عبر `play(freq)`، والزر الخامس `D6` يبدّل بين البيانو (`freq`) والأركيد (`freq * 2`)، وفي `else` يتوقف الصوت فوراً بـ `noTone(9)`!',
  },

  challengeLevels: [],

  stages: [
    {
      id: 'stage-1',
      labelAr: 'المرحلة 1: البيانو الأساسي',
      shortLabelAr: 'المرحلة 1',
      fileName: 'piano_5buttons.ino',
      titleAr: 'صناعة الصوت والنغمات بالأزرار — بيانو الآردوينو',
      missionNameAr: 'بيانو الآردوينو بالأزرار (4 نغمات موسيقية) 🎹',
      missionNameEn: 'Arduino Button Piano (Do - Re - Mi - Fa)',
      arduinoRoleAr:
        'يقرأ الأزرار `D2–D5` لعزف النغمات على `D9`.\nيقرأ الزر الخامس `D6` لتبديل الصوت.',
      objectivesAr: [
        'عزف 4 نغمات بـ `tone()` وإيقافها بـ `noTone()`.',
        'توصيل 5 أزرار (`D2–D6`) مع `INPUT_PULLUP`.',
        'تبديل الصوت بين بيانو وأركيد بالزر الخامس.',
      ],
      conceptsAr: [
        'دالة الصوت `tone(pin, freq)`',
        'إيقاف الصوت `noTone(pin)`',
        'التردد الصوتي بالهرتز (`Hz`)',
        'قراءة 5 أزرار عبر `INPUT_PULLUP`',
        'الشروط `if / else if / else`',
      ],
      story: {
        titleAr: 'المرحلة 1: بيانو بـ 5 أزرار',
        characterSpeaker: 'robo',
        contentAr: [
          'نبني بيانو بـ 5 أزرار وطنان صوتي.\n4 أزرار للنغمات (دو، ري، مي، فا).\nالزر الخامس يبدّل بين البيانو والأركيد.',
        ],
        glitchActionAr:
          'كيف نعطي كل زر نغمة مختلفة؟\nوكيف نوقف الصوت فور رفع اليد؟',
        callToActionAr: 'نستخدم `tone()` مع تردد كل نغمة و`noTone()` عند الإفلات.',
      },
      theory: {
        titleAr: 'كيف يعزف الآردوينو النغمات؟',
        summaryAr:
          '`tone()` تشغّل التردد بالهرتز.\n`noTone()` توقف الصوت فوراً.',
        sections: [
          {
            headingAr: '1. `tone()` والتردد `Hz`',
            contentAr:
              'كل رقم هرتز (`Hz`) يعطي نغمة مختلفة.\nالرقم الأكبر يعطي صوتاً أحدّ.',
            bulletPointsAr: [
              'عزف نغمة دو: `tone(9, 262);`',
              'إيقاف الصوت: `noTone(9);`',
            ],
            noteAr: 'دو 262 • ري 294 • مي 330 • فا 349 Hz.',
          },
          {
            headingAr: '2. الزر الخامس `D6` (بيانو / أركيد)',
            contentAr: 'المتغير `mode` يبدّل الصوت بين وضعين بضغطة واحدة:',
            bulletPointsAr: [
              '`mode = 0` ← بيانو (`freq`).',
              '`mode = 1` ← أركيد (`freq * 2`).',
            ],
            noteAr: 'مع `INPUT_PULLUP` لا نحتاج مقاومات للأزرار.',
          },
        ],
      },
      components: [
        {
          id: 'arduino-uno',
          nameAr: 'لوحة آردوينو UNO R3',
          nameEn: 'Arduino UNO R3',
          count: 1,
          descriptionAr: 'العقل الذي يقرأ الأزرار ويعزف النغمات على الطنان.',
          roleAr: 'قراءة الأزرار D2–D6 وإخراج النغمات عبر D9.',
          icon: 'Cpu',
        },
        {
          id: 'push-buttons-4',
          nameAr: '4 أزرار للنغمات (دو، ري، مي، فا)',
          nameEn: '4x Note Push Buttons',
          count: 4,
          descriptionAr: 'تمثل مفاتيح البيانو الأربعة على لوحة التجارب.',
          roleAr: 'موصولة بالمنافذ D2، D3، D4، D5 والخط السالب GND.',
          icon: 'CircleDot',
        },
        {
          id: 'push-button-mode',
          nameAr: 'الزر الخامس (تبديل الصوت)',
          nameEn: '5th Mode Push Button',
          count: 1,
          descriptionAr: 'يبدّل بين وضع البيانو ووضع ألعاب الأركيد.',
          roleAr: 'موصول بالمنفذ D6 والخط السالب GND.',
          icon: 'Sparkles',
        },
        {
          id: 'buzzer',
          nameAr: 'طنان صوتي (Piezo Buzzer)',
          nameEn: 'Piezo Buzzer',
          count: 1,
          descriptionAr: 'السماعة الصغيرة التي تُخرج النغمات الموسيقية.',
          roleAr: 'الطرف الموجب (+) في D9 والطرف السالب (-) في GND.',
          icon: 'Volume2',
        },
        {
          id: 'breadboard',
          nameAr: 'لوحة التجارب (Breadboard)',
          nameEn: 'Solderless Breadboard',
          count: 1,
          descriptionAr: 'قاعدة نرتّب عليها الأزرار كصفّ بيانو جميل.',
          roleAr: 'تثبيت الأزرار والطنان وتجميع خط السالب المشترك.',
          icon: 'Layers',
        },
        {
          id: 'jumper-wires',
          nameAr: 'أسلاك توصيل ملونة',
          nameEn: 'Jumper Wires',
          count: 10,
          descriptionAr: 'لربط الأزرار والطنان بلوحة الآردوينو.',
          roleAr: 'لكل زر سلك مباشر لمنفذه وسلك أسود للخط السالب.',
          icon: 'Cable',
        },
      ],
      circuit: {
        descriptionAr:
          'كل زر من الأزرار الـ 5 مستقل لوحده: طرف إلى منفذه في الآردوينو وطرف بسلك قصير مباشر إلى الخط السالب (-) بدون ربط أي زر بزر آخر، مع طنان صوتي على D9.',
        diagramImage: '/images/lesson3-piano-circuit.png',
        wiringSteps: [
          {
            step: 1,
            instructionAr: 'وصّل `GND` في الخط السالب `(-)` على الـ Breadboard.',
            color: '#1E293B',
            from: 'GND',
            to: 'الخط السالب (-)',
          },
          {
            step: 2,
            instructionAr: 'زر دو: طرف في `D2` وطرف في `(-)`.',
            color: '#EF4444',
            from: 'D2',
            to: 'زر دو',
          },
          {
            step: 3,
            instructionAr: 'أزرار ري (`D3`)، مي (`D4`)، فا (`D5`): كل زر إلى منفذه وإلى `(-)`.',
            color: '#10B981',
            from: 'D3, D4, D5',
            to: 'ري، مي، فا',
          },
          {
            step: 4,
            instructionAr: 'الزر الخامس (التبديل): طرف في `D6` وطرف في `(-)`.',
            color: '#8B5CF6',
            from: 'D6',
            to: 'الزر الخامس',
          },
          {
            step: 5,
            instructionAr: 'الطنان (Buzzer): الموجب `(+)` في `D9` والسالب `(-)` في `(-)`.',
            color: '#F59E0B',
            from: 'D9',
            to: 'Buzzer (+)',
          },
        ],
      },
      code: {
        brokenCode: '',
        brokenCodeExplanationAr: '',
        bugsList: [],
        repairedCode: `// 🎹 المرحلة 1: بيانو الآردوينو بـ 5 أزرار — الحصة 4
int mode = 0; // 0 = بيانو 🎹 | 1 = أركيد 👾

// دالة عزف النغمة حسب الوضع
void play(int freq) {
  if (mode == 0) tone(9, freq);     // 🎹 بيانو
  else           tone(9, freq * 2); // 👾 أركيد
}

void setup() {
  for (int p = 2; p <= 6; p++) pinMode(p, INPUT_PULLUP); // الأزرار الـ 5 (D2..D6)
  pinMode(9, OUTPUT);                                    // الطنان الصوتي (D9)
}

void loop() {
  // الزر الخامس (D6): التبديل بين البيانو والأركيد
  if (digitalRead(6) == LOW) {
    if (mode == 0) mode = 1;
    else           mode = 0;
    delay(300);
  }

  // أزرار النغمات الأربع (D2..D5)
  if (digitalRead(2) == LOW)      play(262); // دو 🎵
  else if (digitalRead(3) == LOW) play(294); // ري 🎵
  else if (digitalRead(4) == LOW) play(330); // مي 🎵
  else if (digitalRead(5) == LOW) play(349); // فا 🎵
  else                            noTone(9); // إيقاف الصوت عند رفع اليد
}`,
        repairedCodeExplanationAr:
          '`D2–D5` تعزف النغمات عبر `play(freq)`.\n`D6` يبدّل بين البيانو والأركيد.\n`noTone(9)` توقف الصوت عند رفع اليد.',
      },
      quiz: [
        {
          id: 'w3-s1-q1',
          difficulty: 'easy',
          questionAr: 'ما وظيفة الأمر `tone(9, 262);` في مشروع البيانو؟',
          category: 'multiple-choice',
          options: [
            {
              id: 'opt-a',
              textAr: 'تشغيل نغمة موسيقية على الطنان الصوتي بتردد 262 هرتز (نغمة دو).',
              isCorrect: true,
              explanationAr: 'أحسنت! الدالة `tone()` تُخرج صوتاً من الطنان بالتردد الذي نحدده لها.',
            },
            {
              id: 'opt-b',
              textAr: 'إطفاء لوحة الآردوينو بالكامل.',
              isCorrect: false,
              explanationAr: 'لا، `tone()` تُشغّل الصوت على الطنان ولا تطفئ اللوحة.',
            },
            {
              id: 'opt-c',
              textAr: 'إضاءة مصباح LED باللون الأزرق.',
              isCorrect: false,
              explanationAr: 'إضاءة المصابيح تكون عبر `digitalWrite()`، أما `tone()` فللصوت والنغمات!',
            },
          ],
        },
        {
          id: 'w3-s1-q2',
          difficulty: 'easy',
          questionAr: 'ماذا يحدث لو نسينا كتابة `noTone(9);` في نهاية الكود؟',
          category: 'predict-output',
          codeSnippet: `if (digitalRead(2) == LOW) {\n  play(262);\n}\n// نسينا else noTone(9); !`,
          options: [
            {
              id: 'opt-a',
              textAr: 'سيستمر الطنان في إصدار الصوت ولن يصمت حتى بعد أن نرفع إصبعنا عن الزر!',
              isCorrect: true,
              explanationAr: 'رائع! بدون `noTone(9)` يبقى الصوت مستمراً بعد الضغط.',
            },
            {
              id: 'opt-b',
              textAr: 'لن يعمل الزر أبداً من البداية.',
              isCorrect: false,
              explanationAr: 'الزر سيعمل ويعزف النغمة، لكن المشكلة أن الصوت لن يتوقف عند رفع يدك!',
            },
            {
              id: 'opt-c',
              textAr: 'ستتحول النغمة تلقائياً إلى أغنية كاملة.',
              isCorrect: false,
              explanationAr: 'لا، بل ستبقى نفس النغمة مستمرة بلا توقف.',
            },
          ],
        },
        {
          id: 'w3-s1-q3',
          difficulty: 'easy',
          questionAr: 'أي نغمة يكون صوتها أحدّ (أعلى): `262 Hz` أم `349 Hz`؟',
          category: 'multiple-choice',
          options: [
            {
              id: 'opt-a',
              textAr: 'النغمة ذات التردد `349 Hz` (فا) صوتها أحدّ لأن الرقم أكبر.',
              isCorrect: true,
              explanationAr: 'ممتاز! كلما زاد التردد بالهرتز زادت سرعة الاهتزاز وأصبح الصوت أحدّ.',
            },
            {
              id: 'opt-b',
              textAr: 'النغمة `262 Hz` صوتها أحدّ لأن الرقم أصغر.',
              isCorrect: false,
              explanationAr: 'العكس تماماً: الرقم الأصغر يعطي صوتاً أغلظ، والرقم الأكبر يعطي صوتاً أحدّ.',
            },
            {
              id: 'opt-c',
              textAr: 'الاثنان يصدران نفس الصوت بالضبط.',
              isCorrect: false,
              explanationAr: 'كل رقم تردد مختلف يعطينا نغمة موسيقية مختلفة!',
            },
          ],
        },
        {
          id: 'w3-s1-q4',
          difficulty: 'medium',
          questionAr: 'لأننا هيأنا الأزرار بـ `INPUT_PULLUP`، ما القيمة التي يقرأها الآردوينو عند الضغط على الزر؟',
          category: 'multiple-choice',
          options: [
            {
              id: 'opt-a',
              textAr: 'يقرأ `LOW` عند الضغط، و`HIGH` عندما لا نضغط.',
              isCorrect: true,
              explanationAr: 'بطل! مع `INPUT_PULLUP` يصبح الزر `LOW` عند الضغط عليه.',
            },
            {
              id: 'opt-b',
              textAr: 'يقرأ `HIGH` عند الضغط دائماً.',
              isCorrect: false,
              explanationAr: 'مع `INPUT_PULLUP` يكون `HIGH` في الراحة و`LOW` عند الضغط!',
            },
            {
              id: 'opt-c',
              textAr: 'لا يستطيع قراءة الأزرار.',
              isCorrect: false,
              explanationAr: 'بل `INPUT_PULLUP` تجعل قراءة الأزرار مستقرة ودقيقة بدون مقاومات إضافية.',
            },
          ],
        },
        {
          id: 'w3-s1-q5',
          difficulty: 'medium',
          questionAr: 'في توصيل البيانو على لوحة التجارب، أين نوصل الطرف الثاني لكل زر من الأزرار الـ 5؟',
          category: 'multiple-choice',
          options: [
            {
              id: 'opt-a',
              textAr: 'بسلك أسود قصير ومستقل مباشرة إلى الخط السالب `GND (-)`.',
              isCorrect: true,
              explanationAr: 'صحيح تماماً! كل زر مستقل: طرف لمنفذه (`D2`–`D6`) والطرف الثاني إلى `GND`.',
            },
            {
              id: 'opt-b',
              textAr: 'نتركه في الهواء بدون توصيل.',
              isCorrect: false,
              explanationAr: 'إذا بقي الطرف الثاني مفصولاً فلن يشعر الآردوينو بالضغط أبداً.',
            },
            {
              id: 'opt-c',
              textAr: 'نوصله بالمنفذ `D9` مع الطنان.',
              isCorrect: false,
              explanationAr: 'المنفذ `D9` مخصص لإخراج الصوت إلى الطنان فقط.',
            },
          ],
        },
        {
          id: 'w3-s1-q6',
          difficulty: 'hard',
          questionAr: 'في دالة `play(freq)`، ماذا يفعل الأمر `tone(9, freq * 2);` في وضع الأركيد 👾؟',
          category: 'predict-output',
          codeSnippet: `if (mode == 0) tone(9, freq);     // بيانو\nelse           tone(9, freq * 2); // أركيد`,
          options: [
            {
              id: 'opt-a',
              textAr: 'يضاعف التردد إلى الضعف فيجعل صوت النغمات أحدّ وأعلى مثل ألعاب الفيديو!',
              isCorrect: true,
              explanationAr: 'عبقري! ضرب التردد في 2 يرفع النغمة طبقة موسيقية كاملة فيصبح الصوت مرحاً وحاداً!',
            },
            {
              id: 'opt-b',
              textAr: 'يُطفئ الطنان الصوتي نهائياً.',
              isCorrect: false,
              explanationAr: 'إيقاف الصوت يكون بـ `noTone()`، أما `freq * 2` فيرفع حدة النغمة!',
            },
            {
              id: 'opt-c',
              textAr: 'يجعل الزر يتوقف عن العمل.',
              isCorrect: false,
              explanationAr: 'لا، جميع الأزرار الأربعة تعمل لكن بنغمة أحدّ وأعلى!',
            },
          ],
        },
      ],
    },
    {
      id: 'stage-2',
      labelAr: 'المرحلة 2: بيانو الـ DJ الذكي 🎛️',
      shortLabelAr: 'المرحلة 2: DJ 🎛️',
      fileName: 'dj_piano_stage2.ino',
      titleAr: 'التحكّم بطبقة الصوت عبر المقاومة المتغيرة (analogRead و map)',
      missionNameAr: 'بيانو الـ DJ الذكي — مقبض التحكّم بالنغمات 🎛️',
      missionNameEn: 'Smart DJ Piano — Analog Pitch Knob (A0)',
      arduinoRoleAr:
        'يقرأ دوران المقبض على `A0` (`0` إلى `1023`).\nيحوّله بـ `map()` لتغيير حدة الصوت.',
      objectivesAr: [
        'توصيل المقاومة المتغيرة (`Potentiometer`) بالمنفذ `A0`.',
        'قراءة القيم المتدرجة عبر `analogRead(A0)`.',
        'تحويل المدى بدالة `map()` لتغيير طبقة الصوت.',
      ],
      conceptsAr: [
        'المقاومة المتغيرة (`Potentiometer`)',
        'القراءة التماثلية `analogRead(A0)` (0 إلى 1023)',
        'دالة التحويل `map()`',
        'تغيير طبقة الصوت (`Pitch Shift`)',
      ],
      story: {
        titleAr: 'المرحلة 2: بيانو الـ DJ الذكي',
        characterSpeaker: 'robo',
        contentAr: [
          'نضيف قطعة واحدة فوق دارة المرحلة 1 (المقاومة المتغيرة).\nتغيّر طبقة الصوت بسلاسة مثل جهاز الـ DJ.',
        ],
        glitchActionAr:
          'الأزرار تعطي قيمتين فقط (`HIGH` / `LOW`).\nكيف نقرأ حركة متدرّجة من `0` إلى `1023`؟',
        callToActionAr: 'نقرأ `A0` بـ `analogRead()` ونحوّله بـ `map()`.',
      },
      theory: {
        titleAr: 'دالتا `analogRead()` و `map()`',
        summaryAr:
          '`A0` يقرأ الدوران من `0` إلى `1023`.\n`map()` تحوّله إلى تغيير في النغمة.',
        sections: [
          {
            headingAr: '1. القراءة التماثلية `analogRead(A0)`',
            contentAr: 'المقاومة المتغيرة على `A0` تعطي أرقاماً متدرّجة حسب الدوران:',
            bulletPointsAr: [
              'أقصى اليسار ← `0`.',
              'أقصى اليمين ← `1023`.',
            ],
            noteAr: 'منافذ `A0–A5` تقرأ القيم التماثلية المتدرّجة.',
          },
          {
            headingAr: '2. دالة التحويل `map()`',
            contentAr: 'تحوّل المدى `(0 → 1023)` إلى إزاحة صوتية `(-100 → +200 Hz)`:',
            bulletPointsAr: [
              'تحويل الرقم: `int shift = map(knob, 0, 1023, -100, 200);`',
              'إضافته للنغمة: `tone(9, freq + shift);`',
            ],
            noteAr: 'يميناً يصبح الصوت أحدّ، ويساراً يصبح أعمق.',
          },
        ],
      },
      components: [
        {
          id: 'stage1-piano',
          nameAr: 'دارة المرحلة 1 كما هي',
          nameEn: 'Stage 1 Circuit (5 Buttons + Buzzer)',
          count: 1,
          descriptionAr: 'لا نغيّر فيها شيئاً! نفس الـ 5 أزرار والطنان الصوتي.',
          roleAr: 'الأزرار D2–D6 والطنان D9 تبقى موصولة تماماً.',
          icon: 'Cpu',
        },
        {
          id: 'potentiometer',
          nameAr: 'مقاومة متغيرة (مقبض الـ DJ 10kΩ)',
          nameEn: '10kΩ Potentiometer',
          count: 1,
          descriptionAr: 'مقبض دوّار بـ 3 أرجل للتحكّم السلس بحِدّة الصوت.',
          roleAr: 'الطرف الأوسط في A0، والجانبيان في 5V و GND.',
          icon: 'Sliders',
        },
        {
          id: 'dj-wires',
          nameAr: '3 أسلاك توصيل إضافية',
          nameEn: '3x Jumper Wires',
          count: 3,
          descriptionAr: 'أحمر لـ 5V، أسود لـ GND، وسماوي للإشارة A0.',
          roleAr: 'ربط المقاومة المتغيرة بلوحة الآردوينو.',
          icon: 'Cable',
        },
      ],
      circuit: {
        descriptionAr:
          'نحتفظ بدارة المرحلة 1 كما هي تماماً، ونضيف فقط المقاومة المتغيرة (3 أسلاك): الطرف الأوسط إلى A0، والطرفان الجانبيان إلى 5V و GND.',
        diagramImage: '/images/lesson4-stage2-dj-piano-circuit.svg',
        wiringSteps: [
          {
            step: 1,
            instructionAr: 'أبقِ دارة المرحلة 1 (`D2–D6` و`D9`) كما هي.',
            color: '#0EA5E9',
            from: 'D2–D6 & D9',
            to: 'دارة المرحلة 1',
          },
          {
            step: 2,
            instructionAr: 'ضع المقاومة المتغيرة على الـ Breadboard.',
            color: '#F59E0B',
            from: 'Potentiometer',
            to: 'Breadboard',
          },
          {
            step: 3,
            instructionAr: 'وصّل الطرف الأيمن في `5V`.',
            color: '#EF4444',
            from: '5V',
            to: 'الطرف الأيمن (+)',
          },
          {
            step: 4,
            instructionAr: 'وصّل الطرف الأيسر في `GND (-)`.',
            color: '#1E293B',
            from: 'GND (-)',
            to: 'الطرف الأيسر (-)',
          },
          {
            step: 5,
            instructionAr: 'وصّل الطرف الأوسط في `A0`.',
            color: '#06B6D4',
            from: 'A0',
            to: 'الطرف الأوسط (Signal)',
          },
        ],
      },
      code: {
        brokenCode: '',
        brokenCodeExplanationAr: '',
        bugsList: [],
        repairedCode: `// 🎛️ المرحلة 2: بيانو الـ DJ الذكي — الحصة 4
int mode = 0; // 0 = بيانو 🎹 | 1 = أركيد 👾

// دالة عزف الـ DJ: تقرأ المقبض وتغيّر طبقة الصوت!
void playDJ(int freq) {
  int knob = analogRead(A0);                 // قراءة المقبض (0 إلى 1023)
  int shift = map(knob, 0, 1023, -100, 200); // تحويله لتغيير في التردد

  if (mode == 0) tone(9, freq + shift);       // 🎹 بيانو + مقبض الـ DJ
  else           tone(9, (freq * 2) + shift); // 👾 أركيد + مقبض الـ DJ
}

void setup() {
  for (int p = 2; p <= 6; p++) pinMode(p, INPUT_PULLUP); // الأزرار الـ 5
  pinMode(9, OUTPUT);                                    // الطنان الصوتي
}

void loop() {
  // الزر الخامس (D6): التبديل بين البيانو والأركيد
  if (digitalRead(6) == LOW) {
    if (mode == 0) mode = 1;
    else           mode = 0;
    delay(300);
  }

  // أزرار النغمات الأربع مع تأثير مقبض الـ DJ!
  if (digitalRead(2) == LOW)      playDJ(262); // دو 🎵
  else if (digitalRead(3) == LOW) playDJ(294); // ري 🎵
  else if (digitalRead(4) == LOW) playDJ(330); // مي 🎵
  else if (digitalRead(5) == LOW) playDJ(349); // فا 🎵
  else                            noTone(9);   // إيقاف الصوت
}`,
        repairedCodeExplanationAr:
          'تقرأ `playDJ()` المقبض عبر `analogRead(A0)`.\nتحوّله بـ `map()` وتضيفه إلى تردد النغمة.',
      },
      quiz: [
        {
          id: 'w3-s2-q1',
          difficulty: 'easy',
          questionAr: 'ما القطعة الجديدة التي أضفناها في المرحلة الثانية لتحويل البيانو إلى «بيانو الـ DJ»؟',
          category: 'multiple-choice',
          options: [
            {
              id: 'opt-a',
              textAr: 'مقاومة متغيرة (`Potentiometer` — مقبض دوّار) للتحكم السلس بحِدّة الصوت.',
              isCorrect: true,
              explanationAr: 'أحسنت! المقاومة المتغيرة تسمح لنا برفع وخفض طبقة الصوت بسلاسة مثل أجهزة الـ DJ.',
            },
            {
              id: 'opt-b',
              textAr: 'شاشة تلفاز كبيرة.',
              isCorrect: false,
              explanationAr: 'أضفنا قطعة واحدة صغيرة وبسيطة هي المقاومة المتغيرة (مقبض دوّار)!',
            },
            {
              id: 'opt-c',
              textAr: 'بطارية سيارة.',
              isCorrect: false,
              explanationAr: 'اللوحة تعمل بطاقتها العادية، والقطعة المضافة هي المقاومة المتغيرة فقط.',
            },
          ],
        },
        {
          id: 'w3-s2-q2',
          difficulty: 'easy',
          questionAr: 'بأي منفذ في لوحة Arduino UNO نوصل الطرف الأوسط للمقاومة المتغيرة؟',
          category: 'multiple-choice',
          options: [
            {
              id: 'opt-a',
              textAr: 'بالمنفذ التماثلي `A0` لقراءة القيم المتدرجة.',
              isCorrect: true,
              explanationAr: 'ممتاز! الطرف الأوسط يعطي الإشارة التماثلية المتغيرة فيُوصل بـ `A0`.',
            },
            {
              id: 'opt-b',
              textAr: 'بمنفذ `D9` مع الطنان الصوتي.',
              isCorrect: false,
              explanationAr: 'المنفذ `D9` لإخراج الصوت إلى الطنان، أما المقبض فيحتاج منفذاً تماثلياً مثل `A0`.',
            },
            {
              id: 'opt-c',
              textAr: 'نترك الطرف الأوسط غير موصول.',
              isCorrect: false,
              explanationAr: 'الطرف الأوسط هو أهم طرف لأنه ينقل درجة دوران المقبض إلى الآردوينو!',
            },
          ],
        },
        {
          id: 'w3-s2-q3',
          difficulty: 'easy',
          questionAr: 'ما مدى الأرقام التي تقرؤها دالة `analogRead(A0)` عند لفّ المقبض من البداية إلى النهاية؟',
          category: 'multiple-choice',
          options: [
            {
              id: 'opt-a',
              textAr: 'من `0` إلى `1023` بشكل تدريجي ناعم.',
              isCorrect: true,
              explanationAr: 'رائع! القراءة التماثلية في Arduino UNO تتدرّج بدقة من `0` إلى `1023`.',
            },
            {
              id: 'opt-b',
              textAr: 'رقمان فقط: `0` أو `1`.',
              isCorrect: false,
              explanationAr: 'الرقمان `0` و`1` (`LOW` و`HIGH`) للقراءة الرقمية `digitalRead`، أما التماثلية فمن `0` إلى `1023`!',
            },
            {
              id: 'opt-c',
              textAr: 'من `1` إلى `5` فقط.',
              isCorrect: false,
              explanationAr: 'بل تعطي 1024 قيمة متدرجة من `0` حتى `1023`!',
            },
          ],
        },
        {
          id: 'w3-s2-q4',
          difficulty: 'medium',
          questionAr: 'ما وظيفة دالة `map(knob, 0, 1023, -100, 200);` في كود بيانو الـ DJ؟',
          category: 'multiple-choice',
          codeSnippet: `int knob = analogRead(A0);\nint shift = map(knob, 0, 1023, -100, 200);`,
          options: [
            {
              id: 'opt-a',
              textAr: 'تحوّل رقم المقبض (من 0 إلى 1023) إلى مقدار تغيير مناسب للنغمة (من -100 إلى +200 Hz).',
              isCorrect: true,
              explanationAr: 'بطل! دالة `map()` تشبه المترجم الذي يحوّل مدى أرقام إلى مدى أرقام آخر يناسب مشروعنا.',
            },
            {
              id: 'opt-b',
              textAr: 'ترسم خريطة طريق على الشاشة.',
              isCorrect: false,
              explanationAr: 'في برمجة الآردوينو `map()` وظيفتها تحويل الأرقام من مدى إلى مدى آخر!',
            },
            {
              id: 'opt-c',
              textAr: 'تُطفئ جميع الأزرار الخمسة.',
              isCorrect: false,
              explanationAr: 'لا، هي تحسب مقدار تغيير النغمة `shift` فقط!',
            },
          ],
        },
        {
          id: 'w3-s2-q5',
          difficulty: 'medium',
          questionAr: 'إذا عزفنا نغمة **دو** (`262 Hz`) وكان مقبض الـ DJ في أقصى اليمين (`shift = +200`)، ما التردد الذي سيعزفه الطنان؟',
          category: 'predict-output',
          codeSnippet: `// freq = 262, shift = +200\ntone(9, freq + shift);`,
          options: [
            {
              id: 'opt-a',
              textAr: '`462 Hz` — فيصبح صوت النغمة أحدّ وأعلى بكثير!',
              isCorrect: true,
              explanationAr: 'ممتاز! `262 + 200 = 462 Hz`، وكلما زاد التردد ارتفعت حدة الصوت.',
            },
            {
              id: 'opt-b',
              textAr: '`62 Hz` — فيصبح الصوت أغلظ.',
              isCorrect: false,
              explanationAr: 'ذلك لو طرحنا 200، أما هنا جمعنا `+200` فأصبح `462 Hz`!',
            },
            {
              id: 'opt-c',
              textAr: 'يبقى `262 Hz` بدون أي تغيير.',
              isCorrect: false,
              explanationAr: 'يتغير لأننا أضفنا `shift` إلى `freq`!',
            },
          ],
        },
        {
          id: 'w3-s2-q6',
          difficulty: 'hard',
          questionAr: 'كيف نوصل الأطراف الثلاثة للمقاومة المتغيرة بشكل صحيح وآمن؟',
          category: 'multiple-choice',
          options: [
            {
              id: 'opt-a',
              textAr: 'الطرفان الجانبيان إلى `5V` و`GND`، والطرف الأوسط إلى `A0`.',
              isCorrect: true,
              explanationAr: 'عبقري! هكذا يمر الجهد عبر المقاومة ويخرج الطرف الأوسط قيمة متغيرة نظيفة إلى `A0`.',
            },
            {
              id: 'opt-b',
              textAr: 'الأطراف الثلاثة كلها إلى `5V` معاً.',
              isCorrect: false,
              explanationAr: 'إذا وصلت كلها بـ `5V` لن تتغير القراءة أبداً! نحتاج `5V` و`GND` على الجانبين و`A0` في الوسط.',
            },
            {
              id: 'opt-c',
              textAr: 'الطرف الأوسط إلى `GND` فقط دون توصيل الباقي.',
              isCorrect: false,
              explanationAr: 'لا بد من توصيل جميع الأطراف الثلاثة: `5V`، `GND`، والإشارة الوسطى `A0`.',
            },
          ],
        },
      ],
    },
  ],

  quiz: [
    {
      id: 'w3-q1',
      difficulty: 'easy',
      questionAr: 'ما وظيفة الأمر `tone(BUZZER, 262);` في مشروع البيانو؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'تشغيل نغمة موسيقية على الطنان الصوتي بتردد 262 هرتز (نغمة دو).',
          isCorrect: true,
          explanationAr: 'أحسنت! الدالة `tone()` تُخرج صوتاً من الطنان بالتردد الذي نحدده لها.',
        },
        {
          id: 'opt-b',
          textAr: 'إطفاء لوحة الآردوينو بالكامل.',
          isCorrect: false,
          explanationAr: 'لا، `tone()` تُشغّل الصوت على الطنان ولا تطفئ اللوحة.',
        },
        {
          id: 'opt-c',
          textAr: 'إضاءة مصباح LED باللون الأزرق.',
          isCorrect: false,
          explanationAr: 'إضاءة المصابيح تكون عبر `digitalWrite()`، أما `tone()` فللصوت والنغمات!',
        },
      ],
    },
    {
      id: 'w3-q2',
      difficulty: 'easy',
      questionAr: 'ماذا يحدث لو نسينا كتابة `noTone(BUZZER);` في نهاية الكود؟',
      category: 'predict-output',
      codeSnippet: `if (digitalRead(BTN_DO) == LOW) {\n  tone(BUZZER, 262);\n}\n// نسينا else { noTone(BUZZER); } !`,
      options: [
        {
          id: 'opt-a',
          textAr: 'سيستمر الطنان في إصدار الصوت ولن يصمت حتى بعد أن نرفع إصبعنا عن الزر!',
          isCorrect: true,
          explanationAr: 'رائع! بدون `noTone(BUZZER)` يبقى الصوت مستمراً بعد الضغط.',
        },
        {
          id: 'opt-b',
          textAr: 'لن يعمل الزر أبداً من البداية.',
          isCorrect: false,
          explanationAr: 'الزر سيعمل ويعزف النغمة، لكن المشكلة أن الصوت لن يتوقف عند رفع يدك!',
        },
        {
          id: 'opt-c',
          textAr: 'ستتحول النغمة تلقائياً إلى أغنية كاملة.',
          isCorrect: false,
          explanationAr: 'لا، بل ستبقى نفس النغمة مستمرة بلا توقف.',
        },
      ],
    },
    {
      id: 'w3-q3',
      difficulty: 'easy',
      questionAr: 'أي نغمة يكون صوتها أحدّ (أعلى): `262 Hz` أم `349 Hz`؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'النغمة ذات التردد `349 Hz` (فا) صوتها أحدّ لأن الرقم أكبر.',
          isCorrect: true,
          explanationAr: 'ممتاز! كلما زاد التردد بالهرتز زادت سرعة الاهتزاز وأصبح الصوت أحدّ.',
        },
        {
          id: 'opt-b',
          textAr: 'النغمة `262 Hz` صوتها أحدّ لأن الرقم أصغر.',
          isCorrect: false,
          explanationAr: 'العكس تماماً: الرقم الأصغر يعطي صوتاً أغلظ، والرقم الأكبر يعطي صوتاً أحدّ.',
        },
        {
          id: 'opt-c',
          textAr: 'الاثنان يصدران نفس الصوت بالضبط.',
          isCorrect: false,
          explanationAr: 'كل رقم تردد مختلف يعطينا نغمة موسيقية مختلفة!',
        },
      ],
    },
    {
      id: 'w3-q4',
      difficulty: 'medium',
      questionAr: 'لأننا هيأنا الأزرار الأربعة بـ `INPUT_PULLUP`، ما القيمة التي يقرأها الآردوينو عند الضغط على الزر؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'يقرأ `LOW` عند الضغط، و`HIGH` عندما لا نضغط.',
          isCorrect: true,
          explanationAr: 'بطل! مع `INPUT_PULLUP` يصبح الزر `LOW` عند الضغط عليه.',
        },
        {
          id: 'opt-b',
          textAr: 'يقرأ `HIGH` عند الضغط دائماً.',
          isCorrect: false,
          explanationAr: 'مع `INPUT_PULLUP` يكون `HIGH` في الراحة و`LOW` عند الضغط!',
        },
        {
          id: 'opt-c',
          textAr: 'لا يستطيع قراءة الأزرار.',
          isCorrect: false,
          explanationAr: 'بل `INPUT_PULLUP` تجعل قراءة الأزرار مستقرة ودقيقة بدون مقاومات إضافية.',
        },
      ],
    },
    {
      id: 'w3-q5',
      difficulty: 'medium',
      questionAr: 'في توصيل البيانو على لوحة التجارب، بأي خط نوصل الطرف الثاني لكل زر من الأزرار الأربعة؟',
      category: 'multiple-choice',
      options: [
        {
          id: 'opt-a',
          textAr: 'بالخط السالب المشترك `GND (-)` لكي يكتمل المسار الكهربائي.',
          isCorrect: true,
          explanationAr: 'صحيح تماماً! طرف للمنفذ (`D2`–`D5`) والطرف الثاني إلى `GND`.',
        },
        {
          id: 'opt-b',
          textAr: 'نتركه في الهواء بدون توصيل.',
          isCorrect: false,
          explanationAr: 'إذا بقي الطرف الثاني مفصولاً فلن يشعر الآردوينو بالضغط أبداً.',
        },
        {
          id: 'opt-c',
          textAr: 'نوصله جميعاً بالمنفذ `D9` مع الطنان.',
          isCorrect: false,
          explanationAr: 'المنفذ `D9` مخصص لإخراج الصوت إلى الطنان فقط.',
        },
      ],
    },
    {
      id: 'w3-q6',
      difficulty: 'hard',
      questionAr: 'في دالة `play(freq)`، ماذا يفعل الأمر `tone(9, freq * 2);` في وضع الأركيد 👾؟',
      category: 'predict-output',
      codeSnippet: `if (mode == 0) tone(9, freq);     // بيانو\nelse           tone(9, freq * 2); // أركيد`,
      options: [
        {
          id: 'opt-a',
          textAr: 'يضاعف التردد إلى الضعف فيجعل صوت النغمات أحدّ وأعلى مثل ألعاب الفيديو!',
          isCorrect: true,
          explanationAr: 'عبقري! ضرب التردد في 2 يرفع النغمة طبقة موسيقية كاملة فيصبح الصوت مرحاً وحاداً!',
        },
        {
          id: 'opt-b',
          textAr: 'يُطفئ الطنان الصوتي نهائياً.',
          isCorrect: false,
          explanationAr: 'إيقاف الصوت يكون بـ `noTone()`، أما `freq * 2` فيرفع حدة النغمة!',
        },
        {
          id: 'opt-c',
          textAr: 'يجعل الزر يتوقف عن العمل.',
          isCorrect: false,
          explanationAr: 'لا، جميع الأزرار الأربعة تعمل لكن بنغمة أحدّ وأعلى!',
        },
      ],
    },
  ],
};
