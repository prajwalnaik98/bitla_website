# AGENTS.md — Bitla & Associates website

Codex: read this whole file before every task. The developer is a fresher working in VS Code, so keep code simple and always say how to test what you built.

## 1. Project

A website plus a small admin panel for **Bitla & Associates, Chartered Accountants**, Hyderabad.

It has three jobs:

1. Get the firm found on Google
2. Turn visitors into enquiries (form, side tab, WhatsApp, call, quick chatbot)
3. Show official tax news, which is collected automatically every day

This is a small, low-budget project. Build only what the current step asks for.

## 2. Tech (do not change without asking)

- **Next.js** (App Router, TypeScript, Tailwind), created with Cloudflare's `create-cloudflare` CLI. It deploys to the **Cloudflare Workers free plan**. Use the build, preview and deploy scripts the scaffold created (see `package.json`). If unsure, follow https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- **Database: Neon Postgres** through `@neondatabase/serverless`. Use plain SQL, with the schema in `db/schema.sql`. `npm run db:setup` applies it and must be safe to run again (`IF NOT EXISTS`).
- **Email alerts: Resend** free plan, called through its HTTP API with `fetch` (no SDK needed).
- **Daily news:** a Node script, `scripts/fetch-news.ts`, run by a **GitHub Actions** schedule. It does not run inside the Worker.
- **Not allowed:** a CMS, WordPress, Docker, paid services, AI APIs, or UI kits other than Tailwind. `lucide-react` is fine for icons.
- **Environment variables** (keep `.env.example` up to date with names only; never commit `.env*` files):
  - `DATABASE_URL`, `RESEND_API_KEY`, `LEAD_ALERT_EMAIL`, `ALERT_FROM_EMAIL` (default `onboarding@resend.dev`), `ADMIN_PASSWORD`, `SESSION_SECRET`, `SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEWS_AUTO_PUBLISH`
- **Editable text** (firm details, services, team, chatbot flow, news rules) lives in `src/content/`, not inside components. If the project has no `src/` folder, use `content/`.
- **Commands must work in the VS Code terminal on Windows** (Command Prompt or PowerShell). Don't use bash-only syntax in npm scripts; use Node scripts instead.

## 3. Working rules

- Do only the current step. At the end, run `npm run build` and fix every error.
- Then reply with:
  1. what you changed (short)
  2. anything the developer must do by hand
  3. how to test it
- Design for phones first, and check the layout at 375px width.
- Use `[TO CONFIRM]` for any firm detail you don't know, and list each one in `docs/TODO-CONTENT.md`.
- Ask before adding a paid tool or a large dependency.

## 4. Firm details

- **Name:** Bitla & Associates, Chartered Accountants. It is spelled **B-I-T-L-A**; check this everywhere.
- **Address:** Suite 1, 5th Floor, Ramraj Cotton Building, Shaikpet Main Road, Sri Ram Nagar Colony, Puppalguda, Hyderabad, Telangana 500089
- **Phone (shown on the site):** +91 99482 51147
- **WhatsApp:** always read the number from `NEXT_PUBLIC_WHATSAPP_NUMBER`; never hard-code it. A test number is used during development.
- **Email, FRN, partners and their qualifications, year of establishment, office hours:** `[TO CONFIRM]`
- **Map:** embed Google Maps for the address in an iframe. Google Maps' free "Embed a map" option needs no API key.

## 5. Brand and design

- **Colours:**
  - Navy `#284B63`: primary, buttons, header accents
  - Teal `#3C6E71`: secondary accents and the second heading line
  - Charcoal `#353535`: text
  - Grey `#D9D9D9`: borders
  - White `#FFFFFF`
  - Light tint `#F4F7F8`: section backgrounds
- **Fonts:** Source Serif 4 for headings and Inter for body text, both via `next/font/google`.
- **Logo:** `public/brand/logo.png`, made from `brand/logo-original.jpeg`. Use it as-is: never redraw, retype, recolour or stretch it. Show it about 48px tall on desktop and 40px on mobile.
- **Approved layout:**
  - White header: logo on the left, navigation in the centre-right, a navy pill button on the right
  - Hero: text on the left over light grey; office photo on the right, with diagonal navy and teal shapes
  - A white card strip with 4 items overlapping the bottom of the hero
  - Rounded pill buttons, `rounded-2xl` cards, soft shadows, plenty of white space
- **Not allowed:** sliders, carousels, pop-ups that open by themselves.
- **Navigation:** Home · About · Services (dropdown) · News · Contact · **[Enquire Now]** button.
- **Photos:** free photos from Unsplash or Pexels (both allow free commercial use), downloaded by you, Codex. Save them as `.webp` in `public/images/`, max 1600px wide and under 250 KB each, and record each source link in `docs/IMAGE-CREDITS.md`. If downloading isn't possible, draw simple SVG illustrations in the brand colours instead.
  - **Avoid:** cash or money stacks, handshakes, people's faces, brand logos, famous landmarks with logos.

## 6. ICAI website rules (mandatory: check every sentence you write)

**Never:**

- Mention fees, prices, discounts or anything "free" (for example, "free consultation")
- Use superlatives or subjective claims: best, top, leading, No. 1, trusted, trusted partner, expert(s), guaranteed, "why choose us", quality claims
- Show testimonials, reviews, star ratings, Google review widgets, awards, rankings, client names or logos, or counts like "500+ clients"
- Show photos of people other than passport-style partner photos; no event galleries
- Use government logos (GST, Startup India and so on) or claim liaison with government offices
- Use banner ads, pop-ups that open by themselves, or "follow us" / "like us" prompts. Plain social links are fine.
- Add non-professional content

**Always:**

- Write factual, plain descriptions
- Keep firm details matching ICAI records (`[TO CONFIRM]` until the client confirms)
- Link a Disclaimer page and a Privacy page from the footer
- Put an unticked consent checkbox on every form
- Show "Last updated: <date>" in the footer
- Make sure the chatbot never gives tax advice

## 7. Pages

`/`, `/about`, `/services`, `/services/[slug]` (6 pages), `/news`, `/contact`, `/disclaimer`, `/privacy`, `/admin` (password-protected, `noindex`)

## 8. Services: one page each

| Slug | Name | Covers | News category |
| --- | --- | --- | --- |
| income-tax | Income Tax | ITR filing for individuals, firms and companies · tax planning · TDS returns · advance tax · replies to income tax notices | Income Tax |
| gst | GST | GST registration · monthly and quarterly returns · annual return · GST notices and refunds | GST |
| company-registration | Company and Business Registration | Private limited company · LLP · partnership · proprietorship · MSME (Udyam) · startup recognition · annual ROC filings | Company Law |
| audit-assurance | Audit and Assurance | Statutory audit · tax audit · internal audit · certifications | Profession |
| accounting-payroll | Accounting and Payroll | Bookkeeping · payroll processing · monthly MIS reports | Income Tax |
| nri-international | NRI and International | NRI tax returns · Form 15CA/15CB · FEMA and RBI filings | FEMA and Banking |

**Service page template:**

1. Intro (2 sentences)
2. Who needs it
3. Documents checklist
4. How the work is done (steps)
5. 4 FAQs
6. Latest 3 news items in its category
7. Enquiry form with the service pre-selected

## 9. Chatbot flow (no AI, no external service)

Answers are buttons; the visitor types only their name, phone and an "other" line. Put the flow in `src/content/chatbot.ts`. Show a small footnote: "This chat does not give tax advice. Our team will contact you."

1. "Hi! How can we help you today?"
   - Income Tax / ITR · GST · Company or business registration · Audit · Accounting and payroll · I received a notice · Something else
2. One follow-up based on the answer:
   - **Income Tax:** "Which fits you?" Salaried · Business or profession · NRI · Other
   - **GST:** "What do you need?" New registration · Return filing · Notice or refund · Other
   - **Registration:** "Which type?" Private limited company · LLP · Partnership or proprietorship · Not sure
   - **Audit:** "Which audit?" Statutory · Tax audit · Internal audit · Not sure
   - **Accounting:** "What do you need?" Bookkeeping · Payroll · Both
   - **Notice:** "Which department?" Income Tax · GST · Other. Then: "By when do you need to reply?" Within 7 days · 8–30 days · Not sure. **Within 7 days marks the lead as urgent.**
   - **Something else:** one line of free text
3. "Are you an individual or a business?" Individual · Business
4. Name, mobile number, and the consent tick
5. "How should we reach you?" Call me back · Chat on WhatsApp now. WhatsApp opens with a summary of the answers.
6. "Thank you! Our team will call you during working hours." Add a link to the related service page.

Save every completed chat as a lead with `source = 'chatbot'` and the answers stored as JSON.

## 10. News (automatic, official sources only)

Before writing a parser, open each source and confirm its feed or list URL. If a URL has changed, use the new one and update this table.

| Category | Source | Starting URL | Type |
| --- | --- | --- | --- |
| GST | CBIC | https://cbic-gst.gov.in/ ("What's New" list) | HTML list |
| Income Tax | Income Tax Department / CBDT | https://www.incometax.gov.in/ (latest news / notifications) | HTML list |
| Company Law | MCA | https://www.mca.gov.in/ (news and updates) | HTML list |
| FEMA and Banking | RBI notifications | https://rbi.org.in/notifications_rss.xml | RSS |
| FEMA and Banking | RBI press releases | https://rbi.org.in/pressreleases_rss.xml | RSS (keyword-filtered) |
| Budget and Finance | PIB | English feed listed on https://pib.gov.in/ViewRss.aspx; keep only Ministry of Finance and Ministry of Corporate Affairs items | RSS |
| Profession | ICAI | https://www.icai.org/ (announcements) | HTML list |

**Rules (keep them in `src/content/news-rules.ts`):**

- **Include** only items containing at least one of: GST, CGST, IGST, return, ITR, TDS, TCS, due date, extension, notification, circular, income tax, CBDT, company, LLP, ROC, MCA, FEMA, foreign exchange, NRI, audit, budget, tax.
- **Exclude** items containing: tender, recruitment, vacancy, transfer, posting, auction, vigilance, RTI, Hindi-only titles.
- Store the title, absolute URL (unique), source, category, publish date, status (`pending` / `published` / `hidden`) and an optional firm note. Never copy full article text.
- A failing source must never stop the others: log it and continue.
- New items start as `published` if auto-publish is on, otherwise `pending`. The admin "Review before publishing" setting overrides the `NEWS_AUTO_PUBLISH` variable.
