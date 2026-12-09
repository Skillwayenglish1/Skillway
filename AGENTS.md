<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## GitHub Pages Deployment Notes

- Keep the `GITHUB_PAGES` conditional static-prerender configuration (including `CNAME` generation for `skillway.uz`) in `vite.config.ts` and the workflow in `.github/workflows/deploy-pages.yml` intact.
- Keep `basepath: import.meta.env.BASE_URL` in `src/router.tsx`.
- Use TanStack Router `<Link>` / `<SwLink>` for internal navigation, and prefix static `public/` asset URLs with `import.meta.env.BASE_URL`.
- Store static images needed on `skillway.uz` (GitHub Pages) as real files under `public/` rather than relying solely on Lovable `/__l5e/assets-v1/` `.asset.json` pointers.
