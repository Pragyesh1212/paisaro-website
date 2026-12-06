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
    if (section.top <= Math.max(section.scrollMarginTop + 16, viewportHeight * 0.25) && section.top > closest) {
      active = section.id;
      closest = section.top;
    }
  }
  return active;
}
