# Database deployment configuration

Configure MONGODB_URI in the process environment before deploying. Database credentials previously committed here must be rotated with the provider. The connection fails before dialing when configuration is missing; provider error details are not logged. No production credentials are tested by CI.

Run `npm ci`, `node --test test/db.test.cjs` and the isolated integration checks against a non-production database. This change does not fix all legacy application authentication or dependency issues.
