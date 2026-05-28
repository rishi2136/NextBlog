<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of your project. PostHog client-side analytics has been added to the NextBlog developer events platform. The integration includes:

- **`instrumentation-client.ts`** — initializes PostHog on the client side using the Next.js 15.3+ instrumentation pattern, with a reverse proxy (`/ingest`) for reliable event delivery and exception capture enabled.
- **`next.config.ts`** — updated with reverse proxy rewrites routing `/ingest/*` to PostHog's ingestion endpoints, plus `skipTrailingSlashRedirect: true`.
- **`app/components/ExploreBtn.tsx`** — captures `explore_events_clicked` when the homepage CTA button is clicked.
- **`app/components/EventCard.tsx`** — converted to a client component and captures `event_card_clicked` with event metadata (title, slug, location, date) whenever a user clicks through to an event detail page.
- **`.env.local`** — PostHog project token and host set as environment variables.

| Event | Description | File |
|-------|-------------|------|
| `explore_events_clicked` | User clicks the "Explore Events" CTA button on the homepage | `app/components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks an event card to navigate to the event detail page (captures title, slug, location, date) | `app/components/EventCard.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics dashboard](/dashboard/1639051)
- [Explore Events button clicks](/insights/BAWoswJH)
- [Event card clicks](/insights/FHxmWKJm)
- [Most clicked events (by slug)](/insights/oy2cXW1e)
- [Unique users clicking event cards](/insights/sOUK0h60)
- [Homepage engagement overview](/insights/Npy3saB0)

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
