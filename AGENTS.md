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

## Application structure

- Keep the tutor's public profile as a single Russian-language home page with anchor-linked sections; serve site-owned media such as photos and fonts from committed files in `public/` with root-relative URLs so GitHub copies run independently.
- Keep TanStack file-based route modules under `src/routes/` with filenames matching their route IDs, so generated routing types and server endpoints stay in sync.
- Keep the tutor's homepage as the anchor-linked profile; publish audience-specific landing pages as separate routes with their own metadata, local imagery, shared contact CTA, cross-links, and sitemap entries so each search intent has a crawlable destination.
- Store long-form article copy as Markdown in `src/content/articles` and render it through the shared article page component so editorial text remains editable and consistently formatted.
- Initialize site-wide analytics in the root shell and explicitly report client-side route changes, because TanStack navigation does not reload the document.
