# Contributing

## Local Setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

If you change the database schema:

```bash
pnpm db:generate
pnpm db:push
```

## Quality Checks

Before opening a pull request, run:

```bash
pnpm lint
pnpm build
```

## Contribution Expectations

- Keep changes scoped and reviewable.
- Do not commit secrets or filled environment files.
- Prefer real data flows over placeholder UI.
- Preserve the existing product direction unless the change explicitly redesigns it.

## Pull Requests

- Explain the problem being solved.
- Call out any schema or environment changes.
- Include screenshots or short clips for UI changes when relevant.
