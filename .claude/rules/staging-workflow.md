# Where to work and how it gets published

## Branches

- `main` is the live site. Vercel deploys it to https://www.wiggelruhm.org on every merge.
  Nobody commits to `main` directly, and only Jacob merges into it.
- Redesign work lives on the staging branches. Each has a permanent link that always shows
  the latest push to that branch:

  | Branch      | Link                                                              |
  | ----------- | ----------------------------------------------------------------- |
  | `staging-1` | https://wiggelruhm-git-staging-1-jacob-byers-projects.vercel.app |
  | `staging-2` | https://wiggelruhm-git-staging-2-jacob-byers-projects.vercel.app |
  | `staging-3` | https://wiggelruhm-git-staging-3-jacob-byers-projects.vercel.app |

  Use `staging-1` for the redesign. The other two are for trying an alternative direction
  side by side, or for holding a known-good copy while the first keeps moving.
- Commit to a staging branch in small steps with plain messages, and push after each step so
  the link stays current. Do not create other long-lived branches.
- A staging branch reaches `main` through a pull request that Jacob reviews and squash-merges.
  Open one only when the person asks. Before asking, bring the branch up to date with `main`.

## The staging links share the live content

The staging sites read the same Sanity dataset as the live site, so staging shows real
content. The Studio is at `/studio` on each staging link. This has consequences:

- Publishing in the Studio publishes to the live site, whichever link the Studio was opened
  from. Treat every Publish as live.
- Schema changes must be additive. The live site keeps running the old code against the same
  content until the redesign merges, so never rename or remove a field or block type, and
  never change what an existing value means.
- A new block type placed on a live page is ignored by the live site until the redesign
  merges: it shows on staging and is skipped on live. That is safe.
- Changing the content of an existing section changes the live site as soon as it is
  published. For content that should only appear with the new design, keep it as an
  unpublished draft and view it through the Studio's Presentation preview on the staging
  link, or build it in new sections.
- A newly published page is live at its URL immediately. Keep new pages as drafts until
  launch.
- Never delete documents or assets as part of redesign work.

## Launch

When the person says the redesign is ready:

1. Finish `qa-and-simplicity.md`, including the gallery review.
2. List for Jacob: new and changed sections, any redirects, any drafts that need publishing
   at launch, and anything in the mockup that was deliberately not matched.
3. Open the pull request to `main` if asked. Jacob merges; publishing the drafts happens
   right after the merge.
