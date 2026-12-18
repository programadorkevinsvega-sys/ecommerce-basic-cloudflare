/**
 * Renders an SVG string exported by the pinned Lucide Static icon set.
 * Icons are decorative when used beside visible button or field labels.
 */
export function renderAdminIcon(svg: string): string {
  return svg.replace('<svg ', '<svg aria-hidden="true" focusable="false" ');
}
