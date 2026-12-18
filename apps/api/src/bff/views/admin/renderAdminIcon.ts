/**
 * Renders a trusted SVG string exported by the pinned Lucide Static icon set.
 * The orders UI currently uses these icons decoratively beside visible labels.
 */
export function renderAdminIcon(svg: string): string {
  return svg.replace(/<svg(?=\\s|>)/, '<svg aria-hidden="true" focusable="false"');
}
