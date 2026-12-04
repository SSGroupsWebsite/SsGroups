import { Fragment } from "react";
import { visibleSections } from "@/lib/content/layout";

// Colours at the edges of sections, used by the curved gold dividers.
export const DARK = "var(--color-navy-950)";
export const DARK_2 = "var(--color-navy-900)";
export const LIGHT = "#f8fafc";
export const WHITE = "#ffffff";

/**
 * The sections of one page, in the order chosen in the admin panel.
 *
 * blocks[id] = {
 *   show   - false when the section has nothing to show,
 *   top    - colour of its top edge,
 *   bottom - colour of its bottom edge,
 *   wave   - true when it already ends with a curve,
 *   render({ topColor, nextColor, afterWave, prevId })
 * }
 */
export function stack(page, saved, blocks) {
  const list = visibleSections(page, saved)
    .map((id) => ({ id, ...blocks[id] }))
    .filter((b) => b.render && b.show !== false);

  return {
    ids: new Set(list.map((b) => b.id)),
    // Colour the top banner's curve should lead into.
    firstTop: list[0]?.top || DARK,
    nodes: list.map((b, i) => (
      <Fragment key={b.id}>
        {b.render({
          topColor: list[i - 1]?.bottom || DARK,
          nextColor: list[i + 1]?.top || DARK,
          afterWave: Boolean(list[i - 1]?.wave),
          prevId: list[i - 1]?.id,
        })}
      </Fragment>
    )),
  };
}
