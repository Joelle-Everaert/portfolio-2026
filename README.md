# Portfolio 2026

My personal portfolio: a one-page site with my projects, experience and contact details.

Live at [joelle-everaert.com](https://joelle-everaert.com).

## Stack

- **[Astro 7](https://astro.build)**: the page is static HTML, with JavaScript only where it is needed
- **[React 19](https://react.dev)**: the interactive parts (header, section rail, project list)
- **[TypeScript](https://www.typescriptlang.org)**
- **[Tailwind CSS 4](https://tailwindcss.com)**: design tokens defined in `src/styles/global.css`
- **[shadcn/ui](https://ui.shadcn.com)** and **[Lucide](https://lucide.dev)**: UI primitives and icons
- **ESLint, Prettier and `astro check`**: linting, formatting and type checking

## Getting started

Requires Node.js 22.12 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

The site runs on [localhost:2205](http://localhost:2205).

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `pnpm dev`          | Start the dev server                  |
| `pnpm build`        | Build the site into `dist/`           |
| `pnpm preview`      | Preview the production build          |
| `pnpm lint`         | Run ESLint                            |
| `pnpm format`       | Format the code with Prettier         |
| `pnpm format:check` | Check the formatting                  |
| `pnpm check`        | Type-check Astro and TypeScript files |

## Project structure

```
src/
├── assets/       Images, optimised at build time
├── components/   Page sections (.astro) and interactive parts (.tsx)
│   └── ui/       shadcn/ui primitives
├── hooks/        React hooks
├── layouts/      HTML shell, metadata, scroll animations
├── lib/          Content (projects, experience, contact) and helpers
├── pages/        Routes
└── styles/       Tailwind theme and global styles
```

To update the content, edit the files in `src/lib`: the projects are in `projects.ts` and the experience in `experience.ts`.

## How I work

1. **Small tickets in [Linear](https://linear.app).** I split the site into `JO-*` tickets, roughly one per section, then one each for animations, accessibility and SEO. The ticket numbers are in the commit messages.
2. **Build, then refine.** I get a section working first, then adjust its layout, spacing and motion in follow-up commits.
3. **Remove what doesn't help.** The skills section, for example, was built, reworked and finally dropped.
4. **Check before shipping.** `pnpm lint`, `pnpm format:check` and `pnpm check` have to pass.

## Vibe coding, with guardrails

I built this site with [Claude Code](https://claude.com/claude-code), an AI coding agent. I describe what I want, it writes code, and I review the result and iterate. The direction, the design choices and the final say are mine.

The rules the agent follows are versioned in [`CLAUDE.md`](./CLAUDE.md):

- **Reuse first**: use existing components and theme tokens before adding new ones or arbitrary values.
- **Readable code**: comment only what the code cannot explain itself.
- **No unsupervised Git**: never commit or push without my explicit permission.
- **Same checks for everyone**: linting, formatting and types apply to AI-written code too.

### Skills

Skills are reusable instructions that Claude Code runs as slash commands. These are the ones I use every day at work, to take a ticket from start to pull request:

| Skill      | What it does                                                                                    |
| ---------- | ----------------------------------------------------------------------------------------------- |
| `/start`   | Picks up a Linear ticket: creates the branch, gathers the context and implements the change     |
| `/review`  | Reviews the branch from several angles (bugs, reuse, simplicity, scope...) and fixes the issues |
| `/publish` | Commits, pushes and opens the pull request                                                      |
| `/deliver` | Chains the three steps above, up to a draft pull request                                        |

Decisions about product behaviour or scope come back to me: the review asks instead of guessing.
