# Architecture Overview (2 pages)

## Goals
- Handle 100k daily consultations
- p95 latency: reads <200ms, writes <500ms
- Availability 99.95%
- Secure: encryption, MFA, RBAC
- Observability: metrics, traces, logs

## High-level design
- Single modular backend (Node.js/Express) with optional microservice split for heavy components (payments, analytics).
- PostgreSQL primary store; Redis for cache, locks, and rate-limiting.
- Async worker (BullMQ) for notifications and heavy tasks.
- Observability via OpenTelemetry -> Prometheus & Grafana.
- CI pipeline: GitHub Actions for tests, lint, build.

## Data flow: Booking
1. Client queries doctor availability.
2. Client requests booking with Idempotency-Key header.
3. Server begins SQL transaction, locks slot, inserts consultation, commits.
4. Worker sends notifications and writes audit log.

## Scalability
- Read replicas for Postgres, cache hot data in Redis.
- Partition consultations by time (monthly) and shard heavy tables if needed.
