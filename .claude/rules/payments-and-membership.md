# Payments and membership (Stripe)

The owner is setting up a membership model and will need help taking payments. Expect a
pricing section with about three membership tiers, and expect to guide him through the whole
thing: he has not set up payments before. The payment processor is Stripe. Do not propose
another one.

Raise this yourself if the mockup shows pricing or membership and he has not mentioned it.

## Start with the smallest thing that takes money

Explain the options in plain words and recommend the first that meets his need.

1. **Stripe Payment Links.** Each membership tier is a product in Stripe with a link.
   The site shows the tiers; each button opens Stripe's own checkout page. No keys in the
   site, no payment code, nothing to maintain. Members manage or cancel through Stripe's
   customer portal link. Start here.
2. **Checkout built into the site.** The site creates the checkout itself and hears back
   from Stripe when someone pays. Needed only when the site must react to a payment (a
   custom thank-you flow, recording members somewhere). Needs secret keys and a webhook,
   which only Jacob can add (see Hard rules).
3. **Members-only content.** Logins, accounts and pages that only paying members can see.
   This is a large feature, not a section. Explain that plainly, with what it costs to build and
   run, and bring Jacob in before building anything.

Before choosing, ask what a member gets: if it is a recurring contribution and nothing on
the site changes for members, option 1 is the whole job.

## Building the pricing section

- Follow `prefer-existing-sections.md`. Three tier columns are close to `columnBlock`; extend
  it or add one pricing block. Do not build one block per tier.
- Everything is content in Sanity: tier name, price text, billing period, what is included,
  button label, the Stripe link, and which tier is highlighted. The owner must be able to
  change a price or a link without code.
- Stripe is the source of truth for what is charged. The price shown on the site is text;
  when a price changes, it changes in Stripe first and then in Sanity.
- The button is an ordinary link to Stripe. Use the default button variant.

## Walking him through Stripe

He creates and owns the Stripe account; it holds his organisation's bank and legal details.
Guide one step at a time and wait for him to say each is done:

1. Create the account at stripe.com and complete the business and bank details. Stripe
   verifies identity; this can take a day or more, so start early.
2. In **test mode**, create one product per tier with its recurring price.
3. Create a Payment Link for each and send you the test links.
4. You put the test links on the preview site. He tries a payment with Stripe's test card
   `4242 4242 4242 4242`, any future date, any CVC.
5. Turn on the customer portal so members can cancel or update a card.
6. At launch, repeat steps 2 and 3 in live mode and swap the links in Sanity.

## Hard rules

- Never ask for, accept or store a Stripe password, secret key (`sk_...`) or webhook secret
  in the conversation, the code or Sanity. If he pastes one, tell him to roll it in Stripe
  and tell Jacob. Payment Links and publishable keys (`pk_...`) are not secrets.
- Secret keys, if option 2 is ever needed, live in Vercel environment variables that Jacob
  sets.
- The site never sees, collects or stores card details. Card entry happens on Stripe.
- Test mode until launch. The preview shares live content, so keep the pricing section as an
  unpublished draft, or with test links, until launch (`staging-workflow.md`).
- Refund, cancellation and tax wording are the owner's decisions. Ask; do not invent policy.
  Suggest he confirms tax and nonprofit questions with whoever does the organisation's
  books.
- Options 2 and 3 need Jacob, because the owner has no access to Vercel. Option 1 needs
  nobody but the owner.
