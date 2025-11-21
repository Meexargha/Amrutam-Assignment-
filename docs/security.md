# Security Checklist & Threat Model

- Parameterized queries only (pg parameterization)
- Rate limit endpoints, lock account after repeated failed attempts
- MFA for critical operations
- RBAC middleware for sensitive admin routes
- Encrypt PII in DB (application-side encryption)
- Audit logs for all state changes (immutable)
- Dependency scanning with `npm audit` and Dependabot
- Secrets in environment variables or secret manager (Vault/AWS Secrets Manager)
- Regular key rotation (JWT secret, DB credentials)
