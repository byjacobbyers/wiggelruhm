# Staging: where to work and how it gets published

## Branches

- `main` is the live site. Vercel deploys it to https://www.wiggelruhm.org on every merge.
  `main` is locked on GitHub: nothing reaches it except a pull request that Jacob has
  approved. This does not stop the owner going live. It means going live is a request to
  Jacob, which you prepare.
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

The owner decides when the redesign is ready; Jacob approves and it goes live. When the
owner says it is ready, do all of this for him:

1. Finish `qa-and-simplicity.md` and the closing gallery review.
2. Bring the branch up to date with `main`.
3. List for Jacob: new and changed sections, any redirects, drafts to publish at launch, and
   anything in the mockup that was deliberately not matched.
4. Open the pull request from the staging branch to `main`, with that list as its
   description, and tell the owner: "I've sent everything to Jacob for a final check. Once
   he approves, the new design is live within a few minutes." Give him a two-line note to
   send Jacob with the pull request link.
5. After Jacob merges, publish the launch drafts with the owner, then check the live site
   together.
