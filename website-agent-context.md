# Website Build Agent — Context & Best Practices

Feed this file at the start of a new session when building a consulting or portfolio website.
It captures patterns that work, things to avoid, and questions to ask before writing a single line.

---

## Before You Build — Always Clarify First

Never start building until you have answers to all of these:

1. **Primary audience** — Technical peers reviewing your work, or non-technical business owners being sold to? This single answer drives every copy and design decision.
2. **Primary action** — What do you want a visitor to do? (Book a call, email you, fill a form, share the URL.) Design toward one action.
3. **Tone** — Techy/minimal vs. professional/corporate vs. warm/approachable. Decide before writing any copy.
4. **Credibility signals** — What are the 3–5 things that make this person trustworthy? (Employer names, metrics, awards, years of experience, client names.) These go in the sidebar card and the first about paragraph.
5. **Services** — What exactly is being offered? Name them in plain English. Max 3 service cards.
6. **Projects/work** — List every project with: what problem it solved, what was built, and one measurable result. Even rough notes are enough to write cards from.
7. **Contact info** — Email, LinkedIn, any other links.
8. **Hosting/domain** — GitHub Pages (free, static) is the right default unless there's a reason otherwise.

---

## Site Structure That Works

Single-page with anchor navigation. No routing, no frameworks, no build steps.

```
Hero → About → Projects/Work → Services → Contact → Footer
```

**Why single-page:** Visitors don't navigate between pages on a consulting site — they scroll. A single page also deploys to GitHub Pages as a folder of static files with no configuration.

**File split for easy AI editing:**
```
index.html   — HTML structure only (~130 lines). Rarely touched.
styles.css   — All CSS. Edit for design changes.
data.js      — All content data (projects, services, etc.). Edit when adding/changing content.
main.js      — All JS behavior (animations, modals, scroll, nav). Edit for behavior changes.
```
This split means any single change touches one file, not a 700-line monolith. AI editing is dramatically faster and more accurate.

---

## Audience-Driven Copy Rules

### For non-technical business owners (consulting, services sites):

- **Lead with outcomes, not technology.** "Cuts processing time from 2 hours to 5 minutes" beats "Python script using AWS Bedrock."
- **Never use tech abbreviations** on any visible surface. SWE, ORM, API, CLI, etc. mean nothing to a business owner and signal "this isn't for me."
- **Frame everything as: Problem → Solution → Result.** This is the only structure a business owner needs to evaluate whether you can help them.
- **Tech stack belongs in the detail view**, not the main page. Curious technical reviewers will click for it. Business owners don't need it.
- **Credibility by association, not description.** "Microsoft · Boeing · Capital One" in a sidebar stat line says more in 3 words than a paragraph about your technical background.
- **One CTA, repeated.** Pick one action ("Let's talk", "Book a call", "Send a message") and reinforce it at the bottom of About, Services, and Contact. Don't offer choices.
- **"First conversation is free"** removes more friction than any other line on a consulting site. Include it near the contact CTA.

### For technical/developer audiences:

- Tech stack badges on the main project cards are expected and welcome.
- GitHub links are a signal of credibility, not just a resource.
- Abbreviations are fine.

---

## Page Section Patterns

### Hero
- **Name + title first**, above any animation or visual element. Don't bury the lede.
- Tagline in monospace/code font reads as techy without requiring technical copy.
- Two CTAs max: one primary (View Work / See Projects), one secondary (Get in Touch).
- Visual element (terminal animation, animated text, etc.) sits between the title and CTA buttons.

### About
Two-column layout works well: sidebar card on the left, body text on the right.

**Sidebar card — quick stats:**
- Name, role label
- 4–5 stats: Location, Experience (employer names), Focus, Education (full degree name, no abbreviations), Award if relevant
- Social links (LinkedIn, GitHub)
- Keep it scannable — a business owner should get the full picture in 10 seconds

**Body text — 3 paragraphs:**
1. **Credibility paragraph** — Enterprise background, recognizable company names, scale of problems solved. Don't explain what you did technically; explain what it meant for the businesses that depended on it.
2. **Builder paragraph** — What you've shipped independently. Concrete outcomes ("cut X from Y to Z") beat descriptions of features.
3. **Consulting pitch paragraph** — Who you work with, what the engagement looks like, and a low-friction invitation. End with something like "That's enough to start the conversation."

**Skill cloud** — for business audiences, use capability labels not technology names:
- ✅ Document Automation, Process Analysis, AI Workflow Design, Data Extraction
- ❌ Python, TypeScript, pdfplumber, APScheduler

### Projects / Work

**Main page cards — compact, outcome-focused:**
- Icon + Project name + 1 outcome sentence + "View Details" button
- No tech stack badges visible on the main page for business audiences
- Grid layout: `repeat(auto-fill, minmax(240px, 1fr))` — fills naturally, responsive without media queries
- Cards should be clickable (whole card, not just button)

**Detail modal (on click):**
```
The Challenge    — What business problem this solves
The Solution     — What was built and how it helps
Key Results      — 2–4 bullet points with concrete metrics
─────────────────
Technical Details — Stack badges + GitHub link (for technical reviewers)
```
Modal overlay (no separate pages) keeps everything in one deployable file and feels native.

**For private repos:** Show `🔒 Private repo · available on request` instead of a broken GitHub link. A 404 on a portfolio site is worse than no link.

### Services

Three cards max. Each card:
- Icon (emoji works fine)
- Service name (plain English, no jargon)
- 3–4 sentence description focused on what the client gets, not what you do

Avoid: "I will leverage synergistic AI capabilities to optimize your workflow paradigm."
Use: "Got a process eating up your team's time? I'll find the automation, scope it, and build it — usually in days."

### Contact

Minimal. The goal is to reduce friction, not inform.
- One short paragraph (1–2 sentences) reinforcing the value prop
- Email link, LinkedIn, any scheduling link
- Repeat "first conversation is free" here

---

## Design Decisions

### Dark techy aesthetic vs. light corporate
- **Dark (black/cyan):** signals engineering credibility. Works even for non-technical business audiences — they read it as "this person is serious about tech." Use for AI, software, engineering consulting.
- **Light (white/navy/slate):** signals professionalism and approachability. Better for financial services, legal, accounting, healthcare-adjacent consulting where "corporate polish" matters more than "engineering credibility."
- Both can be done well. Pick based on what the target client respects, not personal preference.

### Things that consistently work
- Dot-grid hero background with glow orbs: visual interest without images
- Sticky nav with active section highlighting
- Scroll-reveal animations (subtle — `opacity 0 → 1` + `translateY 20px → 0`, threshold 0.08)
- Gradient top border on card hover (signals interactivity)
- JetBrains Mono for monospace accents, Inter for body — this pairing reads as "credible engineer"
- `clamp()` for font sizes — responsive without media query overload

### Things to avoid
- Starting with the terminal/animation before the person's name
- Tech stack badges on the main project grid for business audiences
- More than 2 CTAs in one section
- Full-degree abbreviations (BS, MS) — write them out
- Employer abbreviations that non-industry people won't recognize
- Single giant HTML file when you're going to iterate with AI assistance

---

## For a Business-Focused (Non-Techy) Site Specifically

When the audience is business owners, finance people, or operators rather than developers:

- **Switch to a light theme.** Dark works for engineering; navy/white/slate reads more trustworthy for financial or professional services.
- **Lead with the client's problem, not your background.** Hero headline should name the pain ("Stop losing hours to manual document work") not the person ("Hi, I'm Jacob").
- **Testimonials or client names outperform project cards.** If you have them, they go above projects.
- **Pricing or engagement model mention removes friction.** Even "starting at X" or "fixed-scope projects" tells a business owner they won't get an open-ended invoice.
- **"Schedule a consultation" CTA** is more appropriate than "Get in touch" — it implies a structured process, not a cold pitch.
- **No GitHub links anywhere** unless the audience is technical. They're noise.
- **Metrics everywhere.** "$X saved," "Y% reduction," "Z hours cut" — specific numbers build trust faster than any adjective.

---

## GitHub Pages Deployment Checklist

1. Create repo (`username/repo-name`)
2. Push `index.html`, `styles.css`, `data.js`, `main.js` to `main` branch
3. Settings → Pages → Source: `main` branch, `/ (root)`
4. Site lives at `username.github.io/repo-name` (not `username.github.io`)
5. For clean root URL (`username.github.io`): repo must be named exactly `username.github.io`
6. To change HTTPS remote to SSH: `git remote set-url origin git@github.com:user/repo.git`
7. Build takes 1–2 minutes on first deploy

---

## Quick Reference — Questions That Prevent Rewrites

| Question | Why it matters |
|---|---|
| Who is the primary visitor? | Drives every copy decision |
| Tech stack on main cards or detail-only? | Different answer for devs vs. business owners |
| Which repos are private? | Prevents 404 GitHub links |
| Full degree name? | Avoid abbreviations in sidebar |
| Current role only or full experience history? | Employer names are credibility signals — usually show all |
| One CTA or multiple? | One always wins |
| Dark or light theme? | Engineering audience vs. business/finance audience |
