# Staging: where to work and how it gets published

## Branches

- `main` is the live site. Vercel deploys it to https://www.wiggelruhm.org within a few
  minutes of every merge. Nothing is committed or pushed to `main` directly. It changes only
  through the launch steps below, when the owner asks to go live.
- Redesign work lives on three staging branches. Each has a permanent link that always shows
  the latest push to that branch:

  | Branch      | Link                                                              |
  | ----------- | ----------------------------------------------------------------- |
  | `staging-1` | https://wiggelruhm-git-staging-1-jacob-byers-projects.vercel.app |
  | `staging-2` | https://wiggelruhm-git-staging-2-jacob-byers-projects.vercel.app |
  | `staging-3` | https://wiggelruhm-git-staging-3-jacob-byers-projects.vercel.app |

  Use `staging-1` for the redesign. The other two are for trying an alternative direction
  side by side, or for keeping a known-good copy while the first keeps moving.
- Commit in small steps with plain messages and push after each, so the link stays current.
  Do not create other long-lived branches.
- You do all of this for the person. They never run Git or open GitHub; describe it in the
  words in `working-with-the-owner.md`.
- The links open for anyone who has them, with no login, and are not indexed by search
  engines. The person does not need a Vercel account. Do not put anything on staging that
  should stay private.
- All three links are registered with Sanity, so the Studio works at `/studio` on each, and
  the Studio's Presentation preview stays on that link (`lib/site-url.ts`).

## Staging uses the live content

Every staging link reads the production Sanity dataset, the same one as the live site. This
is deliberate: the redesign changes looks, not content, and staging shows the real pages.
There is no staging dataset; do not create one.

- **Publishing in the Studio publishes to the live site**, whichever link the Studio was
  opened from. Treat every Publish as live.
- **Schema changes are additive only.** The live site keeps running the old code against the
  same content until the redesign merges. Never rename or remove a field or block type, and
  never change what an existing value means.
- A new block type placed on a live page is skipped by the live site until the redesign
  merges, and shows on staging. That is safe.
- A new option on an existing block is ignored by the live site until the merge. Also safe.
- Editing existing content changes the live site when published. Content meant only for the
  new design stays an unpublished draft, viewed through Presentation on the staging link.
- A newly published page is live at its URL at once. Keep new pages as drafts until launch.
- Never delete documents or assets as part of redesign work.

## Going live

The owner launches the site himself. He decides when; you do it. No one else needs to
approve. That makes the checks below the only safety net, so do every one.

1. **Hear it clearly.** Go live only on an explicit request ("make it live", "launch it").
   "This looks great" is not one. If unsure, ask.
2. **Finish first.** `qa-and-simplicity.md` complete, the closing gallery review answered
   (`design-gallery-registry.md`), and nothing from the mockup tables left undecided.
3. **Bring the staging branch up to date with `main`**, then run
   `pnpm lint && pnpm test && pnpm build` again. Do not go live on a failing check.
4. **Tell him what will happen and get a yes.** In plain words: which pages and sections
   change, any page whose address changes, which drafts get published, and anything from
   his design that is not included. Then: "This replaces the live site for every visitor
   within a few minutes. If something is wrong I can put the old site back in a few
   minutes. Shall I go live now?" Wait for the yes.
5. **Go live.** Open a pull request from the staging branch to `main` with that summary as
   its description, and squash-merge it (`gh api`, never a direct push).
6. **Check the live site** once Vercel has deployed: the home page, an ordinary page, an
   event, `/studio`, `/sitemap.xml`, and a `.md` twin. Look at them, not only status codes.
7. **Publish the launch drafts** with him in the Studio, then look at those pages live.
8. **Bring the other staging branches up to date** with `main`.
9. **Tell him it is live**, what you checked, and anything that still needs attention. Write
   a short summary he can send Jacob, so Jacob knows what changed.

## Undoing a launch

If the live site is broken after a launch and a quick fix is not obvious, put the old site
back first and fix on staging afterwards: revert the launch commit on a branch, open a pull
request to `main`, merge it, and confirm the old site is back. Tell the owner what happened
and what you are doing. Content published in the Studio is not undone by this; restore it
from the document's history in the Studio.
