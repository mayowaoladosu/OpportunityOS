# OpportunityOS

OpportunityOS is an open-source web application for discovering, qualifying,
and tracking scholarships, internships, fellowships, and challenge programs in
one workspace.

It combines:
- a public opportunity explorer backed by real listings
- a personalized dashboard and tracker
- a coach workflow that can use either a live AI agent or the built-in catalog engine

## What It Does

- Curates a live opportunity catalog with official apply links and verified deadline labels
- Lets authenticated users save opportunities and move them through a tracker pipeline
- Persists workspace state with Clerk, Neon, and Drizzle
- Applies per-user rate limiting to the coach API with Upstash Redis
- Supports a live AI coach integration through `DO_AGENT_ENDPOINT` and `DO_AGENT_API_KEY`

## Stack

- Next.js 16
- React 19
- TypeScript
- Clerk
- Neon Postgres
- Drizzle ORM
- Upstash Redis

## Getting Started

Install dependencies:

```bash
pnpm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Start the dev server:

```bash
pnpm dev
```

Run checks:

```bash
pnpm lint
pnpm build
```

## Environment Variables

See [.env.example](./.env.example).

Required for auth:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`

Required for persistence:
- `DATABASE_URL`

Required for rate limiting:
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

Optional for live AI:
- `DO_AGENT_ENDPOINT`
- `DO_AGENT_API_KEY`

If the AI credentials are not configured or are invalid, the coach falls back
to the internal catalog-ranking engine instead of failing the product flow.

## Database

Generate a migration:

```bash
pnpm db:generate
```

Push schema changes:

```bash
pnpm db:push
```

Open Drizzle Studio:

```bash
pnpm db:studio
```

## Open Source Notes

- Do not commit `.env`, `.env.local`, or any secret values.
- The repo is structured to run locally without requiring production deployment changes.
- Public product UI does not depend on vendor branding.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE).
