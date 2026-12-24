import { LessonDetail } from '../../types/curriculum';
import { PresentationSlide } from './types';

/**
 * Builds an ordered PowerPoint-style slide deck for any lesson (Weeks 1-24),
 * cleanly divided into two halves:
 *   Part 1 ('lesson'): Presenting the lesson, concepts, components, step-by-step wiring diagram, code, & test/troubleshooting.
 *   Part 2 ('quiz'):   Interactive slide-by-slide exam with cover, one question per slide, and results.
 */
export function buildLessonSlides(lesson: LessonDetail): PresentationSlide[] {
  const conceptSections = lesson.theory.sections.slice(0, 2);
  const conceptSlides: PresentationSlide[] =
    conceptSections.length > 1
      ? conceptSections.map((sec, idx): PresentationSlide => ({
          id: `concepts-${idx}`,
          part: 'lesson',
          kind: 'concepts',
          sectionIndex: idx,
          titleAr: sec.headingAr,
          shortLabelAr: `المفهوم ${idx + 1}`,
        }))
      : [
          {
            id: 'concepts-0',
            part: 'lesson',
            kind: 'concepts',
            sectionIndex: 0,
            titleAr: 'المفهوم الأساسي',
            shortLabelAr: 'المفهوم',
          },
        ];

  const lessonSlides: PresentationSlide[] = [
    {
      id: 'cover',
      part: 'lesson',
      kind: 'cover',
      titleAr: lesson.missionNameAr,
      shortLabelAr: 'ماذا سنتعلّم؟',
    },
    {
      id: 'idea',
      part: 'lesson',
      kind: 'idea',
      titleAr: 'فكرة المشروع والمشكلة',
      shortLabelAr: 'فكرة المشروع',
    },
    ...conceptSlides,
    {
      id: 'interactive-concept',
      part: 'lesson',
      kind: 'interactive-concept',
      titleAr:
        lesson.week === 5
          ? 'جرّب مظلة المطر الذكية'
          : lesson.week === 4
          ? 'جرّب العزف على البيانو'
          : lesson.week === 3
          ? 'جرّب حلقة التكرار (for loop)'
          : lesson.week <= 2
          ? 'تجربة الفكرة تفاعلياً'
          : 'كيف يعمل المشروع؟',
      shortLabelAr:
        lesson.week === 5
          ? 'جرّب المظلة'
          : lesson.week === 4
          ? 'جرّب البيانو'
          : lesson.week === 3
          ? 'تجربة الحلقات'
          : lesson.week <= 2
          ? 'تجربة الفكرة'
          : 'آلية العمل',
    },
    {
      id: 'components',
      part: 'lesson',
      kind: 'components',
      titleAr: 'المكونات المطلوبة',
      shortLabelAr: 'المكونات',
    },
    {
      id: 'wiring',
      part: 'lesson',
      kind: 'wiring',
      titleAr: 'التركيب خطوة بخطوة',
      shortLabelAr: 'التركيب',
    },
    {
      id: 'code',
      part: 'lesson',
      kind: 'code',
      titleAr: 'كود Arduino والتحميل',
      shortLabelAr: 'الكود',
    },
    {
      id: 'test-troubleshoot',
      part: 'lesson',
      kind: 'test-troubleshoot',
      titleAr: 'جرّب وتحقق • حل المشاكل • تحدّي',
      shortLabelAr: 'التحقق والتحدّي',
    },
  ];

  const quizSlides: PresentationSlide[] =
    lesson.quiz.length > 0
      ? [
          {
            id: 'quiz-intro',
            part: 'quiz',
            kind: 'quiz-intro',
            titleAr: 'الاختبار التفاعلي',
            shortLabelAr: 'بداية الاختبار',
          },
          ...lesson.quiz.map((q, index): PresentationSlide => ({
            id: `quiz-q-${q.id}-${index}`,
            part: 'quiz',
            kind: 'quiz-question',
            titleAr: q.level ? `المستوى ${q.level} • السؤال ${index + 1}` : `السؤال ${index + 1}`,
            shortLabelAr: q.level ? `م${q.level} • سؤال ${index + 1}` : `سؤال ${index + 1}`,
            questionIndex: index,
            question: q,
          })),
          {
            id: 'quiz-results',
            part: 'quiz',
            kind: 'quiz-results',
            titleAr: 'نتيجة الاختبار',
            shortLabelAr: 'النتيجة النهائية',
          },
        ]
      : [];

  return [...lessonSlides, ...quizSlides];
}
