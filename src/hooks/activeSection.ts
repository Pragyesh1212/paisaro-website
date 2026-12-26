export interface SectionPosition {
  id: string;
  top: number;
  scrollMarginTop: number;
}

/** Pick the last navigation section whose anchor has reached its landing line. */
export function findActiveSection(
  sections: readonly SectionPosition[],
  scrollY: number,
  viewportHeight = 0,
): string {
  if (scrollY < 16) return '';
  let active = '';
  let closest = -Infinity;
  for (const section of sections) {
    const landingLine = section.scrollMarginTop > 0 ? section.scrollMarginTop + 1 : viewportHeight * 0.25;
    if (section.top <= landingLine && section.top > closest) {
      active = section.id;
      closest = section.top;
    }
  }
  return active;
}
