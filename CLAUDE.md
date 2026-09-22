## Conventions

- Write code comments in English only, never in French.
- Only add a comment when the code cannot explain itself.
- Always reuse existing components (`src/components`, `src/components/ui` from shadcn) before creating new ones. Add missing UI primitives with `pnpm dlx shadcn@latest add <component>`.
- Use the theme tokens defined in `src/styles/global.css` (`ink`, `sand`, `amber`, `cream`, `text-h1`, `text-meta`, `max-w-shell`...) instead of arbitrary values.

## Checks

Run `pnpm lint`, `pnpm format:check` and `pnpm check` before shipping.

## Git

Never commit or push without explicit permission from the user, even when a task looks finished.

## Development

Never start the dev server yourself. When you need it running (for example to check a change in the browser), ask the user to start it with `pnpm dev`.

You may check whether it is running with `pnpm astro dev status`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
