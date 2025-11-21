# Amrutam Backend — Scaffold

This repository is an implementation scaffold for the **Senior Backend Engineer - Amrutam** assignment.
The original assignment PDF (uploaded by you) is included at:

`/mnt/data/Senior Backend Engineer - Amrutam ( Assignment).pdf`

Refer to that for evaluation criteria and requirements. This scaffold provides:

- Express.js app (modular)
- PostgreSQL schema and migration helper
- Redis integration for caching & idempotency
- Basic idempotency and booking flow implementation
- Docker Compose for local testing
- OpenAPI spec, architecture doc, security checklist
- CI workflow

## Quickstart (local)
1. Copy `.env.example` to `.env` and edit if needed.
2. Start services with `docker-compose up --build`.
3. In another shell, run migrations: `docker exec -it <app_container> node src/tools/migrate.js`
4. Start app in dev: `npm run dev`

## Notes
This scaffold is intentionally minimal but production-minded. Replace any scaffold markers (like dummy auth) with real implementations before production.

