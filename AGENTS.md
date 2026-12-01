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
- Design source only: no backend, auth, payments, analytics, or persistence — milestone scope is visual/UX.
- Design tokens and typography utilities live in src/styles.css; components use semantic tokens and `tone-*` utilities, never raw colours.
- Navigation and holding-page copy live in src/lib/site.ts; unbuilt sections render via src/routes/$section.tsx until each gets its own route file.
- Completed editorial pages use dedicated static routes and explicit shared-shell links; this lets the remaining holding pages stay intact.
- Verified House heritage facts live in src/lib/house.ts with focused tests, keeping the family trade date separate from the unknown house founding year.
- Never add public purchase controls (cart, add to cart, buy now, checkout); src/test/no-commerce.test.ts guards this.

- Piece detail uses optional discriminated specifications and independent price/access/image approval gates; this keeps unknown data absent and commercial readiness separate from publication.
- Piece gallery uses existing Button controls and Radix dialog primitives with semantic tokens; this provides keyboard navigation and managed lightbox focus without changing legacy UI.
