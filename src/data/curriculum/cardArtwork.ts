/**
 * Maps each lesson (Weeks 1-24) to cohesive real-world Academy & Arduino photography
 * (zero cartoon mismatch) and crisp short Arabic concept chips.
 */
export function getLessonCardImage(week: number, month: number): string {
  if (week === 1) return '/images/academy/hero.jpg';
  if (week === 2) return '/images/academy/lab.jpg';
  if (week === 3) return '/images/academy/stage-1.jpg';
  if (week === 4) return '/images/academy/proj-breadboard.jpg';
  if (week === 5) return '/images/academy/stage-2.jpg';

  const monthArtwork: Record<number, string> = {
    1: '/images/academy/hero.jpg',
    2: '/images/academy/lab.jpg',
    3: '/images/academy/proj-breadboard.jpg',
    4: '/images/academy/stage-2.jpg',
    5: '/images/academy/stage-3.jpg',
    6: '/images/academy/stage-4.jpg',
  };

  return monthArtwork[month] || '/images/academy/hero.jpg';
}

export function getShortConceptChips(conceptsAr: string[]): string[] {
  return conceptsAr.slice(0, 3).map((c) => {
    const cleaned = c
      .replace(/`/g, '')
      .replace(/\([^)]*\)/g, '')
      .trim();
    const words = cleaned.split(/\s+/).slice(0, 2).join(' ');
    return words || cleaned;
  });
}
