# Production Hardening Checklist

- Move payment provider secrets, supplier secrets, and admin credentials into a real secret manager.
- Replace sandbox fallback mode with live provider flows only after webhook verification is tested end to end.
- Back the runtime order repository with live Supabase persistence in the deployed environment.
- Add background jobs for fulfillment retries, reconciliation sweeps, promo cleanup, and stale payment cleanup.
- Add provider-specific alerting for webhook failures, elevated payment failure rates, and supplier degradation.
- Add idempotency enforcement across order creation, payment initialization, webhook processing, and fulfillment dispatch.
- Rate-limit checkout, promo, auth, and support endpoints.
- Add fraud checks for duplicate account use, rapid retry loops, mismatched payment outcomes, and promo abuse.
- Add structured logging and tracing for each provider adapter and each supplier adapter.
- Configure CSP, HSTS, secure cookies, CSRF mitigation, and bot protection.
- Add image optimization and CDN caching for production media assets.
- Wire real Supabase auth flows and role-based access control for customer and admin sessions.
- Add automated tests for quote calculation, payment webhook normalization, supplier routing, and reconciliation state changes.
- Add database backups, migration rollback practice, and webhook replay tooling.
- Document live provider onboarding steps, callback URLs, and runbooks for payment and fulfillment incidents.
