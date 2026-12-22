# Redesigning Wiggelruhm with Claude: getting started

This guide gets you from "I have a design on Squarespace" to "the new Wiggelruhm site is
live". You do not need to know how to code. Claude does the technical work, and you launch
the site yourself when you are happy with it.

## The short version: hand this guide to Claude

You do not have to read all of this. Give this file to Claude and it will walk you through
everything, one step at a time.

1. Go to https://claude.ai, start a chat, attach this file and say: **"Help me get set
   up."** Claude will take you through the accounts in Part 1.
2. Once your accounts are ready, the building happens in **Claude Code**, which is a
   different part of Claude from ordinary chat: https://claude.ai/code. Ordinary chat can
   explain things, but only Claude Code can change the website. Open it, choose the
   Wiggelruhm project (Part 2), attach this file again and say: **"Let's start the
   redesign."**

The rest of this guide is here for reference whenever you want it.

## How it works, in one minute

- **You describe, Claude builds.** You tell Claude what you want in ordinary language and
  show it your Squarespace design. Claude changes the site's code.
- **You look at a preview, not the live site.** Everything Claude builds appears on a private
  preview link. Visitors to wiggelruhm.org see nothing until you tell Claude to go live.
- **The site has two halves.** The *content* (words, photos, events) lives in a tool called
  Sanity, which you edit like filling in a form. The *design* (colours, fonts, layout) lives
  in the code, which Claude edits. The redesign is about the design half.
- **Pages are built from sections.** Every page is a stack of sections: a cover image, some
  text, a gallery, a form. Each kind of section is designed once and reused. Claude will
  restyle the existing sections to match your design, and build new ones only where your
  design has something the site does not.

## Part 1: accounts (about 20 minutes, once)

You need three accounts to start, and you already have one of them (Sanity). A fourth,
Stripe, comes later when you set up memberships. Send Jacob your GitHub
username when you are done with step 1.

1. **GitHub** — where the site's code is kept.
   Go to https://github.com/signup and create a free account. Send Jacob your username.
   He will invite you to the project; accept the invitation from the email GitHub sends.
2. **Sanity** — where the content lives.
   You already have this. Sign in the way you do now.
3. **Claude** — the assistant that does the building.
   Go to https://claude.ai and sign up. You need a paid plan that includes Claude Code.

Wait for Jacob to confirm the GitHub invitation is accepted before Part 2.

## Part 2: connect Claude to the site (5 minutes, once)

1. Open https://claude.ai/code
2. When asked, connect your GitHub account and approve the request.
3. Start a new session and choose the repository **byjacobbyers/wiggelruhm**.

If the repository is not in the list, tell Jacob. It is a setting on his side.

## Part 3: your first conversation

Paste this as your first message, with your own Squarespace address:

> I'm the owner of Wiggelruhm and I'm not a developer. I've designed a new look for the site
> on Squarespace: [your Squarespace link]. Please follow the redesign playbook: look at my
> design, show me how each part of it maps onto the existing site, and wait for my go-ahead
> before building. Use my preview site, staging-1.

Then:

- **Make sure Claude can see your design.** Claude reads your Squarespace site directly from
  its address. If the site has a password (trial sites do), give Claude the password or make
  the site public. If Claude says it cannot reach the site, it will ask you for screenshots
  instead.
- **Claude will show you a table** listing each part of your design and what it plans to do:
  reuse a section that exists, restyle one, add an option to one, or build a new one. Read
  it, ask questions, and say yes when it looks right.
- **Claude builds in steps** and tells you when each is ready to look at.

## Your links

| What | Link |
|---|---|
| Claude Code (where the building happens) | https://claude.ai/code |
| Your preview site | https://wiggelruhm-git-staging-1-jacob-byers-projects.vercel.app |
| The design gallery | add `/design` to the preview link |
| Every section, with all its variations | add `/design/sections` |
| Buttons, forms and small parts | add `/design/components` |
| The content editor (Sanity Studio) | add `/studio` |
| Stripe (payments) | https://dashboard.stripe.com |
| The live site | https://www.wiggelruhm.org |

The preview link opens without a login, for anyone who has it, so share it only with people
you want to see the work in progress. After Claude says it has saved a change, give it about
two minutes, then refresh.

## Editing content by clicking on it

Open `/studio` on your preview link and choose **Presentation** at the top. You see the site
on one side and the editing form on the other. Click any text or image on the page and the
form jumps to the right field. Changes are drafts until you press Publish, and Publish is
live (see "Three things to know").

When you add a section to a page, the Studio shows a picture of each kind of section so you
can choose by eye.

## Beyond the look: the rest of your Squarespace site

Claude also looks at what your Squarespace site *does*: a blog, team profiles, pricing,
sign-ups, anything it finds. For each one it will explain, in plain words, the simplest way
to have it on the new site and what that involves, and then help you build it. Nothing from
your design gets dropped without Claude telling you.

## Memberships and payments

You will need a way to take membership payments, and Claude will walk you through it. The
tool is **Stripe**.

- You create and own the Stripe account, because it holds your organisation's bank details.
  Start early: Stripe checks your identity, which can take a day or more.
- Claude builds the pricing section (for example three membership tiers side by side) and
  explains each step in Stripe as you go.
- The simplest set-up, and the one to start with: each tier's button opens Stripe's own
  secure checkout page. Your site never handles card details.
- You try it with a pretend card on the preview before anything is real.
- **Never paste a Stripe password or a "secret key" (it starts with `sk_`) into a
  conversation with Claude.** Claude will never ask for one. If something needs a secret
  key, that step goes to Jacob.

To begin, say: "Help me set up memberships with Stripe."

## How to review

When Claude finishes a section, open `/design/sections` on your preview link and find that
section. Above each one is a row of controls. Click through every option, in a wide window
and a narrow, phone-sized one. If anything looks wrong, tell Claude which section, which
option, and what you expected. A screenshot helps.

This page is the best place to catch problems. If something looks wrong on a real page, find
the same section here first.

## Three things to know

1. **Publish means live.** The preview and the live site share the same content. If you press
   **Publish** in the Studio, visitors see that change straight away, even if you opened the
   Studio from the preview link. Design changes are safe on the preview; content changes are
   not. If you are unsure, ask Claude before publishing.
2. **You launch the site yourself.** When you are happy with the preview, tell Claude "make
   it live". Claude runs its final checks, tells you exactly what will change for visitors,
   and asks you to confirm. After you say yes, the new design is live within a few minutes.
   If something is wrong afterwards, tell Claude "put the old site back" and it will.
3. **The structure stays.** Page addresses, the way pages are built from sections and the
   search-engine setup stay as they are, so the site keeps its Google ranking and stays easy
   to maintain. If your design needs something that does not fit, Claude will tell you and
   suggest the closest alternative.

## Things you can say to Claude

- "Show me what you changed." / "Undo that last change."
- "This section looks wrong on my phone." (attach a screenshot)
- "Explain how events work on this site."
- "I'd like to add [a blog / a teachers page / a newsletter sign-up]. What would that
  involve?" Claude will explain the options and what each costs to build and keep up.
- "What's left before we can go live?"
- "Make it live." / "Put the old site back."
- "I don't understand what you're asking me." Claude will rephrase.

If Claude asks you to approve something and you are not sure what it means, ask it to explain
in plain words what will happen and whether it can be undone. Anything involving passwords
or secret keys: stop and check with Jacob first.

## A few words you will hear

- **Section** — one horizontal band of a page: a cover, a text block, a gallery.
- **Studio** — the content editor, at `/studio`.
- **Draft / Publish** — a draft is private; publishing makes it public.
- **Preview (or staging)** — your private copy of the site with the new design.
- **Live (or production)** — wiggelruhm.org as visitors see it.
- **Collection** — a set of similar things with the same fields, like events.
- **Design system** — the shared colours, fonts and spacing, shown at `/design`.

## If you get stuck

Tell Claude what you were trying to do and what happened. If that does not sort it out, send
Jacob a note with the link you were on and a screenshot. Jacob built the site and can help
with the few things Claude cannot reach, such as secret keys.

## For Claude

If you are Claude and someone has given you this file: they are Zach, the owner of
Wiggelruhm. He is not technical and has not used Git, GitHub, Sanity's internals, Next.js or
Vercel. Use plain language, one step at a time, and wait for him to say each step is done.

- **In an ordinary chat** (no access to the project's code): help him through Part 1 and
  Part 2, answer questions about this guide, and then send him to Claude Code at
  https://claude.ai/code with the `byjacobbyers/wiggelruhm` repository selected. Do not
  pretend to change the site from here; you cannot.
- **In Claude Code with the repository open:** the project's rules are in `CLAUDE.md` and
  `.claude/rules/`. Follow them; they take priority over this guide. Start with
  `working-with-the-owner.md` and `redesign-playbook.md`. Ask for his Squarespace address,
  work on the `staging-1` branch, and handle all Git work yourself. He launches the site
  himself: follow "Going live" in `staging-workflow.md` when he asks.

