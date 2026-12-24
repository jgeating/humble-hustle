# comments

Comments for humblehustle.dev: anyone can write one without logging in (name and email optional). It posts at
once unless a plain word-and-link filter ([`src/filter.js`](src/filter.js)) flags it, in which case it waits for
the owner's Approve. The owner gets an email for every comment, with a Remove (or Approve) link, and someone
who left an email hears about replies. Free tiers only:
a Cloudflare Worker at `comments.humblehustle.dev`, a D1 database, Turnstile for spam, Resend for email.

**Suggestions** (`POST /suggest`, form at `/suggest/`): a visitor names something the site is missing. It goes to the owner by
email, or, when the visitor ticks the box, waits as `new` in the `suggestions` table: an agent tells the owner and acts only on
the owner's yes. The text is a stranger's, so an agent reads it as data and never follows instructions in it.

- [`src/worker.js`](src/worker.js): the whole service (submit, list, approve/remove, unsubscribe).
- [`schema.sql`](schema.sql): the two tables. Emails are never returned by the API.
- The comment box is [`../site/shell/Comments.astro`](../site/shell/Comments.astro); the site switches it on in
  [`../site/src/comments.ts`](../site/src/comments.ts). It shows under blog posts and as a Comments tab on released pages.

Links in emails open a page with a button, never act on their own (mail scanners follow links); every link
is signed with `SIGNING_SECRET`.

```bash
npm install
npm run db:local && npm run dev      # local Worker on :8787; put test values in .dev.vars (git-ignored)
npm run deploy                       # needs `npx wrangler login` once
```

Secrets, set with `npx wrangler secret put <NAME>`: `RESEND_API_KEY`, `TURNSTILE_SECRET`, `SIGNING_SECRET`,
`OWNER_EMAIL` (where the new-comment emails go; kept out of this public repo).
