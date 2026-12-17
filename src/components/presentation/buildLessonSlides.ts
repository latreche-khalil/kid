import { LessonDetail } from '../../types/curriculum';
import { PresentationSlide } from './types';

/**
 * Builds an ordered PowerPoint-style slide deck for any lesson (Weeks 1-24),
 * cleanly divided into two halves:
 *   Part 1 ('lesson'): Presenting the lesson, project idea, concepts, hardware, 3D lab & code.
 *   Part 2 ('quiz'):   Interactive slide-by-slide exam with cover, one question per slide, and results.
 */
export function buildLessonSlides(lesson: LessonDetail): PresentationSlide[] {
  const lessonSlides: PresentationSlide[] = [
    {
      id: 'cover',
      part: 'lesson',
      kind: 'cover',
      titleAr: lesson.missionNameAr,
      shortLabelAr: 'الغلاف والأهداف',
    },
    {
      id: 'idea',
      part: 'lesson',
      kind: 'idea',
      titleAr: 'فكرة المشروع والمشكلة',
      shortLabelAr: 'فكرة المشروع',
    },
    {
      id: 'concepts',
      part: 'lesson',
      kind: 'concepts',
      titleAr: 'المفاهيم الأساسية',
      shortLabelAr: 'المفاهيم',
    },
    {
      id: 'interactive-concept',
      part: 'lesson',
      kind: 'interactive-concept',
      titleAr:
        lesson.week === 3
          ? 'جرّب العزف على البيانو 🎹'
          : lesson.week <= 2
          ? 'تجربة الفكرة تفاعلياً'
          : 'كيف يعمل المشروع؟',
      shortLabelAr:
        lesson.week === 3
          ? 'جرّب البيانو 🎹'
          : lesson.week <= 2
          ? 'تجربة الفكرة'
          : 'آلية العمل',
    },
    {
      id: 'components',
      part: 'lesson',
      kind: 'components',
      titleAr: 'القطع والمكونات المطلوبة',
      shortLabelAr: 'القطع',
    },
    {
      id: 'wiring',
      part: 'lesson',
      kind: 'wiring',
      titleAr: 'خطوات التوصيل على اللوحة',
      shortLabelAr: 'التوصيل',
    },
    {
      id: 'lab-3d',
      part: 'lesson',
      kind: 'lab-3d',
      titleAr: 'المختبر ثلاثي الأبعاد (3D)',
      shortLabelAr: 'المختبر 3D',
    },
    {
      id: 'code',
      part: 'lesson',
      kind: 'code',
      titleAr: 'كود المشروع والمحاكي',
      shortLabelAr: 'الكود والتشغيل',
    },
  ];

  const quizSlides: PresentationSlide[] = [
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
      titleAr: `السؤال ${index + 1}`,
      shortLabelAr: `سؤال ${index + 1}`,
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
  ];

  return [...lessonSlides, ...quizSlides];
}
