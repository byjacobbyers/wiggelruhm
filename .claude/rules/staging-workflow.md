# Staging: where to work and how it gets published

## Branches

- `main` is the live site. Vercel deploys it to https://www.wiggelruhm.org on every merge.
  Nobody commits to `main` directly, and only Jacob merges into it.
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

## Launch

When the person says the redesign is ready:

1. Finish `qa-and-simplicity.md` and the closing gallery review.
2. Bring the branch up to date with `main`.
3. List for Jacob: new and changed sections, any redirects, drafts to publish at launch, and
   anything in the mockup that was deliberately not matched.
4. Open the pull request to `main` if asked. Jacob reviews and squash-merges; drafts are
   published right after.
