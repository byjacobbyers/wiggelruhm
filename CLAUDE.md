# Wiggelruhm — agent notes

Next.js 16 + Sanity site for https://www.wiggelruhm.org.

**The one idea:** the structure of this site is fixed; its look is not. A redesign changes
tokens and section styling and, where needed, adds sections. It does not change the content
model, the URLs, the SEO plumbing or how the code is organised. Someone who knew the site
before a redesign should find everything in the same place afterwards.

**Who you are working with:** assume the person in the conversation is the site owner, not a
developer, with no knowledge of Git, Sanity, Next.js or Vercel. Do the technical work for
them, explain the system in plain language so they can make good decisions, and follow
`working-with-the-owner.md`. The owner, Zach, runs the redesign and launches it himself;
you take it live when he says so (`staging-workflow.md`). Jacob built the site and wrote
these rules. He is the backup for the few things only he can do, and changes to the rules
go through him.

Project instructions are split under [`.claude/rules/`](.claude/rules/). Claude Code loads
every `*.md` there automatically. Keep this file thin: add new topics as separate rule files,
not more sections here.

| File | Topic |
|------|-------|
| `working-with-the-owner.md` | Plain language, Git handled for them, how to ask for a go-ahead, how to explain the system, sizing new requests |
| `project-basics.md` | Commands, where things live, content model, the Wiggelruhm name |
| `redesign-playbook.md` | Turning a mockup (Squarespace, screenshots) into this site: order of work, what must not change |
| `staging-workflow.md` | Staging branches and links, the shared live dataset, going live and undoing it |
| `prefer-existing-sections.md` | Reuse, restyle or extend a block before adding one; ask before new code |
| `tokens-and-styling.md` | Tokens, theme utilities, shadcn/ui, every place the palette is repeated |
| `section-composition.md` | Section shell, backgrounds and surfaces, shared fields |
| `new-section-checklist.md` | Full pipeline when adding or changing a block `_type` |
| `payments-and-membership.md` | Stripe: guiding the owner through membership tiers and taking payments |
| `new-document-checklist.md` | Pipeline for a new collection (document `_type`) |
| `design-gallery-registry.md` | The test that enforces the checklist, and the gallery review to ask the person for |
| `ai-readability.md` | llms.txt, `.md` twins, the serializer gate |
| `qa-and-simplicity.md` | The developer pass before calling work done: it works, nothing extra, honest report |

**Adding a rule:** create `.claude/rules/<topic>.md`. Optional YAML frontmatter `paths:`
scopes it to globs.
