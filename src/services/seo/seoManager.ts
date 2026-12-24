import { LessonSummary } from '../../types/curriculum';

const SITE_URL = 'https://young-innovators.app';
const SITE_NAME = 'المبتكرون الصغار | Young Innovators';

interface SeoPayload {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: Record<string, unknown>;
}

function setMetaTag(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  if (typeof document === 'undefined') return;
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setDynamicJsonLd(data?: Record<string, unknown>) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('dynamic-seo-jsonld');
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = 'dynamic-seo-jsonld';
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function applySeo(payload: SeoPayload) {
  if (typeof document === 'undefined') return;
  const fullUrl = `${SITE_URL}${payload.canonicalPath}`;

  document.title = payload.title;
  setCanonical(fullUrl);

  setMetaTag('meta[name="description"]', 'name', 'description', payload.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', payload.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', payload.description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', fullUrl);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', payload.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', payload.description);

  setDynamicJsonLd(payload.jsonLd);
}

export function applyHomeSeo() {
  applySeo({
    title: 'المبتكرون الصغار — تعلّم البرمجة والآردوينو للأطفال بشرائح تفاعلية',
    description:
      'منصة تعليمية عربية تفاعلية للأطفال (8–14 سنة) لتعلّم البرمجة والإلكترونيات ومشاريع Arduino UNO عبر 24 حصة بنظام الشرائح مع مخططات توصيل هندسية ومحرّر أكواد واختبارات فورية.',
    canonicalPath: '/',
  });
}

export function applyLessonsMapSeo() {
  applySeo({
    title: `منهج الـ 24 حصة (6 أشهر برمجة وآردوينو للأطفال) — ${SITE_NAME}`,
    description:
      'استعرض منهج المبتكرون الصغار الكامل: 6 أشهر و24 حصة تقديمية تفاعلية لتعليم الأطفال البرمجة والآردوينو من تحدّي السرعة والذاكرة وبيانو الـ DJ حتى الروبوتات والذكاء الاصطناعي.',
    canonicalPath: '/?page=lessons',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'الحصص التعليمية (24)', item: `${SITE_URL}/?page=lessons` },
      ],
    },
  });
}

export function applyProgramSeo() {
  applySeo({
    title: `البرنامج التعليمي (مسار 6 أشهر Arduino UNO للأطفال) — ${SITE_NAME}`,
    description:
      'استكشف خارطة رحلة الطفل التعليمية خلال 6 أشهر: 6 مراحل عملية من أساسيات الإلكترونيات والبرمجة إلى الروبوتات ومشاريع الذكاء الاصطناعي.',
    canonicalPath: '/?page=program',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'البرنامج التعليمي (6 أشهر)', item: `${SITE_URL}/?page=program` },
      ],
    },
  });
}

export function applyProjectsSeo() {
  applySeo({
    title: `معرض المشاريع النهائية (مشاريع Arduino UNO للأطفال) — ${SITE_NAME}`,
    description:
      'شاهد المشاريع الحقيقية التي يبنيها الأطفال: بيانو الـ DJ الذكي، تحدّي الأسرع، إشارة المرور، رادار المسافة Ultrasonic، روبوت تجنّب العقبات، والبيت الذكي.',
    canonicalPath: '/?page=projects',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'معرض المشاريع', item: `${SITE_URL}/?page=projects` },
      ],
    },
  });
}

export function applyComponentsSeo() {
  applySeo({
    title: `مكتبة المكونات الإلكترونية (مرجع Arduino UNO للأطفال) — ${SITE_NAME}`,
    description:
      'دليل بصري مبسّط لأهم المكونات الإلكترونية: Arduino UNO، Breadboard، LED، المقاومة 220Ω، الأزرار، البازر، المقاومة المتغيرة، وحساسات Ultrasonic وLDR.',
    canonicalPath: '/?page=components',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'مكتبة المكونات', item: `${SITE_URL}/?page=components` },
      ],
    },
  });
}

export function applyLessonSeo(lesson: LessonSummary, part: 'lesson' | 'quiz') {
  const partLabel = part === 'quiz' ? 'الاختبار التفاعلي' : 'عرض الشرح';
  const title = `الحصة ${lesson.week}: ${lesson.missionNameAr} (${partLabel}) — ${SITE_NAME}`;
  const description = `${lesson.titleAr}. ${lesson.storySnippetAr} — تعلّم مع شرائح تفاعلية ومخطط توصيل واضح ومحرّر كود Arduino C++ واختبار فوري.`;
  const canonicalPath = `/?lesson=${lesson.week}`;

  applySeo({
    title,
    description,
    canonicalPath,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LearningResource',
          name: `الحصة ${lesson.week}: ${lesson.missionNameAr}`,
          alternateName: lesson.missionNameEn,
          description: lesson.storySnippetAr,
          inLanguage: 'ar',
          educationalLevel: 'beginner',
          learningResourceType: ['Presentation', 'Interactive Simulation', 'Quiz'],
          teaches: lesson.conceptsAr,
          url: `${SITE_URL}${canonicalPath}`,
          isPartOf: {
            '@type': 'Course',
            name: 'منهج المبتكرون الصغار — 6 أشهر برمجة وآردوينو للأطفال',
            url: `${SITE_URL}/`,
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'الحصص التعليمية', item: `${SITE_URL}/?page=lessons` },
            {
              '@type': 'ListItem',
              position: 3,
              name: `الحصة ${lesson.week}: ${lesson.missionNameAr}`,
              item: `${SITE_URL}${canonicalPath}`,
            },
          ],
        },
      ],
    },
  });
}
