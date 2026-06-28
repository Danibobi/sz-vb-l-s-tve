# Production privacy checklist

The site must not be launched until every item below is complete.

- Replace the controller name and address placeholders in `app/privacy-policy/page.jsx`.
- Obtain Hungarian legal review of both policy pages.
- Attach a Neon Postgres database in Vercel and run `database/consent_events.sql`.
- Set `DATABASE_URL` and a random `CONSENT_LOG_SECRET` of at least 32 characters.
- Sign and retain the applicable Vercel and Neon data-processing agreements.
- Confirm Vercel security-log retention is configured to no more than 30 days.
- Update the cookie policy and consent version before adding any analytics, marketing, or optional functional technology.

