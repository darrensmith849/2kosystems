# 2KO Group Site Brief

Status: Draft for Darren's approval
Date: 7 December 2026
Replaces: the brand architecture, positioning and navigation in [`2ko-umbrella-blueprint.md`](./2ko-umbrella-blueprint.md) (13 September 2026) wherever the two disagree. The commercial model and the cinematic page standard still apply.

## 1. The decision

2KO is the **holding company**. It founded and owns two businesses:

- **Six Sigma South Africa (SSSA)**, the training provider.
- **Sigmafy**, the technology: the Sigmafy Platform and Sigmafy Statistics.

The 2KO site stops presenting 2KO as a consultancy with several divisions. It becomes the group's front door, with three jobs:

1. **Tell the group story.** 2KO founded Six Sigma South Africa, taught Six Sigma to South African companies for years, then built Sigmafy to run it.
2. **Be the door for big companies.** A large client signs one contract with 2KO and gets both: Sigmafy for the technology, SSSA for the training and coaching.
3. **Send everyone else to the right place.** A person who wants a course goes to SSSA. A team that only wants the software goes to Sigmafy.

The visual style stays exactly as it is. Only the story, the structure and the words change.

## 2. Who does what

| Brand | What it is | What it sells | Its own site |
| --- | --- | --- | --- |
| 2KO | Holding company and founder | The big-company programme: one contract that combines SSSA and Sigmafy | `2ko.co.za` |
| Six Sigma South Africa | Training provider | Open courses, in-house courses, exams, certificates, trainers, coaching, and the custom curriculum built for a client | `sixsigmasouthafrica.co.za` |
| Sigmafy | Technology | Sigmafy Platform (every belt, projects, exams, savings tracking) and Sigmafy Statistics (the statistics apps, per seat) | `sigmafy.co` (product), `portal.sigmafy.co` (app), `stats.sigmafy.co` (Statistics) |

### The rule for where something belongs

- **A person delivers it** (training, coaching, certification, writing a custom curriculum): SSSA.
- **The software does it** (courses on screen, projects, exams, statistics, dashboards): Sigmafy.
- **A client needs both under one contract**: 2KO.

### What the 2KO site must not do

- Repeat SSSA's course catalogue, schedules or enrolment. Link to them.
- Repeat Sigmafy's feature tours or product detail. Show Sigmafy as proof that the group built its own platform, then link to it.
- Sell custom training as "custom courses". Sell it as **your own projects, finished properly**; the training is how the client gets there.
- Ever imply 2KO leaves. 2KO stays inside the client as a long-term partner.

## 3. The message

### Headline (recommended)

> **We brought Six Sigma to South African companies. Then we built the software to run it.**

### Supporting line

> 2KO is the company behind Six Sigma South Africa and Sigmafy. We train your people, give them the tools, and stay with you until the projects are finished and the savings are real.

### Alternatives to test

- "The training. The software. The people who built both."
- "Fifteen years of Six Sigma, now running on our own platform." (only once the founding date is confirmed)

## 4. Home page, top to bottom

### 4.1 Hero: the group map

- The headline and supporting line on the left.
- On the right, a live map of the group: 2KO at the top, three doors under it (Six Sigma South Africa, Sigmafy with Statistics and Platform inside it, and the big-company programme). Each door lights up on hover and opens its page or site.
- One primary button: **Plan a programme** (goes to the big-company page). One quiet link: **Just want a course?** (goes to SSSA).

### 4.2 The story so far

A horizontal timeline, four or five moments only:

1. Six Sigma South Africa founded (date to confirm).
2. Thousands of people trained and certified across Africa (figure to confirm from SSSA records).
3. Sigmafy built so projects keep going after class (date to confirm).
4. Sigmafy splits into the Platform and Statistics (2026).
5. Today: 7,000+ people from 334 companies on Sigmafy since August 2022 (portal figure; refresh before launch).

Every number on the timeline needs a source we can name. No invented dates.

### 4.3 Pick your door

Four cards in one row, each with one line and one button:

| Who you are | Where you go | Button |
| --- | --- | --- |
| One person who wants a belt | Six Sigma South Africa open courses | See courses |
| A team that analyses data | Sigmafy Statistics | Try Statistics |
| A company running its own programme | Sigmafy Platform | See Platform pricing |
| A large company that wants experts in the room | The 2KO programme (Guided Deployment) | Plan a programme |

These four doors match the Sigmafy pricing page (`/pricing/sigmafy`), so the whole site tells one story.

### 4.4 Built around your business

The one place the site shows bespoke work, kept short:

- The same lesson written for a bank and for a mine, side by side. The method is the same; the examples, words and logo are the client's.
- One line: SSSA writes the programme around your processes in 2–4 weeks, and it runs on Sigmafy.
- No curriculum detail beyond that. The aim is a phone call, not a reading list.

### 4.5 Proof

- Client logos (existing strip).
- Results: projects finished and savings signed off, with sources. Savings figures follow the rule already in `lib/pricing.ts`: published benchmarks named, our own assumptions labelled.

### 4.6 About the group

- 2KO as the parent: who owns it, who runs it, the trainers and Master Black Belts.
- A small group footer block: 2KO, Six Sigma South Africa, Sigmafy, each with its site.

## 5. Navigation

### Desktop

- **The group** (opens the map: 2KO, SSSA, Sigmafy)
- **Training** (SSSA; short page that hands over to `sixsigmasouthafrica.co.za`)
- **Sigmafy** (Platform and Statistics; short page that hands over to `sigmafy.co`)
- **For companies** (the big-company programme)
- **Results**
- **About**
- Primary button: **Plan a programme**

### Footer

- The group: 2KO, Six Sigma South Africa, Sigmafy
- For companies: The programme, Pricing, Results, Sectors
- Company: About, Contact, Privacy, Terms

## 6. Pages and routes

| Route | Today | Change |
| --- | --- | --- |
| `/` | Six Sigma deployment at scale, group strip near the bottom | Rebuild as in section 4 |
| `/training` | Training and capability programmes | Becomes the SSSA page: who SSSA is, accreditation, open and in-house courses, then hand over |
| `/sigmafy` | Sigmafy features | Becomes a short Sigmafy page: Platform and Statistics, why we built it, then hand over |
| `/pricing/sigmafy` | Sigmafy pricing (for review) | Keep. Long term it may move to `sigmafy.co`; Guided Deployment pricing stays on 2KO |
| `/pricing/deployments` | Deployment tiers | Fold into the new **For companies** page |
| `/studio` (About) | About 2KO | Rewrite as the group and its people |
| `/method`, `/results`, `/sectors` | Exist | Keep; reword to the group story |
| `/systems`, `/automation`, `/websites`, `/get-off-excel`, `/audit`, `/process-review`, `/managed-improvement` | 2KO Systems work | Open decision, see section 8 |
| New: `/for-companies` | — | The big-company programme: one contract, SSSA + Sigmafy, Guided Deployment, how it runs, pricing link |

Old routes that move get permanent redirects, recorded in `docs/redirects`.

## 7. Words and style

- Plain English, short sentences. The same voice as the pricing page.
- Fonts and the cinematic style stay as they are (see `cinematic-page-standard.md`).
- Sell **finished projects and real savings**, not courses or software.
- Say "2KO stays with you", never "we hand over and leave".
- Never put a client's name on the site without written permission.

## 8. Open decisions for Darren

1. **The Systems work.** The websites, automation and systems pages are a large part of today's site. Recommendation: keep them in one small **2KO Systems** corner, reached from the footer and the About page, so they don't blur the Six Sigma story. Alternatives: remove them, or move them to their own site.
2. **Dates.** When Six Sigma South Africa was founded, and when Sigmafy was built.
3. **Numbers.** Total people trained and certified by SSSA over its whole life (the portal only holds August 2022 onwards).
4. **Legal names.** The registered names of 2KO, SSSA and Sigmafy, for the About page and footer.
5. **Headline.** The recommended line in section 3, or one of the alternatives.

## 9. How it gets built

Build in slices, each shown as a local preview and signed off before it merges:

1. **Home page and navigation** (sections 4 and 5). The biggest change; everything else follows its words.
2. **For companies** page, with the deployment pricing folded in.
3. **Training (SSSA) and Sigmafy hand-over pages**, and the About page.
4. **Redirects and clean-up**, once the Systems decision is made.

### Done when

- A first-time visitor can tell within five seconds that 2KO founded and owns Six Sigma South Africa and Sigmafy.
- Every visitor type reaches its right door in one click.
- No page repeats SSSA's catalogue or Sigmafy's product detail.
- Every date and number on the site has a named source.
- The site deploys cleanly and the old routes redirect.
