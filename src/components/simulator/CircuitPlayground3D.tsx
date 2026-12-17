import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  RotateCcw,
  Zap,
  Play,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Move3d,
  Trophy,
  Flag,
  Code2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../../services/sound/webAudio';
import { CharacterAvatar } from '../characters/CharacterAvatars';
import { SpeakButton } from '../common/SpeakButton';

export type CircuitProjectId = 'reaction' | 'memory' | 'piano' | 'ultrasonic' | 'servo' | 'motor';

interface CircuitPlayground3DProps {
  lessonWeek?: number;
  stageId?: string;
}

function getProjectFromWeek(week?: number): CircuitProjectId {
  if (week === 2) return 'memory';
  if (week === 3) return 'piano';
  if (week === 12) return 'ultrasonic';
  if (week === 13) return 'servo';
  if (week === 14) return 'motor';
  return 'reaction';
}

interface AssemblyStep {
  step: number;
  titleAr: string;
  componentAr: string;
  wireColor: string;
  fromPin: string;
  toLocation: string;
  codeLine: string;
  instructionAr: string;
  sparkyTipAr: string;
}

const REACTION_ASSEMBLY_STEPS: AssemblyStep[] = [
  {
    step: 0,
    titleAr: 'تجهيز اللوحة ولوحة التجارب',
    componentAr: 'لوحة Arduino UNO R3 + Breadboard',
    wireColor: 'بدون أسلاك',
    fromPin: '-',
    toLocation: 'قاعدة التجارب',
    codeLine: '// تجهيز اللوحة ومعدل النقل السريع:\nvoid setup() { Serial.begin(9600); }',
    instructionAr: 'ضع لوحة الآردوينو إلى اليسار ولوحة التجارب (Breadboard) إلى اليمين لتسهيل التوصيل المنظم.',
    sparkyTipAr: 'احرص دائماً على فصل كابل USB قبل البدء في تركيب أو تعديل الأسلاك لمنع أي تلامس كهربائي خاطئ!'
  },
  {
    step: 1,
    titleAr: 'توصيل السلك الأسود السالب (GND)',
    componentAr: 'سلك أسود (GND)',
    wireColor: 'أسود (Black)',
    fromPin: 'Arduino GND',
    toLocation: 'الخط الأزرق السالب (-) في لوحة التجارب',
    codeLine: '// الخط السالب المشترك لكل القطع:\n// Arduino GND  --->  Breadboard (-)',
    instructionAr: 'وصّل سلكاً أسود من منفذ GND في الآردوينو إلى الخط الأزرق (-) في لوحة التجارب.',
    sparkyTipAr: 'هذا الخط السالب (-) يربط كل القطع معاً حتى تعمل الدارة بشكل سليم!'
  },
  {
    step: 2,
    titleAr: 'تركيب زر اللاعب 1 الأصفر (D2)',
    componentAr: 'زر أصفر (Player 1)',
    wireColor: 'أصفر للإشارة + أسود للسالب',
    fromPin: 'Arduino Pin D2',
    toLocation: 'طرف زر اللاعب 1، والطرف الثاني للخط السالب (-)',
    codeLine: 'const int BTN_YELLOW = 2; // زر اللاعب 1\npinMode(BTN_YELLOW, INPUT_PULLUP);',
    instructionAr: 'ثبّت الزر الأصفر على لوحة التجارب، ثم وصّل سلكاً من D2 إلى طرف الزر، وسلكاً أسود من الطرف الآخر إلى الخط السالب.',
    sparkyTipAr: 'هذا زر اللاعب الأول (الأصفر)! عند ضغطه يرسل إشارة للآردوينو فوراً.'
  },
  {
    step: 3,
    titleAr: 'تركيب لمبة اللاعب 1 الصفراء ومقاومة 220Ω (D4)',
    componentAr: 'مصباح LED أصفر + مقاومة 220 أوم',
    wireColor: 'أصفر (+) للمنفذ + مقاومة للسالب',
    fromPin: 'Arduino Pin D4',
    toLocation: 'بجانب الزر الأصفر: (+) إلى D4 و (-) عبر المقاومة للخط السالب',
    codeLine: 'const int LED_YELLOW = 4;\npinMode(LED_YELLOW, OUTPUT);',
    instructionAr: 'ثبّت اللمبة الصفراء مباشرة بجانب الزر الأصفر. وصّل سلكاً من D4 إلى طرفها الطويل (+)، ومقاومة 220Ω من الطرف القصير (-) إلى السالب.',
    sparkyTipAr: 'اللمبة الصفراء موجودة بجانب الزر الأصفر حتى تشتعل فوراً عندما يفوز اللاعب الأول!'
  },
  {
    step: 4,
    titleAr: 'تركيب زر اللاعب 2 الأحمر (D3)',
    componentAr: 'زر أحمر (Player 2)',
    wireColor: 'أحمر للإشارة + أسود للسالب',
    fromPin: 'Arduino Pin D3',
    toLocation: 'طرف زر اللاعب 2، والطرف الثاني للخط السالب (-)',
    codeLine: 'const int BTN_RED = 3; // زر اللاعب 2\npinMode(BTN_RED, INPUT_PULLUP);',
    instructionAr: 'ثبّت الزر الأحمر على مسافة مناسبة، ووصّل سلكاً من D3 إلى طرف الزر، وسلكاً أسود إلى الخط السالب.',
    sparkyTipAr: 'هذا زر اللاعب الثاني (الأحمر)! عند ضغطه يسجل الآردوينو لحظة الاستجابة بدقة.'
  },
  {
    step: 5,
    titleAr: 'تركيب لمبة اللاعب 2 الحمراء ومقاومة 220Ω (D5)',
    componentAr: 'مصباح LED أحمر + مقاومة 220 أوم',
    wireColor: 'أحمر (+) للمنفذ + مقاومة للسالب',
    fromPin: 'Arduino Pin D5',
    toLocation: 'بجانب الزر الأحمر: (+) إلى D5 و (-) عبر المقاومة للخط السالب',
    codeLine: 'const int LED_RED = 5;\npinMode(LED_RED, OUTPUT);',
    instructionAr: 'ثبّت اللمبة الحمراء مباشرة بجانب الزر الأحمر. وصّل سلكاً من D5 إلى طرفها الطويل (+)، ومقاومة 220Ω من الطرف القصير (-) إلى السالب.',
    sparkyTipAr: 'اللمبة الحمراء موجودة بجانب الزر الأحمر حتى تشتعل فوراً إذا فاز اللاعب الثاني!'
  },
  {
    step: 6,
    titleAr: 'تركيب الجرس الصوتي (Buzzer - D9) واكتمال المنظومة!',
    componentAr: 'جرس صوتي (Buzzer) + الدارة كاملة',
    wireColor: 'أزرق لـ D9 + أسود للسالب',
    fromPin: 'Arduino Pin D9',
    toLocation: 'الطرف الموجب (+) للجرس، والطرف الثاني للسالب (-)',
    codeLine: 'const int BUZZER_PIN = 9;\npinMode(BUZZER_PIN, OUTPUT);\n// إطلاق صافرة البداية: tone(9, 1200, 200);',
    instructionAr: 'ثبّت الجرس على اللوحة، ووصّل سلكاً من D9 للطرف الموجب وسلكاً للسالب. اكتملت الدارة: زر ولمبة صفراء للأول، وزر ولمبة حمراء للثاني، وجرس لإشارة الانطلاق والفوز!',
    sparkyTipAr: 'الآن اكتملت دارة التحدي الثنائي! اضغط "ابدأ السباق" بالأسفل، انتظر صافرة الجرس، ثم تسابقا بالضغط: من يضغط أولاً تشتعل لمبته فوراً!'
  }
];

const MEMORY_ASSEMBLY_STEPS: AssemblyStep[] = [
  {
    step: 0,
    titleAr: 'تجهيز Arduino Uno ولوحة التجارب',
    componentAr: 'لوحة Arduino UNO R3 + Breadboard',
    wireColor: 'بدون أسلاك',
    fromPin: '-',
    toLocation: 'قاعدة التجارب',
    codeLine: 'int sequence[20]; // مصفوفة حفظ تسلسل الألوان الثلاثة\nvoid setup() {\n  for(int i=0; i<3; i++) pinMode(LED_PINS[i], OUTPUT);\n}',
    instructionAr: 'ضع لوحة Arduino Uno على اليسار ولوحة التجارب على اليمين لتثبيت الألوان الثلاثة والأزرار الثلاثة.',
    sparkyTipAr: 'لعبة تحدّي الذاكرة تستخدم مصفوفة لحفظ تسلسل الأضواء: أحمر 🔴، أخضر 🟢، وأزرق 🔵!'
  },
  {
    step: 1,
    titleAr: 'توصيل خط السالب المشترك (GND)',
    componentAr: 'سلك أسود (GND)',
    wireColor: 'أسود (Black)',
    fromPin: 'Arduino GND',
    toLocation: 'الخط الأزرق السالب (-) في Breadboard',
    codeLine: '// الخط السالب المشترك للأزرار الـ 3 واللمبات الـ 3 والطنان:\n// Arduino GND ---> Breadboard (-)',
    instructionAr: 'وصّل سلكاً أسود من منفذ GND إلى الخط السالب (-) لكي تكتمل الدارة لكل المصابيح والأزرار.',
    sparkyTipAr: 'تنظيم السالب المشترك يجعل الأسلاك مرتبة ويسهل اكتشاف أي خطأ.'
  },
  {
    step: 2,
    titleAr: 'تركيب الأحمر: زر (D2) + لمبة حمراء ومقاومة 220Ω (D6)',
    componentAr: 'زر أحمر + LED أحمر + مقاومة 220Ω',
    wireColor: 'أحمر (D2 للزر، D6 للمصباح)',
    fromPin: 'D2 & D6',
    toLocation: 'اللون الأحمر 🔴',
    codeLine: 'pinMode(2, INPUT_PULLUP); // زر أحمر\npinMode(6, OUTPUT);       // مصباح أحمر',
    instructionAr: 'ضع الزر الأحمر ووصّله بـ D2 والسالب، ثم ركّب اللمبة الحمراء بجانبه إلى D6 ومقاومة 220Ω للسالب.',
    sparkyTipAr: 'هذا هو اللون رقم [0] في مصفوفة sequence[]!'
  },
  {
    step: 3,
    titleAr: 'تركيب الأخضر: زر (D3) + لمبة خضراء ومقاومة 220Ω (D7)',
    componentAr: 'زر أخضر + LED أخضر + مقاومة 220Ω',
    wireColor: 'أخضر (D3 للزر، D7 للمصباح)',
    fromPin: 'D3 & D7',
    toLocation: 'اللون الأخضر 🟢',
    codeLine: 'pinMode(3, INPUT_PULLUP); // زر أخضر\npinMode(7, OUTPUT);       // مصباح أخضر',
    instructionAr: 'ضع الزر الأخضر ووصّله بـ D3 والسالب، ثم ركّب اللمبة الخضراء بجانبه إلى D7 ومقاومة 220Ω للسالب.',
    sparkyTipAr: 'هذا هو اللون رقم [1] في مصفوفة sequence[]!'
  },
  {
    step: 4,
    titleAr: 'تركيب الأزرق: زر (D4) + لمبة زرقاء ومقاومة 220Ω (D8)',
    componentAr: 'زر أزرق + LED أزرق + مقاومة 220Ω',
    wireColor: 'أزرق (D4 للزر، D8 للمصباح)',
    fromPin: 'D4 & D8',
    toLocation: 'اللون الأزرق 🔵',
    codeLine: 'pinMode(4, INPUT_PULLUP); // زر أزرق\npinMode(8, OUTPUT);       // مصباح أزرق',
    instructionAr: 'ضع الزر الأزرق ووصّله بـ D4 والسالب، ثم ركّب اللمبة الزرقاء بجانبه إلى D8 ومقاومة 220Ω للسالب.',
    sparkyTipAr: 'هذا هو اللون رقم [2] في مصفوفة sequence[]!'
  },
  {
    step: 5,
    titleAr: 'تركيب الطنان الصوتي (Buzzer - D9)',
    componentAr: 'طنان صوتي (Buzzer)',
    wireColor: 'برتقالي لـ D9 + أسود للسالب',
    fromPin: 'Arduino D9',
    toLocation: 'الطرف الموجب (+) للطنان',
    codeLine: 'pinMode(9, OUTPUT);\ntone(9, COLOR_TONES[c], 250); // نغمة لكل لون!',
    instructionAr: 'ثبّت الطنان الصوتي ووصّله بالمنفذ D9 ليصدر نغمة لكل لون وصوت خسارة عند الخطأ.',
    sparkyTipAr: 'كل لون له نغمة مميزة تساعدك على تذكّر التسلسل بدقة!'
  },
  {
    step: 6,
    titleAr: 'اكتمال لعبة تحدّي الذاكرة (3 أزرار و3 لمبات)!',
    componentAr: 'الدارة كاملة: 3 أزرار + 3 لمبات + طنان',
    wireColor: 'مكتمل بالكامل',
    fromPin: 'D2-D4, D6-D8 & D9',
    toLocation: 'Memory Challenge 3-Colors 3D',
    codeLine: 'sequence[level] = random(0, 3);\nlevel++;\nfor (int i = 0; i < level; i++) flashColor(sequence[i], 380);',
    instructionAr: 'اكتملت الدارة بـ 3 ألوان وبدون إضاءة مسبقة! اضغط "ابدأ التحدي" بالأسفل واختبر ذاكرتك.',
    sparkyTipAr: 'من يتذكر أطول تسلسل دون ارتكاب أي خطأ هو البطل! 🏆'
  }
];

const PIANO_ASSEMBLY_STEPS: AssemblyStep[] = [
  {
    step: 0,
    titleAr: 'تجهيز Arduino Uno ولوحة التجارب',
    componentAr: 'لوحة Arduino UNO + Breadboard',
    wireColor: 'تجهيز القاعدة',
    fromPin: '-',
    toLocation: 'طاولة المختبر',
    codeLine: 'void setup() {\n  // سنجهّز 4 أزرار وطناناً صوتياً للبيانو!\n}',
    instructionAr: 'ضع لوحة الآردوينو بجانب لوحة التجارب لنرتّب عليها 4 أزرار على شكل صفّ بيانو جميل.',
    sparkyTipAr: 'كل زر سيكون مفتاحاً لنغمة موسيقية: دو، ري، مي، فا! 🎹'
  },
  {
    step: 1,
    titleAr: 'توصيل خط السالب المشترك (GND)',
    componentAr: 'سلك أسود (GND)',
    wireColor: 'أسود (Black)',
    fromPin: 'Arduino GND',
    toLocation: 'الخط الأزرق السالب (-) في Breadboard',
    codeLine: '// الخط السالب المشترك للأزرار الأربعة والطنان\n// Arduino GND ---> Breadboard (-)',
    instructionAr: 'وصّل منفذ GND في الآردوينو إلى الخط الأزرق السالب (-) في لوحة التجارب بسلك أسود.',
    sparkyTipAr: 'هذا الخط يربط جميع الأزرار الأربعة والطنان بالسالب بسهولة!'
  },
  {
    step: 2,
    titleAr: 'تركيب زر نغمة دو 🔴 (D2)',
    componentAr: 'زر دو (262 Hz)',
    wireColor: 'أحمر (D2) + أسود (GND)',
    fromPin: 'Arduino D2',
    toLocation: 'زر دو (Do)',
    codeLine: 'pinMode(2, INPUT_PULLUP);\nif (digitalRead(2) == LOW) tone(9, 262);',
    instructionAr: 'ثبّت أول زر (الأحمر — دو) ووصّل طرفه بمنفذ D2 والطرف الثاني بالخط السالب (-).',
    sparkyTipAr: 'مع INPUT_PULLUP لا نحتاج مقاومات إضافية للأزرار!'
  },
  {
    step: 3,
    titleAr: 'تركيب زر نغمة ري 🟠 (D3)',
    componentAr: 'زر ري (294 Hz)',
    wireColor: 'برتقالي (D3) + أسود (GND)',
    fromPin: 'Arduino D3',
    toLocation: 'زر ري (Re)',
    codeLine: 'pinMode(3, INPUT_PULLUP);\nelse if (digitalRead(3) == LOW) tone(9, 294);',
    instructionAr: 'ثبّت ثاني زر (البرتقالي — ري) بجانب الأول ووصّله بمنفذ D3 والسالب (-).',
    sparkyTipAr: 'تردد 294 Hz أعلى قليلاً من دو (262 Hz)!'
  },
  {
    step: 4,
    titleAr: 'تركيب زرّي مي 🟢 (D4) وفا 🔵 (D5)',
    componentAr: 'زر مي (330 Hz) + زر فا (349 Hz)',
    wireColor: 'أخضر (D4) + أزرق (D5)',
    fromPin: 'Arduino D4 & D5',
    toLocation: 'زر مي (Mi) وزر فا (Fa)',
    codeLine: 'else if (digitalRead(4) == LOW) tone(9, 330);\nelse if (digitalRead(5) == LOW) tone(9, 349);',
    instructionAr: 'ثبّت الزر الأخضر (مي) بمنفذ D4 والزر الأزرق (فا) بمنفذ D5، ووصّل الطرف الآخر لكل منهما بالسالب.',
    sparkyTipAr: 'أصبح لدينا صفّ من 4 مفاتيح بيانو مرتّبة وجميلة!'
  },
  {
    step: 5,
    titleAr: 'تركيب الزر الخامس البنفسجي 🟣 (D6) والطنان الصوتي (D9)',
    componentAr: 'الزر الخامس (D6) + طنان Piezo Buzzer (D9)',
    wireColor: 'بنفسجي (D6) + أصفر (D9)',
    fromPin: 'D6 & D9',
    toLocation: 'زر تبديل الصوت + الطنان الصوتي',
    codeLine: 'pinMode(6, INPUT_PULLUP); // الزر الخامس\npinMode(9, OUTPUT);       // الطنان الصوتي',
    instructionAr: 'ثبّت الزر الخامس البنفسجي (D6) لتبديل الصوت بين بيانو وأركيد، ثم وصّل الطنان الصوتي (D9) والسالب.',
    sparkyTipAr: 'دارة نظيفة بـ 5 أزرار وطنان صوتي فقط — بدون أي مقاومات! 🎹'
  },
  {
    step: 6,
    titleAr: 'اكتمال بيانو الآردوينو بـ 5 أزرار 🎹',
    componentAr: '4 مفاتيح نغمات + الزر الخامس للتبديل + طنان',
    wireColor: 'مكتمل وجاهز للعزف',
    fromPin: 'D2–D6 & D9',
    toLocation: 'Arduino 5-Button Piano 3D',
    codeLine: 'play(262); // دو 🎵\n// الزر الخامس (D6) يبدّل بين بيانو وأركيد!',
    instructionAr: 'اكتمل البيانو! اضغط على الأزرار الأربعة للعزف وعلى الزر الخامس لتبديل الصوت بين بيانو وأركيد في 3D!',
    sparkyTipAr: 'جرّب أيضاً "اعزف لحن تجريبي" لسماع البيانو يعزف بنفسه! 🎵'
  }
];

export const CircuitPlayground3D: React.FC<CircuitPlayground3DProps> = ({ lessonWeek, stageId }) => {
  const isDjPianoStage = lessonWeek === 3 && stageId === 'stage-2';
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Active Project & Assembly Step
  const [activeProject, setActiveProject] = useState<CircuitProjectId>(() => getProjectFromWeek(lessonWeek));
  const [currentStep, setCurrentStep] = useState<number>(6); // Default: show full assembled circuit
  const [isRotatingAuto, setIsRotatingAuto] = useState<boolean>(false);

  useEffect(() => {
    setActiveProject(getProjectFromWeek(lessonWeek));
  }, [lessonWeek]);

  // Interactive Live 2-Player Duel States (Yellow vs Red Duel)
  const [gameState, setGameState] = useState<'idle' | 'waiting' | 'ready' | 'result' | 'false_start'>('idle');
  const [reactionTimeMs, setReactionTimeMs] = useState<number | null>(null);
  const [winnerPlayer, setWinnerPlayer] = useState<1 | 2 | null>(null);
  const [loserPlayer, setLoserPlayer] = useState<1 | 2 | null>(null);
  const [p1Score, setP1Score] = useState<number>(0);
  const [p2Score, setP2Score] = useState<number>(0);
  const [gameMessage, setGameMessage] = useState<string>('اضغط "ابدأ السباق" — من يضغط أولاً بعد الصافرة تشتعل لمبته فوراً ويفوز!');
  const [yellowLedLit, setYellowLedLit] = useState<boolean>(false);
  const [redLedLit, setRedLedLit] = useState<boolean>(false);

  // Week 2: Memory Challenge (Simon Says 1P / 2P Turn-Based) States
  const [memPhase, setMemPhase] = useState<'idle' | 'showing' | 'input' | 'lost' | 'match_over'>('idle');
  const [memSequence, setMemSequence] = useState<number[]>([]);
  const [memStepIdx, setMemStepIdx] = useState<number>(0);
  const [memActivePlayer, setMemActivePlayer] = useState<1 | 2>(1);
  const [memP1Best, setMemP1Best] = useState<number>(0);
  const [memP2Best, setMemP2Best] = useState<number>(0);
  const [memMessage, setMemMessage] = useState<string>('اضغط "ابدأ تحدّي الذاكرة" وراقب ترتيب الأضواء ثم أعد الضغط بنفس الترتيب!');

  // Week 3: Piano Interactive State (5 Buttons + Optional Stage 2 DJ Potentiometer A0)
  const [pianoActiveIdx, setPianoActiveIdx] = useState<number | null>(null);
  const [pianoSoundMode, setPianoSoundMode] = useState<'piano' | 'arcade'>('piano');
  const [pianoDjKnob, setPianoDjKnob] = useState<number>(341);
  const [pianoStatusAr, setPianoStatusAr] = useState<string>('اضغط على أي مفتاح بالأسفل للعزف على البيانو ثلاثي الأبعاد! 🎹');

  // Other Projects Interactive States
  const [distanceCm, setDistanceCm] = useState<number>(45);
  const [servoAngleDeg, setServoAngleDeg] = useState<number>(90);
  const [motorSpeedPwm, setMotorSpeedPwm] = useState<number>(180);

  // Three.js Core Refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const circuitGroupRef = useRef<THREE.Group | null>(null);

  // Interactive 3D Mesh Refs
  const yellowLedBulbRef = useRef<THREE.Mesh | null>(null);
  const yellowPointLightRef = useRef<THREE.PointLight | null>(null);
  const redLedBulbRef = useRef<THREE.Mesh | null>(null);
  const redPointLightRef = useRef<THREE.PointLight | null>(null);
  const yellowBtnCapRef = useRef<THREE.Mesh | null>(null);
  const redBtnCapRef = useRef<THREE.Mesh | null>(null);
  const memLedBulbsRef = useRef<(THREE.Mesh | null)[]>([null, null, null]);
  const memPointLightsRef = useRef<(THREE.PointLight | null)[]>([null, null, null]);
  const memBtnCapsRef = useRef<(THREE.Mesh | null)[]>([null, null, null]);
  const pianoBtnCapsRef = useRef<(THREE.Mesh | null)[]>([null, null, null, null, null]);
  const pianoDjDialRef = useRef<THREE.Group | null>(null);
  const buzzerMeshRef = useRef<THREE.Mesh | null>(null);
  const servoArmRef = useRef<THREE.Group | null>(null);
  const fanPropellerRef = useRef<THREE.Mesh | null>(null);
  const obstacleMeshRef = useRef<THREE.Mesh | null>(null);

  // Timing & Live State Refs (for accurate keyboard & callback handling)
  const waitTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const memTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const signalStartTimeRef = useRef<number>(0);
  const gameStateRef = useRef<'idle' | 'waiting' | 'ready' | 'result' | 'false_start'>('idle');
  gameStateRef.current = gameState;
  const memPhaseRef = useRef<'idle' | 'showing' | 'input' | 'lost' | 'match_over'>('idle');
  memPhaseRef.current = memPhase;

  const clearMemTimers = useCallback(() => {
    memTimersRef.current.forEach((t) => clearTimeout(t));
    memTimersRef.current = [];
  }, []);

  // Clear timeouts on unmount
  useEffect(() => {
    return () => {
      if (waitTimeoutRef.current) clearTimeout(waitTimeoutRef.current);
      clearMemTimers();
    };
  }, [clearMemTimers]);

  // Update 3D Yellow LED Visuals
  const set3DYellowLed = useCallback((isOn: boolean) => {
    setYellowLedLit(isOn);
    if (yellowLedBulbRef.current && yellowPointLightRef.current) {
      const mat = yellowLedBulbRef.current.material as THREE.MeshStandardMaterial;
      if (isOn) {
        mat.color.setHex(0xfacc15);
        mat.emissive.setHex(0xffe033);
        mat.emissiveIntensity = 2.5;
        yellowPointLightRef.current.intensity = 3.0;
      } else {
        mat.color.setHex(0x554400);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        yellowPointLightRef.current.intensity = 0;
      }
    }
  }, []);

  // Update 3D Red LED Visuals
  const set3DRedLed = useCallback((isOn: boolean) => {
    setRedLedLit(isOn);
    if (redLedBulbRef.current && redPointLightRef.current) {
      const mat = redLedBulbRef.current.material as THREE.MeshStandardMaterial;
      if (isOn) {
        mat.color.setHex(0xef4444);
        mat.emissive.setHex(0xff2222);
        mat.emissiveIntensity = 2.5;
        redPointLightRef.current.intensity = 3.0;
      } else {
        mat.color.setHex(0x551111);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        redPointLightRef.current.intensity = 0;
      }
    }
  }, []);

  // Animate 3D Button Press
  const animateButtonDepress = useCallback((btnRef: React.MutableRefObject<THREE.Mesh | null>) => {
    if (btnRef.current) {
      btnRef.current.position.y = 0.42;
      setTimeout(() => {
        if (btnRef.current) btnRef.current.position.y = 0.58;
      }, 160);
    }
  }, []);

  // Start 2-Player Duel Round
  const handleStartDuel = useCallback(() => {
    if (gameStateRef.current === 'waiting' || gameStateRef.current === 'ready') return;

    soundFx.playClick();
    if (waitTimeoutRef.current) clearTimeout(waitTimeoutRef.current);
    set3DYellowLed(false);
    set3DRedLed(false);
    setReactionTimeMs(null);
    setWinnerPlayer(null);
    setLoserPlayer(null);

    gameStateRef.current = 'waiting';
    setGameState('waiting');
    setGameMessage('استعدا! ترقبوا صافرة الانطلاق من الجرس... من يضغط قبل الصافرة يخسر!');
    soundFx.playTone(440, 80, 'square');

    const randomDelay = Math.floor(Math.random() * 2200) + 1600;
    waitTimeoutRef.current = setTimeout(() => {
      signalStartTimeRef.current = performance.now();
      gameStateRef.current = 'ready';
      setGameState('ready');
      setGameMessage('⚡ انطلقت الصافرة! اضغط زرّك فوراً — الأسرع تشتعل لمبته ويفوز!');
      soundFx.playStartSignal();
    }, randomDelay);
  }, [set3DYellowLed, set3DRedLed]);

  // Handle Player 1 (Yellow D2) or Player 2 (Red D3) Press
  const handlePlayerPress = useCallback(
    (player: 1 | 2) => {
      const btnRef = player === 1 ? yellowBtnCapRef : redBtnCapRef;
      const otherPlayer: 1 | 2 = player === 1 ? 2 : 1;
      const playerName = player === 1 ? 'اللاعب 1 (الأصفر)' : 'اللاعب 2 (الأحمر)';
      const otherName = otherPlayer === 1 ? 'اللاعب 1 (الأصفر)' : 'اللاعب 2 (الأحمر)';

      soundFx.playClick();
      animateButtonDepress(btnRef);

      const currentStatus = gameStateRef.current;

      if (currentStatus === 'waiting') {
        // Pressed BEFORE signal -> This player loses immediately by False Start!
        if (waitTimeoutRef.current) clearTimeout(waitTimeoutRef.current);
        gameStateRef.current = 'false_start';
        setGameState('false_start');
        setLoserPlayer(player);
        setWinnerPlayer(otherPlayer);

        // Turn on winner's lamp
        if (otherPlayer === 1) {
          set3DYellowLed(true);
          set3DRedLed(false);
          setP1Score((s) => s + 1);
          setGameMessage(`❌ تسرّع ${playerName} قبل الصافرة! 🏆 فاز ${otherName} واشتعلت لمبته الصفراء!`);
        } else {
          set3DRedLed(true);
          set3DYellowLed(false);
          setP2Score((s) => s + 1);
          setGameMessage(`❌ تسرّع ${playerName} قبل الصافرة! 🏆 فاز ${otherName} واشتعلت لمبته الحمراء!`);
        }
        soundFx.playFalseStartBuzz();
        return;
      }

      if (currentStatus === 'ready') {
        // First valid press after start signal -> Wins! Their LED turns ON!
        const elapsed = Math.round(performance.now() - signalStartTimeRef.current);
        gameStateRef.current = 'result';
        setGameState('result');
        setReactionTimeMs(elapsed);
        setWinnerPlayer(player);
        setLoserPlayer(otherPlayer);

        if (player === 1) {
          set3DYellowLed(true);
          set3DRedLed(false);
          setP1Score((s) => s + 1);
          setGameMessage(`🏆 فاز ${playerName} بسرعة ${elapsed} ms واشتعلت لمبته الصفراء! 💡`);
        } else {
          set3DRedLed(true);
          set3DYellowLed(false);
          setP2Score((s) => s + 1);
          setGameMessage(`🏆 فاز ${playerName} بسرعة ${elapsed} ms واشتعلت لمبته الحمراء! 💡`);
        }

        soundFx.playVictoryFanfare();
        confetti({
          particleCount: 45,
          spread: 65,
          origin: { y: 0.7 },
        });
      }
    },
    [animateButtonDepress, set3DYellowLed, set3DRedLed]
  );

  // Desktop keyboard shortcuts for 2-player duel: A = Player 1 (Yellow), L = Player 2 (Red), Space = Start
  useEffect(() => {
    if (activeProject !== 'reaction') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      if (e.code === 'KeyA' || e.code === 'KeyQ' || e.code === 'Digit1') {
        e.preventDefault();
        handlePlayerPress(1);
      } else if (e.code === 'KeyL' || e.code === 'KeyP' || e.code === 'Digit2') {
        e.preventDefault();
        handlePlayerPress(2);
      } else if (e.code === 'Space') {
        if (gameStateRef.current !== 'waiting' && gameStateRef.current !== 'ready') {
          e.preventDefault();
          handleStartDuel();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, handlePlayerPress, handleStartDuel]);

  const handleResetScores = () => {
    soundFx.playClick();
    if (waitTimeoutRef.current) clearTimeout(waitTimeoutRef.current);
    set3DYellowLed(false);
    set3DRedLed(false);
    gameStateRef.current = 'idle';
    setGameState('idle');
    setP1Score(0);
    setP2Score(0);
    setWinnerPlayer(null);
    setLoserPlayer(null);
    setReactionTimeMs(null);
    setGameMessage('تم تصفير النتيجة! اضغطا "ابدأ السباق" لجولة جديدة');
  };

  // ================= WEEK 2: 3D MEMORY CHALLENGE HANDLERS =================
  const MEM_COLORS = [
    { hex: 0xef4444, offHex: 0x551111, emissiveHex: 0xff2222, tone: 330, nameAr: 'الأحمر 🔴' },
    { hex: 0x10b981, offHex: 0x0b4430, emissiveHex: 0x22ff88, tone: 440, nameAr: 'الأخضر 🟢' },
    { hex: 0x3b82f6, offHex: 0x112b55, emissiveHex: 0x4499ff, tone: 554, nameAr: 'الأزرق 🔵' },
  ];

  const set3DMemoryLed = useCallback((colorIdx: number, isOn: boolean) => {
    const bulb = memLedBulbsRef.current[colorIdx];
    const light = memPointLightsRef.current[colorIdx];
    const cfg = MEM_COLORS[colorIdx];
    if (bulb && light && cfg) {
      const mat = bulb.material as THREE.MeshStandardMaterial;
      if (isOn) {
        mat.color.setHex(cfg.hex);
        mat.emissive.setHex(cfg.emissiveHex);
        mat.emissiveIntensity = 2.6;
        light.intensity = 3.2;
      } else {
        mat.color.setHex(cfg.offHex);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        light.intensity = 0;
      }
    }
  }, []);

  const play3DMemorySequence = useCallback(
    (seq: number[]) => {
      clearMemTimers();
      memPhaseRef.current = 'showing';
      setMemPhase('showing');
      setMemStepIdx(0);
      setMemMessage(`👀 راقب تسلسل الأضواء (المستوى ${seq.length})...`);

      seq.forEach((cIdx, step) => {
        const t1 = setTimeout(() => {
          set3DMemoryLed(cIdx, true);
          soundFx.playTone(MEM_COLORS[cIdx].tone, 240, 'sine');
        }, step * 620 + 250);
        const t2 = setTimeout(() => {
          set3DMemoryLed(cIdx, false);
        }, step * 620 + 520);
        memTimersRef.current.push(t1, t2);
      });

      const tDone = setTimeout(() => {
        memPhaseRef.current = 'input';
        setMemPhase('input');
        setMemMessage(`🎮 دورك! اضغط على الأزرار الـ 3 بنفس الترتيب (${seq.length} ألوان)!`);
      }, seq.length * 620 + 360);
      memTimersRef.current.push(tDone);
    },
    [clearMemTimers, set3DMemoryLed]
  );

  const handleStartMemory = useCallback(
    (playerNum: 1 | 2 = memActivePlayer) => {
      soundFx.playClick();
      clearMemTimers();
      [0, 1, 2].forEach((i) => set3DMemoryLed(i, false));
      setMemActivePlayer(playerNum);
      const initialSeq = [0]; // يبدأ بالأحمر كما في المثال ثم يتوسع عشوائياً
      setMemSequence(initialSeq);
      play3DMemorySequence(initialSeq);
    },
    [clearMemTimers, memActivePlayer, play3DMemorySequence, set3DMemoryLed]
  );

  const handleResetMemoryMatch = useCallback(() => {
    soundFx.playClick();
    clearMemTimers();
    [0, 1, 2].forEach((i) => set3DMemoryLed(i, false));
    memPhaseRef.current = 'idle';
    setMemPhase('idle');
    setMemSequence([]);
    setMemStepIdx(0);
    setMemActivePlayer(1);
    setMemP1Best(0);
    setMemP2Best(0);
    setMemMessage('تمت الإعادة! يبدأ اللاعب 1 تحدّي الذاكرة.');
  }, [clearMemTimers, set3DMemoryLed]);

  const handleMemoryButtonPress = useCallback(
    (colorIdx: 0 | 1 | 2) => {
      const cap = memBtnCapsRef.current[colorIdx];
      if (cap) {
        cap.position.y = 0.42;
        setTimeout(() => {
          if (cap) cap.position.y = 0.58;
        }, 160);
      }

      set3DMemoryLed(colorIdx, true);
      soundFx.playTone(MEM_COLORS[colorIdx].tone, 180, 'sine');
      const tOff = setTimeout(() => set3DMemoryLed(colorIdx, false), 190);
      memTimersRef.current.push(tOff);

      if (memPhaseRef.current !== 'input') return;

      const expected = memSequence[memStepIdx];
      if (colorIdx !== expected) {
        soundFx.playFalseStartBuzz();
        const completed = memSequence.length - 1;
        if (memActivePlayer === 1) {
          setMemP1Best(completed);
          memPhaseRef.current = 'lost';
          setMemPhase('lost');
          setMemMessage(
            `❌ أخطأ اللاعب 1 عند المستوى ${memSequence.length} (أتمّ ${completed} مستويات)! الآن دور اللاعب 2 🔁`
          );
        } else {
          setMemP2Best(completed);
          memPhaseRef.current = 'match_over';
          setMemPhase('match_over');
          if (completed > memP1Best) {
            soundFx.playVictoryFanfare();
            confetti({ particleCount: 55, spread: 70, origin: { y: 0.7 } });
            setMemMessage(`🏆 فاز اللاعب 2! وصل إلى ${completed} مستويات مقابل ${memP1Best} للاعب 1!`);
          } else if (memP1Best > completed) {
            soundFx.playVictoryFanfare();
            confetti({ particleCount: 55, spread: 70, origin: { y: 0.7 } });
            setMemMessage(`🏆 فاز اللاعب 1! وصل إلى ${memP1Best} مستويات مقابل ${completed} للاعب 2!`);
          } else {
            setMemMessage(`🤝 تعادل رائع! كلاكما تذكّر ${completed} مستويات!`);
          }
        }
        return;
      }

      const nextStep = memStepIdx + 1;
      if (nextStep === memSequence.length) {
        soundFx.playSuccessChime();
        const completed = memSequence.length;
        if (memActivePlayer === 1 && completed > memP1Best) setMemP1Best(completed);
        if (memActivePlayer === 2 && completed > memP2Best) setMemP2Best(completed);

        const nextSeq = [...memSequence, Math.floor(Math.random() * 3)];
        setMemSequence(nextSeq);
        memPhaseRef.current = 'showing';
        setMemPhase('showing');
        setMemMessage(`✅ أحسنت! نجحت في المستوى ${completed} — نستعد للمستوى ${nextSeq.length}!`);
        const tNext = setTimeout(() => play3DMemorySequence(nextSeq), 850);
        memTimersRef.current.push(tNext);
      } else {
        setMemStepIdx(nextStep);
      }
    },
    [memActivePlayer, memP1Best, memP2Best, memSequence, memStepIdx, play3DMemorySequence, set3DMemoryLed]
  );

  // Reset Camera View
  const resetCamera = () => {
    soundFx.playClick();
    setIsRotatingAuto(false);
    const container = mountRef.current;
    const isNarrow = container ? container.clientWidth < 520 : false;
    if (cameraRef.current && circuitGroupRef.current) {
      cameraRef.current.position.set(0, isNarrow ? 16 : 13, isNarrow ? 14 : 11);
      cameraRef.current.lookAt(0, 0, 0);
      circuitGroupRef.current.rotation.set(0, 0, 0);
    }
  };

  const activeAssemblySteps =
    activeProject === 'memory'
      ? MEMORY_ASSEMBLY_STEPS
      : activeProject === 'piano'
      ? PIANO_ASSEMBLY_STEPS
      : REACTION_ASSEMBLY_STEPS;

  // Week 3 Piano: Play a key & depress its 3D button (5 buttons total: D2-D5 + Mode D6)
  const PIANO_NOTES_3D = [
    { idx: 0, labelAr: 'دو (D2)', freq: 262, btnCls: 'bg-rose-500 hover:bg-rose-600' },
    { idx: 1, labelAr: 'ري (D3)', freq: 294, btnCls: 'bg-amber-500 hover:bg-amber-600' },
    { idx: 2, labelAr: 'مي (D4)', freq: 330, btnCls: 'bg-emerald-500 hover:bg-emerald-600' },
    { idx: 3, labelAr: 'فا (D5)', freq: 349, btnCls: 'bg-sky-500 hover:bg-sky-600' },
  ];

  const PIANO_SOUND_MODES_3D: {
    id: 'piano' | 'arcade';
    labelAr: string;
    wave: OscillatorType;
    mult: number;
  }[] = [
    { id: 'piano', labelAr: '🎹 بيانو', wave: 'triangle', mult: 1 },
    { id: 'arcade', labelAr: '👾 أركيد', wave: 'square', mult: 2 },
  ];

  const activePianoMode3D =
    PIANO_SOUND_MODES_3D.find((m) => m.id === pianoSoundMode) || PIANO_SOUND_MODES_3D[0];

  const handleSelectPiano3DMode = (modeId: 'piano' | 'arcade') => {
    soundFx.playClick();
    setPianoSoundMode(modeId);
    const chosen = PIANO_SOUND_MODES_3D.find((m) => m.id === modeId) || PIANO_SOUND_MODES_3D[0];
    setPianoStatusAr(`🎛️ الزر الخامس (D6): تم التبديل إلى وضع ${chosen.labelAr}`);
    const modeCap = pianoBtnCapsRef.current[4];
    if (modeCap) {
      modeCap.position.y = 0.42;
      window.setTimeout(() => {
        if (pianoBtnCapsRef.current[4]) pianoBtnCapsRef.current[4]!.position.y = 0.58;
      }, 220);
    }
  };

  const pianoDjShift = isDjPianoStage ? Math.round((pianoDjKnob / 1023) * 300 - 100) : 0;

  const handlePianoDjKnobChange = (val: number) => {
    setPianoDjKnob(val);
    const shift = Math.round((val / 1023) * 300 - 100);
    setPianoStatusAr(`🎛️ مقبض الـ DJ (A0 = ${val}) → تعديل النغمة: ${shift >= 0 ? `+${shift}` : shift} Hz`);
    if (pianoDjDialRef.current) {
      pianoDjDialRef.current.rotation.y = -((val / 1023) * Math.PI * 1.5 - Math.PI * 0.75);
    }
  };

  const handlePiano3DKey = (idx: number, durationMs = 260, modeOverride = activePianoMode3D) => {
    const note = PIANO_NOTES_3D[idx];
    if (!note) return;
    const outFreq = Math.max(80, Math.round(note.freq * modeOverride.mult + pianoDjShift));
    setPianoActiveIdx(idx);
    setPianoStatusAr(`🎵 ${modeOverride.labelAr}: ${note.labelAr} — tone(9, ${outFreq})`);
    soundFx.playTone(outFreq, durationMs, modeOverride.wave);

    const cap = pianoBtnCapsRef.current[idx];
    if (cap) {
      cap.position.y = 0.42;
      window.setTimeout(() => {
        if (pianoBtnCapsRef.current[idx]) {
          pianoBtnCapsRef.current[idx]!.position.y = 0.58;
        }
      }, durationMs);
    }

    window.setTimeout(() => {
      setPianoActiveIdx((curr) => (curr === idx ? null : curr));
    }, durationMs);
  };

  const handlePlayPiano3DMelody = () => {
    const chosenMode = activePianoMode3D;
    const melody = [0, 1, 2, 3, 2, 1, 0];
    melody.forEach((n, i) => {
      window.setTimeout(() => handlePiano3DKey(n, 220, chosenMode), i * 280);
    });
  };

  // Step Forward / Backward
  const handleNextStep = () => {
    if (currentStep < activeAssemblySteps.length - 1) {
      soundFx.playClick();
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      soundFx.playClick();
      setCurrentStep(currentStep - 1);
    }
  };

  // Select Step Directly
  const handleSelectStep = (s: number) => {
    soundFx.playClick();
    setCurrentStep(s);
  };

  // Build 3D Scene whenever activeProject or currentStep changes
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions (safe fallback + mobile framing)
    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 260);
    const isNarrow = width < 520;

    // Initialize Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeef6ff); // Bright studio sky backdrop
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(isNarrow ? 44 : 40, width / height, 0.1, 100);
    camera.position.set(0, isNarrow ? 16 : 13, isNarrow ? 14 : 11);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Ambient & Directional Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffaed, 2.4);
    sunLight.position.set(8, 16, 7);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.0);
    rimLight.position.set(-8, 6, -6);
    scene.add(rimLight);

    // Root Group for interactive rotation
    const circuitGroup = new THREE.Group();
    circuitGroupRef.current = circuitGroup;
    scene.add(circuitGroup);

    // ================= 1. ANTISTATIC WORKBENCH MAT =================
    const matGeo = new THREE.BoxGeometry(22, 0.3, 16);
    const matMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 });
    const workMat = new THREE.Mesh(matGeo, matMat);
    workMat.position.y = -0.16;
    workMat.receiveShadow = true;
    circuitGroup.add(workMat);

    // Helper: Wire Tube Creator
    const createCurvedWire = (points: THREE.Vector3[], color: number) => {
      const curve = new THREE.CatmullRomCurve3(points);
      const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.08, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({ color, roughness: 0.35 });
      const wireMesh = new THREE.Mesh(tubeGeo, tubeMat);
      wireMesh.castShadow = true;
      circuitGroup.add(wireMesh);
      return wireMesh;
    };

    // Shared Materials
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.85, roughness: 0.25 });
    const plasticBlackMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 });

    // ================= 2. ARDUINO UNO BOARD (LEFT SIDE) =================
    const arduino = new THREE.Group();
    arduino.position.set(-5.5, 0.12, 0);
    circuitGroup.add(arduino);

    // Teal PCB
    const pcbGeo = new THREE.BoxGeometry(5.6, 0.25, 8.2);
    const pcbMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 });
    const pcb = new THREE.Mesh(pcbGeo, pcbMat);
    pcb.castShadow = true;
    pcb.receiveShadow = true;
    arduino.add(pcb);

    // ATmega328P DIP Chip
    const chipGeo = new THREE.BoxGeometry(1.4, 0.3, 4.0);
    const chip = new THREE.Mesh(chipGeo, plasticBlackMat);
    chip.position.set(0.2, 0.25, 0.6);
    chip.castShadow = true;
    arduino.add(chip);

    // Silver USB Type-B Port
    const usb = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.6), metalMat);
    usb.position.set(-1.6, 0.6, -3.4);
    arduino.add(usb);

    // Black DC Power Barrel Jack
    const powerJack = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 1.8), plasticBlackMat);
    powerJack.position.set(1.5, 0.6, -3.3);
    arduino.add(powerJack);

    // Digital Female Headers (Pins D0-D13)
    const digHeader = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.6, 5.0), plasticBlackMat);
    digHeader.position.set(2.3, 0.35, -0.6);
    arduino.add(digHeader);

    // Analog & Power Female Headers
    const pwrHeader = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.6, 4.6), plasticBlackMat);
    pwrHeader.position.set(-2.3, 0.35, 1.0);
    arduino.add(pwrHeader);

    // Built-in LED L (Pin 13 indicator)
    const led13 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.3), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 1.0 }));
    led13.position.set(1.2, 0.2, -1.8);
    arduino.add(led13);

    // ================= 3. BREADBOARD (RIGHT SIDE) =================
    const breadboard = new THREE.Group();
    breadboard.position.set(3.8, 0.25, 0);
    circuitGroup.add(breadboard);

    // Breadboard Body
    const bbGeo = new THREE.BoxGeometry(7.6, 0.5, 11.5);
    const bbMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });
    const bbMesh = new THREE.Mesh(bbGeo, bbMat);
    bbMesh.castShadow = true;
    bbMesh.receiveShadow = true;
    breadboard.add(bbMesh);

    // Red & Blue Power Rails
    const lineMatRed = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const lineMatBlue = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });

    // Negative (Blue) & Positive (Red) lines on both edges
    const railLineGeo = new THREE.BoxGeometry(0.12, 0.02, 10.5);
    const lineL1 = new THREE.Mesh(railLineGeo, lineMatBlue);
    lineL1.position.set(-3.5, 0.26, 0);
    breadboard.add(lineL1);

    const lineL2 = new THREE.Mesh(railLineGeo, lineMatRed);
    lineL2.position.set(-3.25, 0.26, 0);
    breadboard.add(lineL2);

    const lineR1 = new THREE.Mesh(railLineGeo, lineMatRed);
    lineR1.position.set(3.25, 0.26, 0);
    breadboard.add(lineR1);

    const lineR2 = new THREE.Mesh(railLineGeo, lineMatBlue);
    lineR2.position.set(3.5, 0.26, 0);
    breadboard.add(lineR2);

    // Center Trench
    const trench = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 10.5), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }));
    trench.position.set(0, 0.22, 0);
    breadboard.add(trench);

    // Tie Holes Representation (grid dots)
    const holeGeo = new THREE.BoxGeometry(0.12, 0.05, 0.12);
    const holeMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8 });
    for (let x = -2.6; x <= 2.6; x += 0.55) {
      if (Math.abs(x) > 0.3) {
        for (let z = -4.8; z <= 4.8; z += 0.48) {
          const h = new THREE.Mesh(holeGeo, holeMat);
          h.position.set(x, 0.26, z);
          breadboard.add(h);
        }
      }
    }

    // =========================================================================
    // 4. CONDITIONAL WIRING ACCORDING TO PROJECT & STEP
    // =========================================================================

    if (activeProject === 'reaction') {
      // ----------------- WEEK 1: REACTION TIME CIRCUIT -----------------

      // STEP 1: Main GND Wire (Arduino GND -> Breadboard Negative Rail)
      if (currentStep >= 1) {
        // Black wire from Arduino GND (left side) to Breadboard negative line (x: 0.3, z: 0)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, 0.8), // Arduino GND header
          new THREE.Vector3(-1.0, 2.2, 0.4),
          new THREE.Vector3(0.3, 0.6, 0.0)   // Breadboard ground rail
        ], 0x1e293b);
      }

      // STEP 2: Yellow Button (D2) + Yellow Wire + GND Wire
      if (currentStep >= 2) {
        const yellowBtnGroup = new THREE.Group();
        yellowBtnGroup.position.set(4.8, 0.52, 1.2);
        circuitGroup.add(yellowBtnGroup);

        // Tactile switch base
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.4, 1.2), plasticBlackMat);
        body.position.y = 0.2;
        yellowBtnGroup.add(body);

        // Yellow Button Cap
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.4, 20), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 }));
        cap.position.y = 0.58;
        yellowBtnGroup.add(cap);
        yellowBtnCapRef.current = cap;

        // Wire: Arduino Pin D2 -> Yellow Button Leg (Yellow Wire)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, 0.4),  // Arduino Pin D2
          new THREE.Vector3(0.5, 2.5, 1.0),
          new THREE.Vector3(4.8, 0.7, 0.6)   // Button Leg 1
        ], 0xfacc15);

        // Wire: Button Leg 2 -> GND Rail (Black Wire)
        createCurvedWire([
          new THREE.Vector3(4.8, 0.6, 1.8),
          new THREE.Vector3(2.5, 1.0, 1.8),
          new THREE.Vector3(0.3, 0.6, 1.8)
        ], 0x1e293b);
      }

      // STEP 3: Yellow LED + 220Ω Resistor (D4) - Beside Yellow Button!
      if (currentStep >= 3) {
        const yellowLedGroup = new THREE.Group();
        yellowLedGroup.position.set(2.2, 0.52, 1.2); // Positioned directly beside the yellow button
        circuitGroup.add(yellowLedGroup);

        // LED Legs
        const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.6, 8);
        const leg1 = new THREE.Mesh(legGeo, metalMat);
        leg1.position.set(-0.15, 0.3, 0);
        yellowLedGroup.add(leg1);

        const leg2 = new THREE.Mesh(legGeo, metalMat);
        leg2.position.set(0.15, 0.3, 0);
        yellowLedGroup.add(leg2);

        // Bulb Capsule
        const bulbGeo = new THREE.SphereGeometry(0.45, 24, 24);
        const bulbMat = new THREE.MeshStandardMaterial({
          color: yellowLedLit ? 0xfacc15 : 0x554400,
          emissive: yellowLedLit ? 0xffe033 : 0x000000,
          emissiveIntensity: yellowLedLit ? 2.5 : 0,
          roughness: 0.2,
          transparent: true,
          opacity: 0.95
        });
        const bulb = new THREE.Mesh(bulbGeo, bulbMat);
        bulb.position.set(0, 0.85, 0);
        bulb.scale.set(1, 1.4, 1);
        yellowLedGroup.add(bulb);
        yellowLedBulbRef.current = bulb;

        // PointLight
        const light = new THREE.PointLight(0xfacc15, yellowLedLit ? 3.0 : 0, 6);
        light.position.set(0, 1.2, 0);
        yellowLedGroup.add(light);
        yellowPointLightRef.current = light;

        // 220Ω Resistor
        const resistor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.1, 16), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 }));
        resistor.rotation.x = Math.PI / 2;
        resistor.position.set(1.2, 0.65, 1.2);
        circuitGroup.add(resistor);

        // Resistor lead wire to GND rail
        createCurvedWire([
          new THREE.Vector3(1.2, 0.6, 0.6),
          new THREE.Vector3(0.8, 0.9, 0.6),
          new THREE.Vector3(0.3, 0.6, 0.6)
        ], 0x1e293b);

        // Wire: Arduino D4 -> Yellow LED Anode (+)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, -0.2), // Arduino Pin D4
          new THREE.Vector3(-0.4, 2.4, 0.5),
          new THREE.Vector3(2.2, 0.7, 1.2)   // Yellow LED Anode
        ], 0xfacc15);
      }

      // STEP 4: Red Button (D3) + Red Wire + GND Wire
      if (currentStep >= 4) {
        const redBtnGroup = new THREE.Group();
        redBtnGroup.position.set(4.8, 0.52, 3.8);
        circuitGroup.add(redBtnGroup);

        // Base
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.4, 1.2), plasticBlackMat);
        body.position.y = 0.2;
        redBtnGroup.add(body);

        // Red Button Cap
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.4, 20), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 }));
        cap.position.y = 0.58;
        redBtnGroup.add(cap);
        redBtnCapRef.current = cap;

        // Wire: Arduino Pin D3 -> Red Button Leg (Red Wire)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, 0.1),  // Arduino Pin D3
          new THREE.Vector3(0.8, 2.6, 2.4),
          new THREE.Vector3(4.8, 0.7, 3.2)   // Button Leg 1
        ], 0xef4444);

        // Wire: Red Button Leg 2 -> GND Rail (Black Wire)
        createCurvedWire([
          new THREE.Vector3(4.8, 0.6, 4.4),
          new THREE.Vector3(2.5, 1.1, 4.4),
          new THREE.Vector3(0.3, 0.6, 4.4)
        ], 0x1e293b);
      }

      // STEP 5: Red LED + 220Ω Resistor (D5) - Beside Red Button!
      if (currentStep >= 5) {
        const redLedGroup = new THREE.Group();
        redLedGroup.position.set(2.2, 0.52, 3.8); // Positioned directly beside the red button
        circuitGroup.add(redLedGroup);

        // LED Legs
        const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.6, 8);
        const leg1 = new THREE.Mesh(legGeo, metalMat);
        leg1.position.set(-0.15, 0.3, 0);
        redLedGroup.add(leg1);

        const leg2 = new THREE.Mesh(legGeo, metalMat);
        leg2.position.set(0.15, 0.3, 0);
        redLedGroup.add(leg2);

        // Bulb Capsule
        const bulbGeo = new THREE.SphereGeometry(0.45, 24, 24);
        const bulbMat = new THREE.MeshStandardMaterial({
          color: redLedLit ? 0xef4444 : 0x551111,
          emissive: redLedLit ? 0xff2222 : 0x000000,
          emissiveIntensity: redLedLit ? 2.5 : 0,
          roughness: 0.2,
          transparent: true,
          opacity: 0.95
        });
        const bulb = new THREE.Mesh(bulbGeo, bulbMat);
        bulb.position.set(0, 0.85, 0);
        bulb.scale.set(1, 1.4, 1);
        redLedGroup.add(bulb);
        redLedBulbRef.current = bulb;

        // PointLight
        const light = new THREE.PointLight(0xef4444, redLedLit ? 3.0 : 0, 6);
        light.position.set(0, 1.2, 0);
        redLedGroup.add(light);
        redPointLightRef.current = light;

        // 220Ω Resistor
        const resistor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.1, 16), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 }));
        resistor.rotation.x = Math.PI / 2;
        resistor.position.set(1.2, 0.65, 3.8);
        circuitGroup.add(resistor);

        // Resistor lead wire to GND rail
        createCurvedWire([
          new THREE.Vector3(1.2, 0.6, 3.2),
          new THREE.Vector3(0.8, 0.9, 3.2),
          new THREE.Vector3(0.3, 0.6, 3.2)
        ], 0x1e293b);

        // Wire: Arduino D5 -> Red LED Anode (+)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, -0.6), // Arduino Pin D5
          new THREE.Vector3(-0.2, 2.5, 2.0),
          new THREE.Vector3(2.2, 0.7, 3.8)   // Red LED Anode
        ], 0xef4444);
      }

      // STEP 6: Piezo Buzzer (D9) + Wire + GND Wire
      if (currentStep >= 6) {
        const buzzerGroup = new THREE.Group();
        buzzerGroup.position.set(4.8, 0.52, -2.5);
        circuitGroup.add(buzzerGroup);

        // Cylindrical Buzzer Body
        const bGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.9, 24);
        const bMesh = new THREE.Mesh(bGeo, plasticBlackMat);
        bMesh.position.y = 0.45;
        buzzerGroup.add(bMesh);
        buzzerMeshRef.current = bMesh;

        // Sound Hole in Center
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16), metalMat);
        hole.position.y = 0.92;
        buzzerGroup.add(hole);

        // Wire: Arduino Pin D9 -> Buzzer Positive Leg (+)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, -2.1), // Arduino Pin D9
          new THREE.Vector3(0.6, 2.8, -2.5),
          new THREE.Vector3(4.4, 0.7, -2.5)   // Buzzer (+)
        ], 0x3b82f6);

        // Black Wire: Buzzer Negative Leg (-) -> GND Rail
        createCurvedWire([
          new THREE.Vector3(5.2, 0.6, -2.5),
          new THREE.Vector3(2.8, 1.2, -1.8),
          new THREE.Vector3(0.3, 0.6, -1.8)
        ], 0x1e293b);
      }
    } else if (activeProject === 'memory') {
      // ----------------- WEEK 2: MEMORY CHALLENGE (3 LEDs + 3 Buttons + Buzzer) -----------------
      // STEP 1: Main GND Wire
      if (currentStep >= 1) {
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, 0.8),
          new THREE.Vector3(-1.0, 2.2, 0.4),
          new THREE.Vector3(0.3, 0.6, 0.0)
        ], 0x1e293b);
      }

      const memChannels = [
        { idx: 0, stepReq: 2, z: -1.6, hex: 0xef4444, offHex: 0x551111, btnPinZ: 0.4, ledPinZ: -0.6 }, // Red D2/D6
        { idx: 1, stepReq: 3, z: 1.0,  hex: 0x10b981, offHex: 0x0b4430, btnPinZ: 0.1, ledPinZ: -0.9 }, // Green D3/D7
        { idx: 2, stepReq: 4, z: 3.6,  hex: 0x3b82f6, offHex: 0x112b55, btnPinZ: -0.2, ledPinZ: -1.2 }, // Blue D4/D8
      ];

      memChannels.forEach((ch) => {
        if (currentStep < ch.stepReq) return;

        // 1. Push Button on right
        const btnGroup = new THREE.Group();
        btnGroup.position.set(4.8, 0.52, ch.z);
        circuitGroup.add(btnGroup);

        const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.4, 1.15), plasticBlackMat);
        body.position.y = 0.2;
        btnGroup.add(body);

        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.38, 0.38, 0.38, 20),
          new THREE.MeshStandardMaterial({ color: ch.hex, roughness: 0.3 })
        );
        cap.position.y = 0.58;
        btnGroup.add(cap);
        memBtnCapsRef.current[ch.idx] = cap;

        // Button Signal Wire -> Arduino D2/D3/D4
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, ch.btnPinZ),
          new THREE.Vector3(0.6, 2.5, ch.z - 0.3),
          new THREE.Vector3(4.8, 0.7, ch.z - 0.5)
        ], ch.hex);

        // Button GND Wire -> GND Rail
        createCurvedWire([
          new THREE.Vector3(4.8, 0.6, ch.z + 0.55),
          new THREE.Vector3(2.6, 1.0, ch.z + 0.55),
          new THREE.Vector3(0.3, 0.6, ch.z + 0.55)
        ], 0x1e293b);

        // 2. Matching LED beside Button
        const ledGroup = new THREE.Group();
        ledGroup.position.set(2.2, 0.52, ch.z);
        circuitGroup.add(ledGroup);

        const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.6, 8);
        const leg1 = new THREE.Mesh(legGeo, metalMat);
        leg1.position.set(-0.15, 0.3, 0);
        ledGroup.add(leg1);
        const leg2 = new THREE.Mesh(legGeo, metalMat);
        leg2.position.set(0.15, 0.3, 0);
        ledGroup.add(leg2);

        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.42, 24, 24),
          new THREE.MeshStandardMaterial({
            color: ch.offHex,
            emissive: 0x000000,
            emissiveIntensity: 0,
            roughness: 0.2,
            transparent: true,
            opacity: 0.95,
          })
        );
        bulb.position.set(0, 0.85, 0);
        bulb.scale.set(1, 1.38, 1);
        ledGroup.add(bulb);
        memLedBulbsRef.current[ch.idx] = bulb;

        const light = new THREE.PointLight(ch.hex, 0, 6);
        light.position.set(0, 1.2, 0);
        ledGroup.add(light);
        memPointLightsRef.current[ch.idx] = light;

        // 220Ω Resistor
        const resistor = new THREE.Mesh(
          new THREE.CylinderGeometry(0.15, 0.15, 1.0, 16),
          new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 })
        );
        resistor.rotation.x = Math.PI / 2;
        resistor.position.set(1.2, 0.65, ch.z);
        circuitGroup.add(resistor);

        // Resistor -> GND
        createCurvedWire([
          new THREE.Vector3(1.2, 0.6, ch.z - 0.5),
          new THREE.Vector3(0.8, 0.9, ch.z - 0.5),
          new THREE.Vector3(0.3, 0.6, ch.z - 0.5)
        ], 0x1e293b);

        // Arduino Pin D5/D6/D7 -> LED (+)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, ch.ledPinZ),
          new THREE.Vector3(-0.3, 2.3, ch.z - 0.2),
          new THREE.Vector3(2.2, 0.7, ch.z)
        ], ch.hex);
      });

      // STEP 5+: 5th Mode Button (D6, Purple) + Piezo Buzzer (D9)
      if (currentStep >= 5) {
        // Purple Mode Switch Button (D6)
        const modeBtnGroup = new THREE.Group();
        modeBtnGroup.position.set(5.4, 0.52, -1.6);
        circuitGroup.add(modeBtnGroup);

        const mBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 1.15), plasticBlackMat);
        mBody.position.y = 0.21;
        modeBtnGroup.add(mBody);

        const mCap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.38, 0.38, 0.38, 22),
          new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.28 })
        );
        mCap.position.y = 0.58;
        modeBtnGroup.add(mCap);
        pianoBtnCapsRef.current[4] = mCap;

        // D6 -> Purple Mode Button
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, -0.8),
          new THREE.Vector3(1.1, 2.7, -1.8),
          new THREE.Vector3(5.4, 0.7, -2.0)
        ], 0x8b5cf6);

        // Mode Button -> GND
        createCurvedWire([
          new THREE.Vector3(5.4, 0.6, -1.05),
          new THREE.Vector3(2.8, 1.1, -1.05),
          new THREE.Vector3(0.3, 0.6, -1.05)
        ], 0x1e293b);

        const buzzerGroup = new THREE.Group();
        buzzerGroup.position.set(4.8, 0.52, -3.9);
        circuitGroup.add(buzzerGroup);

        const bMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.85, 24), plasticBlackMat);
        bMesh.position.y = 0.42;
        buzzerGroup.add(bMesh);
        buzzerMeshRef.current = bMesh;

        const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 16), metalMat);
        hole.position.y = 0.88;
        buzzerGroup.add(hole);

        // D9 -> Buzzer (+)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, -2.1),
          new THREE.Vector3(0.6, 2.8, -3.5),
          new THREE.Vector3(4.4, 0.7, -3.9)
        ], 0xf59e0b);

        // Buzzer (-) -> GND
        createCurvedWire([
          new THREE.Vector3(5.2, 0.6, -3.9),
          new THREE.Vector3(2.8, 1.2, -3.2),
          new THREE.Vector3(0.3, 0.6, -3.2)
        ], 0x1e293b);
      }
    } else if (activeProject === 'piano') {
      // ----------------- WEEK 3: ARDUINO BUTTON PIANO (4 Push Buttons + Buzzer) -----------------
      // STEP 1: Main GND Wire
      if (currentStep >= 1) {
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, 0.8),
          new THREE.Vector3(-1.0, 2.2, 0.4),
          new THREE.Vector3(0.3, 0.6, 0.0)
        ], 0x1e293b);
      }

      const pianoChannels = [
        { idx: 0, stepReq: 2, z: -2.7, hex: 0xef4444, pinZ: 0.4 },  // Do (D2) Red
        { idx: 1, stepReq: 3, z: -0.7, hex: 0xf97316, pinZ: 0.1 },  // Re (D3) Orange
        { idx: 2, stepReq: 4, z: 1.3,  hex: 0x10b981, pinZ: -0.2 }, // Mi (D4) Green
        { idx: 3, stepReq: 4, z: 3.3,  hex: 0x0ea5e9, pinZ: -0.5 }, // Fa (D5) Blue
      ];

      pianoChannels.forEach((ch) => {
        if (currentStep < ch.stepReq) return;

        const btnGroup = new THREE.Group();
        btnGroup.position.set(3.6, 0.52, ch.z);
        circuitGroup.add(btnGroup);

        const body = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.42, 1.25), plasticBlackMat);
        body.position.y = 0.21;
        btnGroup.add(body);

        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.42, 0.42, 0.38, 22),
          new THREE.MeshStandardMaterial({ color: ch.hex, roughness: 0.28 })
        );
        cap.position.y = 0.58;
        btnGroup.add(cap);
        pianoBtnCapsRef.current[ch.idx] = cap;

        // Signal Wire: Arduino D2..D5 -> Button
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, ch.pinZ),
          new THREE.Vector3(0.2, 2.5, ch.z - 0.25),
          new THREE.Vector3(3.6, 0.7, ch.z - 0.5)
        ], ch.hex);

        // GND Wire: Button -> Breadboard Negative Rail
        createCurvedWire([
          new THREE.Vector3(3.6, 0.6, ch.z + 0.58),
          new THREE.Vector3(1.9, 1.0, ch.z + 0.58),
          new THREE.Vector3(0.3, 0.6, ch.z + 0.58)
        ], 0x1e293b);
      });

      // STEP 5+: 5th Mode Button (D6, Purple) + Piezo Buzzer (D9)
      if (currentStep >= 5) {
        // Purple Mode Switch Button (D6)
        const modeBtnGroup = new THREE.Group();
        modeBtnGroup.position.set(5.4, 0.52, -1.6);
        circuitGroup.add(modeBtnGroup);

        const mBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 1.15), plasticBlackMat);
        mBody.position.y = 0.21;
        modeBtnGroup.add(mBody);

        const mCap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.38, 0.38, 0.38, 22),
          new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.28 })
        );
        mCap.position.y = 0.58;
        modeBtnGroup.add(mCap);
        pianoBtnCapsRef.current[4] = mCap;

        // D6 -> Purple Mode Button
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, -0.8),
          new THREE.Vector3(1.1, 2.7, -1.8),
          new THREE.Vector3(5.4, 0.7, -2.0)
        ], 0x8b5cf6);

        // Mode Button -> GND
        createCurvedWire([
          new THREE.Vector3(5.4, 0.6, -1.05),
          new THREE.Vector3(2.8, 1.1, -1.05),
          new THREE.Vector3(0.3, 0.6, -1.05)
        ], 0x1e293b);

        const buzzerGroup = new THREE.Group();
        buzzerGroup.position.set(5.4, 0.52, -4.0);
        circuitGroup.add(buzzerGroup);

        const bMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.85, 24), plasticBlackMat);
        bMesh.position.y = 0.42;
        buzzerGroup.add(bMesh);
        buzzerMeshRef.current = bMesh;

        const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16), metalMat);
        hole.position.y = 0.88;
        buzzerGroup.add(hole);

        // D9 -> Buzzer (+)
        createCurvedWire([
          new THREE.Vector3(-3.2, 0.7, -2.1),
          new THREE.Vector3(0.9, 2.9, -3.6),
          new THREE.Vector3(5.0, 0.7, -4.0)
        ], 0xf59e0b);

        // Buzzer (-) -> GND
        createCurvedWire([
          new THREE.Vector3(5.8, 0.6, -4.0),
          new THREE.Vector3(3.0, 1.2, -3.5),
          new THREE.Vector3(0.3, 0.6, -3.5)
        ], 0x1e293b);

        // Stage 2 Only: Rotary DJ Potentiometer (A0, 5V, GND)
        if (isDjPianoStage) {
          const potGroup = new THREE.Group();
          potGroup.position.set(5.4, 0.52, 2.2);
          circuitGroup.add(potGroup);

          const potBase = new THREE.Mesh(
            new THREE.BoxGeometry(1.5, 0.55, 1.5),
            new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
          );
          potBase.position.y = 0.28;
          potGroup.add(potBase);

          const dialGroup = new THREE.Group();
          dialGroup.position.y = 0.56;
          potGroup.add(dialGroup);

          const dialBody = new THREE.Mesh(
            new THREE.CylinderGeometry(0.55, 0.6, 0.65, 24),
            plasticBlackMat
          );
          dialBody.position.y = 0.32;
          dialGroup.add(dialBody);

          const pointer = new THREE.Mesh(
            new THREE.BoxGeometry(0.12, 0.12, 0.45),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.2 })
          );
          pointer.position.set(0, 0.68, -0.2);
          dialGroup.add(pointer);
          pianoDjDialRef.current = dialGroup;

          // Cyan Signal Wire -> Arduino A0
          createCurvedWire([
            new THREE.Vector3(-7.8, 0.7, 2.4),
            new THREE.Vector3(-1.5, 3.0, 3.2),
            new THREE.Vector3(5.4, 0.7, 2.2)
          ], 0x06b6d4);
          // Red Wire -> Arduino 5V
          createCurvedWire([
            new THREE.Vector3(-7.8, 0.7, 1.2),
            new THREE.Vector3(-2.0, 2.6, 1.8),
            new THREE.Vector3(5.4, 0.7, 1.6)
          ], 0xef4444);
          // Black Wire -> Breadboard GND
          createCurvedWire([
            new THREE.Vector3(5.4, 0.6, 2.8),
            new THREE.Vector3(2.8, 1.0, 2.8),
            new THREE.Vector3(0.3, 0.6, 2.8)
          ], 0x1e293b);
        }
      }
    } else if (activeProject === 'ultrasonic') {
      // ----------------- WEEK 12: ULTRASONIC RADAR CIRCUIT -----------------
      // Breadboard ground wire
      createCurvedWire([new THREE.Vector3(-3.2, 0.7, 0.8), new THREE.Vector3(-1.0, 2.0, 0.4), new THREE.Vector3(0.3, 0.6, 0.0)], 0x1e293b);
      // 5V power wire
      createCurvedWire([new THREE.Vector3(-7.8, 0.7, 1.2), new THREE.Vector3(-4.0, 2.6, 2.0), new THREE.Vector3(0.55, 0.6, 2.0)], 0xef4444);

      // HC-SR04 Sensor on Breadboard
      const usGroup = new THREE.Group();
      usGroup.position.set(3.8, 0.52, 2.0);
      circuitGroup.add(usGroup);

      const usPcb = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 0.2), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
      usPcb.position.y = 0.8;
      usGroup.add(usPcb);

      const barrelGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.8, 20);
      const bL = new THREE.Mesh(barrelGeo, metalMat);
      bL.rotation.x = Math.PI / 2;
      bL.position.set(-0.8, 0.8, 0.4);
      usGroup.add(bL);

      const bR = new THREE.Mesh(barrelGeo, metalMat);
      bR.rotation.x = Math.PI / 2;
      bR.position.set(0.8, 0.8, 0.4);
      usGroup.add(bR);

      // Ultrasonic Jumper Wires (Trig D11 Orange, Echo D12 Blue)
      createCurvedWire([new THREE.Vector3(-3.2, 0.7, -1.5), new THREE.Vector3(0.0, 2.2, 0.5), new THREE.Vector3(3.2, 0.7, 1.8)], 0xf97316);
      createCurvedWire([new THREE.Vector3(-3.2, 0.7, -1.2), new THREE.Vector3(0.2, 2.4, 1.0), new THREE.Vector3(4.4, 0.7, 1.8)], 0x3b82f6);

      // Obstacle Mesh in front of sensor
      const obstacle = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.6, 0.3), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 }));
      obstacle.position.set(3.8, 0.9, 4.0 + (distanceCm / 150) * 4.0);
      circuitGroup.add(obstacle);
      obstacleMeshRef.current = obstacle;
    } else if (activeProject === 'servo') {
      // ----------------- WEEK 13: SERVO BARRIER CIRCUIT -----------------
      // Breadboard GND & 5V
      createCurvedWire([new THREE.Vector3(-3.2, 0.7, 0.8), new THREE.Vector3(-1.0, 2.0, 0.4), new THREE.Vector3(0.3, 0.6, 0.0)], 0x1e293b);
      createCurvedWire([new THREE.Vector3(-7.8, 0.7, 1.2), new THREE.Vector3(-4.0, 2.6, 2.0), new THREE.Vector3(0.55, 0.6, 2.0)], 0xef4444);

      // SG90 Micro Servo Motor
      const servoGroup = new THREE.Group();
      servoGroup.position.set(4.0, 0.2, 0);
      circuitGroup.add(servoGroup);

      const servoBody = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 1.0), new THREE.MeshStandardMaterial({ color: 0x2563eb, transparent: true, opacity: 0.9 }));
      servoBody.position.y = 1.1;
      servoGroup.add(servoBody);

      // Rotating Horn Arm
      const armGroup = new THREE.Group();
      armGroup.position.set(0, 2.3, 0);
      armGroup.rotation.y = ((servoAngleDeg - 90) * Math.PI) / 180;
      servoGroup.add(armGroup);
      servoArmRef.current = armGroup;

      const armHorn = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 3.2), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      armHorn.position.z = 1.2;
      armGroup.add(armHorn);

      // Signal Wire from D9 to Servo (Orange)
      createCurvedWire([new THREE.Vector3(-3.2, 0.7, -2.1), new THREE.Vector3(0.4, 2.6, -1.0), new THREE.Vector3(3.2, 0.7, 0.0)], 0xf97316);
    } else if (activeProject === 'motor') {
      // ----------------- WEEK 14: DC MOTOR & PROPELLER CIRCUIT -----------------
      // Breadboard GND & 5V
      createCurvedWire([new THREE.Vector3(-3.2, 0.7, 0.8), new THREE.Vector3(-1.0, 2.0, 0.4), new THREE.Vector3(0.3, 0.6, 0.0)], 0x1e293b);
      createCurvedWire([new THREE.Vector3(-7.8, 0.7, 1.2), new THREE.Vector3(-4.0, 2.6, 2.0), new THREE.Vector3(0.55, 0.6, 2.0)], 0xef4444);

      // DC Motor Group
      const motorGroup = new THREE.Group();
      motorGroup.position.set(4.0, 0.2, 0);
      circuitGroup.add(motorGroup);

      const motorCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.2, 24), metalMat);
      motorCylinder.rotation.x = Math.PI / 2;
      motorCylinder.position.y = 1.0;
      motorGroup.add(motorCylinder);

      // Propeller Blades
      const fanGeo = new THREE.BoxGeometry(3.2, 0.15, 0.45);
      const fanMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 });
      const fanPropeller = new THREE.Mesh(fanGeo, fanMat);
      fanPropeller.position.set(0, 1.0, 1.3);
      motorGroup.add(fanPropeller);
      fanPropellerRef.current = fanPropeller;

      // PWM Control Wire from D6 (Green)
      createCurvedWire([new THREE.Vector3(-3.2, 0.7, -1.2), new THREE.Vector3(0.4, 2.6, -0.6), new THREE.Vector3(3.2, 0.7, 0.0)], 0x10b981);
    }

    // ================= INTERACTIVE ORBIT & DRAG (Mouse + Touch) =================
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;

    const rotateSceneBy = (deltaX: number, deltaY: number) => {
      if (!circuitGroupRef.current) return;
      circuitGroupRef.current.rotation.y += deltaX * 0.007;
      circuitGroupRef.current.rotation.x += deltaY * 0.007;
      circuitGroupRef.current.rotation.x = Math.max(-0.6, Math.min(0.8, circuitGroupRef.current.rotation.x));
    };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      setIsRotatingAuto(false);
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      rotateSceneBy(e.clientX - prevPointerX, e.clientY - prevPointerY);
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      isDragging = true;
      setIsRotatingAuto(false);
      prevPointerX = e.touches[0].clientX;
      prevPointerY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      e.preventDefault();
      rotateSceneBy(e.touches[0].clientX - prevPointerX, e.touches[0].clientY - prevPointerY);
      prevPointerX = e.touches[0].clientX;
      prevPointerY = e.touches[0].clientY;
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!cameraRef.current) return;
      cameraRef.current.position.y += e.deltaY * 0.006;
      cameraRef.current.position.y = Math.max(5, Math.min(22, cameraRef.current.position.y));
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    domElement.addEventListener('touchmove', onTouchMove, { passive: false });
    domElement.addEventListener('touchend', onTouchEnd);
    domElement.addEventListener('wheel', onWheel, { passive: false });

    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      // Spin DC motor propeller if active
      if (fanPropellerRef.current && activeProject === 'motor' && motorSpeedPwm > 0) {
        fanPropellerRef.current.rotation.z += (motorSpeedPwm / 255) * 28 * delta;
      }

      // Auto rotation if toggled
      if (isRotatingAuto && circuitGroupRef.current) {
        circuitGroupRef.current.rotation.y += 0.3 * delta;
      }

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container || !cameraRef.current || !rendererRef.current) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 260);
      cameraRef.current.fov = w < 520 ? 44 : 40;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', onResize);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    if (resizeObserver) {
      resizeObserver.observe(container);
    }

    return () => {
      cancelAnimationFrame(animationId);
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElement.removeEventListener('touchstart', onTouchStart);
      domElement.removeEventListener('touchmove', onTouchMove);
      domElement.removeEventListener('touchend', onTouchEnd);
      domElement.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }

      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
      renderer.dispose();
    };
  }, [activeProject, currentStep, yellowLedLit, redLedLit, motorSpeedPwm, isRotatingAuto, isDjPianoStage]);

  // Update Servo or Distance in other presets
  const handleDistanceChange = (val: number) => {
    setDistanceCm(val);
    if (obstacleMeshRef.current) {
      obstacleMeshRef.current.position.z = 4.0 + (val / 150) * 4.0;
    }
    soundFx.playTone(800 + (150 - val) * 8, 40, 'triangle');
  };

  const handleServoChange = (val: number) => {
    setServoAngleDeg(val);
    if (servoArmRef.current) {
      servoArmRef.current.rotation.y = ((val - 90) * Math.PI) / 180;
    }
    soundFx.playTone(400 + val * 2, 30, 'sine');
  };

  const handleMotorSpeedChange = (val: number) => {
    setMotorSpeedPwm(val);
    soundFx.playTone(200 + val, 30, 'sawtooth');
  };

  const activeStepDetail = activeAssemblySteps[currentStep] || activeAssemblySteps[0];

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-card p-3.5 sm:p-5 md:p-7 space-y-4 sm:space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold shrink-0">
            <Move3d className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg md:text-xl font-black text-slate-800">ركّب وجرّب الدارة ثلاثية الأبعاد ⚡</h3>
            <p className="text-[11px] sm:text-xs text-slate-500">
              حرّك الدارة بإصبعك أو بالفأرة وجرّب الأزرار مباشرة
            </p>
          </div>
        </div>

        {/* Simple Assembly Mode Toggle (Step-by-step vs Complete) for Reaction, Memory & Piano Projects */}
        {(activeProject === 'reaction' || activeProject === 'memory' || activeProject === 'piano') && (
          <div className="flex items-center gap-1.5 sm:gap-2 bg-amber-50 p-1.5 rounded-2xl border border-amber-200 w-full sm:w-auto">
            <button
              onClick={() => handleSelectStep(0)}
              className={`flex-1 sm:flex-none px-3 sm:px-3.5 py-2 sm:py-1.5 rounded-xl text-xs font-black transition-all text-center ${
                currentStep < 6
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🔧 ركّب خطوة بخطوة
            </button>
            <button
              onClick={() => handleSelectStep(6)}
              className={`flex-1 sm:flex-none px-3 sm:px-3.5 py-2 sm:py-1.5 rounded-xl text-xs font-black transition-all text-center ${
                currentStep === 6
                  ? 'bg-[#30A89A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ✨ الدارة جاهزة كاملة
            </button>
          </div>
        )}

        {/* Only show project switcher if NOT inside a specific lesson */}
        {lessonWeek === undefined && (
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl text-xs font-bold w-full sm:w-auto">
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveProject('reaction');
                setCurrentStep(6);
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeProject === 'reaction'
                  ? 'bg-[#30A89A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🏎️ سرعة الاستجابة
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveProject('memory');
                setCurrentStep(6);
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeProject === 'memory'
                  ? 'bg-[#30A89A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🧠 تحدّي الذاكرة
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveProject('ultrasonic');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeProject === 'ultrasonic'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🦇 حساس المسافة
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveProject('servo');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeProject === 'servo'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🅿️ محرك السيرفو
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveProject('motor');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeProject === 'motor'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🌀 محرك المروحة
            </button>
          </div>
        )}
      </div>

      {/* Clean Progress Indicator when in Step-by-Step mode */}
      {(activeProject === 'reaction' || activeProject === 'memory' || activeProject === 'piano') && currentStep < 6 && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-3 flex-1">
            <span className="px-3 py-1 rounded-xl bg-amber-500 text-slate-950 font-black text-xs shrink-0">
              الخطوة {currentStep} من 6
            </span>
            <div className="flex-1 h-2.5 bg-white rounded-full overflow-hidden border border-amber-200">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(10, Math.round((currentStep / 6) * 100))}%` }}
              />
            </div>
          </div>
          <span className="text-xs font-bold text-amber-900">{activeStepDetail.titleAr}</span>
        </div>
      )}

      {/* Balanced 2-Column Split (50% 3D Stage / 50% Assembly Guide) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Half 1: 3D Viewport Stage + Below-Canvas Interactive Controls */}
        <div className="rounded-3xl overflow-hidden bg-gradient-to-b from-sky-50 to-indigo-50/70 border border-sky-200 flex flex-col justify-between p-2.5 sm:p-4 gap-2.5 sm:gap-3 shadow-inner">
          {/* Dedicated 3D Canvas Wrapper (Never covered by bottom buttons!) */}
          <div className="relative h-[300px] sm:h-[380px] lg:h-[430px] w-full rounded-2xl overflow-hidden bg-[#EEF6FF] border border-sky-200/80">
            {/* Top HUD */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-2 pointer-events-none">
              <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-2.5 sm:px-3 py-1.5 rounded-2xl border border-slate-200 text-[11px] sm:text-xs text-slate-800 font-bold shadow-sm max-w-full">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping shrink-0" />
                <span className="truncate">
                  {activeProject === 'reaction' || activeProject === 'memory' || activeProject === 'piano'
                    ? activeStepDetail.titleAr
                    : 'مختبر تفاعلي حي'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 pointer-events-auto">
                <button
                  onClick={() => setIsRotatingAuto(!isRotatingAuto)}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-colors border shadow-sm ${
                    isRotatingAuto ? 'bg-amber-400 border-amber-500 text-slate-950' : 'bg-white/95 border-slate-200 text-slate-700 hover:bg-sky-50'
                  }`}
                >
                  {isRotatingAuto ? 'إيقاف ⏸' : 'تدوير ▶'}
                </button>

                <button
                  onClick={resetCamera}
                  className="p-2 rounded-xl bg-white/95 hover:bg-sky-50 border border-slate-200 text-slate-700 shadow-sm transition-colors"
                  title="إعادة ضبط الكاميرا"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Three.js Canvas Container */}
            <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing touch-none" />
          </div>

          {/* Bottom Live Hardware Playground Bar */}
          <div className="relative z-10 bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2.5 sm:space-y-3">
            {activeProject === 'reaction' ? (
              <div className="space-y-2.5 sm:space-y-3">
                {/* Duel Scoreboard & Both LEDs Status */}
                <div className="flex flex-wrap items-center justify-between text-xs font-bold gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="flex items-center gap-1.5 text-amber-700 font-black">
                      <Trophy className="w-4 h-4 shrink-0 text-amber-500" />
                      <span>تحدّي الأسرع (أصفر ضد أحمر):</span>
                    </span>
                    <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-200">
                      <span className="text-amber-600 font-black">الأصفر: {p1Score}</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-rose-600 font-black">الأحمر: {p2Score}</span>
                      {(p1Score > 0 || p2Score > 0) && (
                        <button
                          onClick={handleResetScores}
                          className="mr-1 text-slate-400 hover:text-slate-700 transition-colors"
                          title="تصفير النقاط"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Individual LED Indicators + Game State Pill */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Yellow LED State */}
                    <div className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-bold border transition-all ${
                      yellowLedLit
                        ? 'bg-amber-400 border-amber-500 text-slate-950 shadow-[0_0_12px_#FACC15]'
                        : 'bg-slate-100 border-slate-200 text-slate-500'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${yellowLedLit ? 'bg-amber-800 animate-ping' : 'bg-slate-300'}`} />
                      <span>لمبة الأصفر: {yellowLedLit ? 'مشتعلة! 💡' : 'مطفأة'}</span>
                    </div>

                    {/* Red LED State */}
                    <div className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-bold border transition-all ${
                      redLedLit
                        ? 'bg-rose-600 border-rose-700 text-white shadow-[0_0_12px_#EF4444]'
                        : 'bg-slate-100 border-slate-200 text-slate-500'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${redLedLit ? 'bg-white animate-ping' : 'bg-slate-300'}`} />
                      <span>لمبة الأحمر: {redLedLit ? 'مشتعلة! 💡' : 'مطفأة'}</span>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-black border ${
                      gameState === 'ready'
                        ? 'bg-emerald-500 border-emerald-600 text-white animate-pulse'
                        : gameState === 'waiting'
                        ? 'bg-amber-400 border-amber-500 text-slate-950'
                        : gameState === 'false_start'
                        ? 'bg-rose-100 border-rose-300 text-rose-800'
                        : gameState === 'result'
                        ? 'bg-sky-500 border-sky-600 text-white'
                        : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}>
                      {gameState === 'ready'
                        ? '⚡ انطلقت الصافرة! اضغطوا!'
                        : gameState === 'waiting'
                        ? '⏳ ترقبوا صافرة الجرس...'
                        : gameState === 'false_start'
                        ? `⚠️ خسر اللاعب ${loserPlayer === 1 ? 'الأصفر' : 'الأحمر'} (تسرّع!)`
                        : gameState === 'result'
                        ? `🏆 فاز اللاعب ${winnerPlayer === 1 ? 'الأصفر' : 'الأحمر'} (${reactionTimeMs} ms)`
                        : 'جاهز للسباق!'}
                    </span>
                  </div>
                </div>

                {/* Status Message */}
                <p className="text-[11px] sm:text-xs text-slate-800 bg-sky-50/90 p-2 sm:p-2.5 rounded-xl border border-sky-200 font-bold text-center">
                  {gameMessage}
                </p>

                {/* Helpful shortcut if browsing an intermediate assembly step */}
                {currentStep < 6 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950">
                    <span className="font-bold">
                      🔧 أنت تستعرض الآن مرحلة التركيب ({currentStep} من 6)
                    </span>
                    <button
                      onClick={() => handleSelectStep(6)}
                      className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black transition-colors"
                    >
                      أكمل كل الأسلاك الآن ✨
                    </button>
                  </div>
                )}

                {/* Start Round Bar */}
                <button
                  onClick={handleStartDuel}
                  disabled={gameState === 'waiting' || gameState === 'ready'}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all min-h-[42px] ${
                    gameState === 'waiting' || gameState === 'ready'
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md active:scale-98'
                  }`}
                >
                  {gameState === 'waiting' ? (
                    <span>⏳ استعدا... لا يضغط أحد قبل صافرة الجرس!</span>
                  ) : gameState === 'ready' ? (
                    <span>🚨 الصافرة انطلقت! من يسبق بالضغط تشتعل لمبته ويفوز!</span>
                  ) : (
                    <>
                      <Flag className="w-4 h-4 shrink-0" />
                      <span>
                        {gameState === 'idle' ? '🏁 ابدأ السباق! (أصفر ضد أحمر)' : '🔁 ابدأ جولة جديدة (مسافة Space)'}
                      </span>
                    </>
                  )}
                </button>

                {/* Two Player Hardware Interactive Buttons */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    onClick={() => handlePlayerPress(1)}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 px-3 py-3 rounded-xl font-black text-xs sm:text-sm shadow-md transition-all active:scale-95 min-h-[50px] ${
                      winnerPlayer === 1
                        ? 'bg-amber-400 text-slate-950 ring-4 ring-yellow-300 shadow-amber-200'
                        : loserPlayer === 1
                        ? 'bg-slate-100 text-slate-400 border-2 border-slate-300'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current shrink-0" />
                    <span>اللاعب 1 (الأصفر - D2)</span>
                    <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] rounded bg-white/40 font-mono">A</kbd>
                  </button>

                  <button
                    onClick={() => handlePlayerPress(2)}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 px-3 py-3 rounded-xl font-black text-xs sm:text-sm shadow-md transition-all active:scale-95 min-h-[50px] ${
                      winnerPlayer === 2
                        ? 'bg-rose-500 text-white ring-4 ring-rose-300 shadow-rose-200'
                        : loserPlayer === 2
                        ? 'bg-slate-100 text-slate-400 border-2 border-slate-300'
                        : 'bg-rose-600 hover:bg-rose-500 text-white'
                    }`}
                  >
                    <Zap className="w-4 h-4 shrink-0" />
                    <span>اللاعب 2 (الأحمر - D3)</span>
                    <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] rounded bg-white/20 font-mono">L</kbd>
                  </button>
                </div>
              </div>
            ) : activeProject === 'memory' ? (
              <div className="space-y-2.5 sm:space-y-3">
                {/* 2-Player Turn & Scoreboard */}
                <div className="flex flex-wrap items-center justify-between text-xs font-bold gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="flex items-center gap-1.5 text-[#30A89A] font-black">
                      <Trophy className="w-4 h-4 shrink-0 text-[#FFC857]" />
                      <span>تحدّي الذاكرة (1 ضد 1):</span>
                    </span>
                    <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-200">
                      <span className={memActivePlayer === 1 ? 'text-[#30A89A] font-black' : 'text-slate-600'}>
                        اللاعب 1: {memP1Best}
                      </span>
                      <span className="text-slate-300">|</span>
                      <span className={memActivePlayer === 2 ? 'text-[#6388D8] font-black' : 'text-slate-600'}>
                        اللاعب 2: {memP2Best}
                      </span>
                      <button
                        onClick={handleResetMemoryMatch}
                        className="mr-1 text-slate-400 hover:text-slate-700 transition-colors"
                        title="تصفير المباراة"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full text-[11px] font-black bg-[#6388D8]/15 text-[#203447] border border-[#6388D8]/30">
                    المستوى: {memSequence.length > 0 ? memSequence.length : '-'} • دور اللاعب {memActivePlayer}
                  </span>
                </div>

                {/* Live Status */}
                <p className="text-[11px] sm:text-xs text-slate-800 bg-sky-50/90 p-2 sm:p-2.5 rounded-xl border border-sky-200 font-bold text-center">
                  {memMessage}
                </p>

                {/* Start / Next Player / Restart Button */}
                {memPhase === 'idle' && (
                  <button
                    onClick={() => handleStartMemory(1)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#30A89A] hover:bg-[#279185] text-white font-black text-xs sm:text-sm shadow-md transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>🧠 ابدأ تحدّي الذاكرة (دور اللاعب 1)</span>
                  </button>
                )}

                {memPhase === 'lost' && memActivePlayer === 1 && (
                  <button
                    onClick={() => handleStartMemory(2)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6388D8] hover:bg-[#4e73c3] text-white font-black text-xs sm:text-sm shadow-md transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>🔁 ابدأ دور اللاعب 2 لتحطيم المستوى ({memP1Best})!</span>
                  </button>
                )}

                {memPhase === 'match_over' && (
                  <button
                    onClick={handleResetMemoryMatch}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#30A89A] hover:bg-[#279185] text-white font-black text-xs sm:text-sm shadow-md transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>🏆 مباراة جديدة</span>
                  </button>
                )}

                {/* 3 Color Push Buttons (Red D2, Green D3, Blue D4) */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleMemoryButtonPress(0)}
                    disabled={memPhase === 'showing'}
                    className="py-2.5 px-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-60 text-white font-black text-xs shadow-sm active:scale-95 transition-all"
                  >
                    🔴 أحمر (D2)
                  </button>
                  <button
                    onClick={() => handleMemoryButtonPress(1)}
                    disabled={memPhase === 'showing'}
                    className="py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-black text-xs shadow-sm active:scale-95 transition-all"
                  >
                    🟢 أخضر (D3)
                  </button>
                  <button
                    onClick={() => handleMemoryButtonPress(2)}
                    disabled={memPhase === 'showing'}
                    className="py-2.5 px-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-black text-xs shadow-sm active:scale-95 transition-all"
                  >
                    🔵 أزرق (D4)
                  </button>
                </div>
              </div>
            ) : activeProject === 'piano' ? (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100">
                    {PIANO_SOUND_MODES_3D.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleSelectPiano3DMode(m.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all ${
                          pianoSoundMode === m.id
                            ? 'bg-violet-600 text-white shadow-xs'
                            : 'text-slate-600 hover:bg-white'
                        }`}
                      >
                        {m.labelAr}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handlePlayPiano3DMelody}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-black text-xs transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>اعزف لحن تجريبي 🎵</span>
                  </button>
                </div>

                <p className="text-[11px] font-bold text-slate-700 bg-sky-50 px-3 py-1.5 rounded-xl text-center">
                  {pianoStatusAr}
                </p>

                {isDjPianoStage && (
                  <div className="flex items-center gap-3 bg-cyan-50/80 border border-cyan-200 px-3 py-2 rounded-xl">
                    <span className="text-[11px] font-black text-cyan-800 shrink-0">
                      🎛️ مقبض A0 ({pianoDjShift >= 0 ? `+${pianoDjShift}` : pianoDjShift}Hz)
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1023}
                      value={pianoDjKnob}
                      onChange={(e) => handlePianoDjKnobChange(Number(e.target.value))}
                      className="flex-1 accent-cyan-500 cursor-pointer h-2"
                    />
                  </div>
                )}

                <div className="grid grid-cols-4 gap-2">
                  {PIANO_NOTES_3D.map((note) => (
                    <button
                      key={note.idx}
                      type="button"
                      onClick={() => handlePiano3DKey(note.idx)}
                      className={`py-3 px-2 rounded-xl text-white font-black text-xs shadow-sm transition-all ${
                        note.btnCls
                      } ${pianoActiveIdx === note.idx ? 'scale-95 ring-2 ring-amber-300' : ''}`}
                    >
                      <div>{note.labelAr}</div>
                      <div className="text-[10px] font-mono opacity-90" dir="ltr">
                        {Math.max(80, Math.round(note.freq * activePianoMode3D.mult + pianoDjShift))} Hz
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : activeProject === 'ultrasonic' ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
                <span className="text-xs font-bold text-slate-700">
                  مسافة العائق أمام الحساس: <span className="text-amber-700 font-mono font-black">{distanceCm} سم</span>
                </span>
                <input
                  type="range"
                  min={5}
                  max={150}
                  value={distanceCm}
                  onChange={(e) => handleDistanceChange(Number(e.target.value))}
                  className="w-full sm:flex-1 accent-amber-500 cursor-pointer h-2"
                />
              </div>
            ) : activeProject === 'servo' ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
                <span className="text-xs font-bold text-slate-700">
                  زاوية دوران السيرفو: <span className="text-purple-700 font-mono font-black">{servoAngleDeg}°</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={180}
                  value={servoAngleDeg}
                  onChange={(e) => handleServoChange(Number(e.target.value))}
                  className="w-full sm:flex-1 accent-purple-500 cursor-pointer h-2"
                />
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
                <span className="text-xs font-bold text-slate-700">
                  سرعة مروحة المحرك (PWM): <span className="text-emerald-700 font-mono font-black">{motorSpeedPwm} / 255</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={255}
                  value={motorSpeedPwm}
                  onChange={(e) => handleMotorSpeedChange(Number(e.target.value))}
                  className="w-full sm:flex-1 accent-emerald-500 cursor-pointer h-2"
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom: Assembly Guide & Wiring Inspector */}
        <div className="bg-slate-50/80 rounded-3xl p-4 sm:p-5 border border-slate-200/80 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 gap-2">
              <div className="flex items-center gap-2.5">
                <CharacterAvatar character="sparky" size="sm" />
                <div>
                  <span className="text-xs text-amber-700 font-bold block">المهندس سباركي</span>
                  <h4 className="font-black text-slate-900 text-base">خطوات تركيب مشروعك</h4>
                </div>
              </div>
              {(activeProject === 'reaction' || activeProject === 'memory' || activeProject === 'piano') && (
                <SpeakButton
                  text={`${activeStepDetail.titleAr}. ${activeStepDetail.instructionAr}. ${activeStepDetail.sparkyTipAr}`}
                  labelAr="اسمع الشرح"
                />
              )}
            </div>

            {/* Current Step Wiring Details */}
            {activeProject === 'reaction' || activeProject === 'memory' || activeProject === 'piano' ? (
              <div className="space-y-3">
                {/* Clickable Step Navigator Chips (0..6) */}
                <div className="flex flex-wrap items-center gap-1.5 bg-white p-2 rounded-2xl border border-slate-200">
                  <span className="text-[11px] font-black text-slate-500 ml-1">المراحل:</span>
                  {activeAssemblySteps.map((s) => (
                    <button
                      key={s.step}
                      onClick={() => handleSelectStep(s.step)}
                      title={s.titleAr}
                      className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                        currentStep === s.step
                          ? 'bg-[#30A89A] text-white shadow-sm'
                          : s.step < currentStep
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {s.step === 6 ? 'الكل ✓' : `${s.step}`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-800 border border-amber-300">
                    {activeStepDetail.componentAr}
                  </span>
                  <span className="text-xs font-black text-slate-500">
                    خطوة {currentStep} / 6
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900">{activeStepDetail.titleAr}</h3>

                {/* Simple Wiring Summary */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-bold">نوصلها من:</span>
                    <span className="font-mono font-black text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md">
                      {activeStepDetail.fromPin}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-bold">إلى مكانها:</span>
                    <span className="font-bold text-slate-800 text-[11px] text-left">
                      {activeStepDetail.toLocation}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-slate-100">
                    <span className="text-slate-500 font-bold">لون السلك:</span>
                    <span className="font-black text-slate-900">{activeStepDetail.wireColor}</span>
                  </div>
                </div>

                {/* Matching Arduino Code Line for This Step */}
                <div className="rounded-2xl bg-white border border-indigo-200/80 p-3 space-y-1.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-700">
                    <Code2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>السطر المقابل في كود الآردوينو:</span>
                  </div>
                  <pre
                    className="font-mono text-[11px] sm:text-xs text-slate-900 font-semibold leading-relaxed whitespace-pre-wrap select-text bg-slate-50 p-2 rounded-xl border border-slate-200/80"
                    dir="ltr"
                  >
                    {activeStepDetail.codeLine}
                  </pre>
                </div>

                {/* Step Instructions */}
                <div className="text-sm text-slate-700 leading-relaxed bg-white p-3.5 rounded-2xl border border-slate-200">
                  {activeStepDetail.instructionAr}
                </div>

                {/* Sparky Tip */}
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
                  <div className="flex items-center gap-1.5 font-black text-amber-800">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>تلميح سباركي:</span>
                  </div>
                  <p className="text-xs leading-relaxed text-amber-900">{activeStepDetail.sparkyTipAr}</p>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-black text-slate-900 text-sm">كيف يعمل هذا المشروع؟</h4>
                  <SpeakButton
                    text={
                      activeProject === 'ultrasonic'
                        ? 'يرسل حساس المسافة موجات صوتية لا نراها ويحسب الوقت حتى ترتد ليعرف المسافة بالسنتيمتر.'
                        : activeProject === 'servo'
                        ? 'يتحكم الآردوينو في ذراع المحرك الدوار لتتحرك إلى الزاوية التي نختارها من صفر إلى مئة وثمانين درجة.'
                        : 'يرسل الآردوينو طاقة متدرجة لتشغيل المروحة أو العجلة بسرعة خفيفة أو سريعة.'
                    }
                    labelAr="اسمع الشرح"
                  />
                </div>
                <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                  {activeProject === 'ultrasonic'
                    ? 'يرسل الحساس موجات صوتية ثم يقيس متى تعود ليعرف المسافة بدقة!'
                    : activeProject === 'servo'
                    ? 'نرسل إشارة ذكية لذراع المحرك لتدور بالزاوية التي نحددها لها.'
                    : 'يتحكم الآردوينو في سرعة دوران المحرك خطوة بخطوة.'}
                </p>
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900">
                  <span className="font-bold block mb-1">التوصيلات الأساسية:</span>
                  <span className="font-mono text-xs">
                    {activeProject === 'ultrasonic'
                      ? 'Trig -> D11 | Echo -> D12 | 5V & GND'
                      : activeProject === 'servo'
                      ? 'Signal -> D9 | 5V & GND'
                      : 'PWM -> D6 | 5V & GND'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Stepper Navigation Controls */}
          {(activeProject === 'reaction' || activeProject === 'memory' || activeProject === 'piano') && (
            <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-slate-200">
              <button
                onClick={handlePrevStep}
                disabled={currentStep === 0}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-700 border border-slate-200 text-xs sm:text-sm font-bold transition-all min-h-[44px]"
              >
                <ChevronRight className="w-4 h-4 shrink-0" />
                <span>الخطوة السابقة</span>
              </button>

              <button
                onClick={handleNextStep}
                disabled={currentStep === activeAssemblySteps.length - 1}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#30A89A] hover:bg-[#279185] disabled:opacity-40 text-white text-xs sm:text-sm font-black shadow-teal-glow transition-all min-h-[44px]"
              >
                <span>أضف القطعة التالية</span>
                <ChevronLeft className="w-4 h-4 shrink-0" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
