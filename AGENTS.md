<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All offer copy lives in `src/lib/offers.ts`; pages read from it so the three offers never drift apart.
- Homepage expertise counters derive from the shared expertise facts in `src/lib/offers.ts` so counts stay aligned with the expertise strip.
- The three offer pages share one template (`src/components/offer/OfferPage.tsx`); change layout there, not per page, to keep them visually consistent.
- Brand styles (highlighter titles, pills, grain, squiggles) are defined as utilities in `src/styles.css`; components use those, never ad hoc colours.
- Decorative ribbons use `Squiggle`: page sections use side shapes (`sideKnot`, `sideRibbon`) flush to a left/right edge of an `overflow-hidden` section, because sections of the same colour blend and top/bottom exits would show as visible ends; corner shapes are only for boxes with visible edges (cards, hero under the header). Ribbons draw themselves when scrolled into view. Use the shared `page-ribbon` scale and `ribbon-section` gutters so decorations stay consistent and never obscure text.
- Page backgrounds get the banner texture (`paper-banner` on red-orange, `paper` grey texture blended on other colours); cards never carry it.
- Offer section alternation sets an explicit surface background and neutral paper texture on each section wrapper; do not use an inset-shadow tint, which masks the texture.
- Neutral paper textures use luminosity blending beneath the colour wash to preserve the surface hue; booking sections declare their own surface and texture rather than inheriting the page background.
- Reusable ribbon observers stay connected and reset drawing off-screen so animations replay in either scroll direction; same-page brand navigation explicitly scrolls to the top.
- Offer copy in `src/lib/offers.ts` uses a tiny markup rendered by `RichText` (`\n` line break, `**bold**`, leading `– `/`• ` bullets) so copy edits never need template changes.
- Render inline offer references through `OfferNames` and highlighted titles through `HlText` so names remain consistently emphasized without modifying the source copy.
- Contextual offer-card color overrides are presentation props, not changes to the shared offer facts, so a card can vary on one page without changing the others.
- Page squiggles use non-scaling strokes with a shared responsive CSS width so knots and ribbons stay equally thick regardless of SVG geometry; small card decorations retain their own scale.
- Use the extracted transparent frame asset for the About portrait, rather than a generated SVG approximation, to preserve the supplied decoration.
