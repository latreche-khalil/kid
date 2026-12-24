import { QuizQuestion } from '../../types/curriculum';

export type SlidePart = 'lesson' | 'quiz';

export type SlideKind =
  | 'cover'
  | 'idea'
  | 'concepts'
  | 'interactive-concept'
  | 'components'
  | 'wiring'
  | 'code'
  | 'test-troubleshoot'
  | 'quiz-intro'
  | 'quiz-question'
  | 'quiz-results';

export interface PresentationSlide {
  id: string;
  part: SlidePart;
  kind: SlideKind;
  titleAr: string;
  shortLabelAr: string;
  sectionIndex?: number;
  questionIndex?: number;
  question?: QuizQuestion;
}
