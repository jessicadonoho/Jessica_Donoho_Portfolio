# Change Notes: Portfolio Project Brief

> **For Claude CLI.** This file tells you how to build a portfolio project page for **Change Notes** (Team #5, "Sticky Note," SI 511 Product Discovery, Fall 2026). Read the whole file before you write anything.
>
> Save it as `CLAUDE.md` in the new project folder, or pass it to Claude CLI as the starting brief.

---

## 0. The most important rule: Jess writes the words

This is a portfolio page about Jess's work, so **the prose is hers**. Your job is to:

1. Build the page structure, layout, navigation, and styling.
2. Create charts and diagrams from numbers that already exist in the source reports.
3. Insert clearly marked **prompt blocks** where Jess writes her own text.
4. Check her finished text for accuracy against the sources and flag problems. Do not rewrite her voice.

**Do not draft narrative paragraphs for Jess.** You may write a *single placeholder sentence* per section (e.g., `[[JESS WRITES: 2–3 sentences on why this problem mattered to you]]`). Use that format every time you leave a gap:

```
[[JESS WRITES — <section name>]]
Prompt: <one or two questions that guide her answer>
Source material: <file name and section, if any>
Length: <target word count>
```

Replace each block only when Jess supplies the text.

---

## 1. Working rules for Claude CLI

- **Never invent data.** Every number, quote, and claim must trace to a source listed in Section 6. If something is missing, leave a `[[NEEDS SOURCE]]` marker.
- **Quote participants anonymously.** Use P1–P5 for interview participants, as the source reports do. Do not use participant names on a public page. The expert (Ben Mullins) should appear only as "a software engineer and course instructor" unless Jess confirms he may be named.
- **Credit the team accurately.** Team members: Jessica Donoho, Jack Becker, Jiayi Xu, Yuxin Jiang, Zhiling Liang. Show each person's contribution only if Jess provides it. Do not guess roles.
- **Mark mock content clearly.** The PR/FAQ in the Product Vision report includes fictional customer and company quotes (e.g., "Learny McProgrammerface"). Label that content "Concept press release" on the page, or leave it out. Do not present invented quotes as real testimonials.
- **Mark the pre-mortem as a thought exercise.** The headline in the Assumption report includes a placeholder ("$X"). Never publish it with a number.
- **Respect the prototype status.** Describe the product as a prototype that was tested with three participants. Do not claim adoption, traction, or validated demand.
- **Use "inconclusive" and "not supported" accurately.** See Section 8 for the wording issues to resolve.
- **Accessibility is required.** Every chart needs alt text and a text-based data table nearby. Use WCAG AA contrast. Do not rely on color alone to show meaning.
- **Use the `dataviz` skill for charts** if it is available in this session. Otherwise, use plain SVG or Chart.js with a single, consistent palette.
- **Ask before publishing.** Confirm with Jess before any page goes public. Do not publish, share, or post links on her behalf.

---

## 2. Project snapshot (use these facts)

| Item | Value |
|---|---|
| Product name | Change Notes (see Section 8 for spelling) |
| Tagline (from the value proposition) | "Learn while you vibe code" |
| Course | SI 511, Product Discovery, University of Michigan School of Information (Fall 2026) |
| Team | Team #5, "Sticky Note" |
| Team members | Jessica Donoho, Jack Becker, Jiayi Xu, Yuxin Jiang, Zhiling Liang |
| Target users | Students and early-career developers (0–3 years of experience) who use AI coding tools |
| Core problem | AI-generated code is shipped without being understood, so juniors are not building the skills they need |
| Current stage | Prototype (VS Code-style IDE extension plus a companion Notebook app), tested with 3 participants |
| Key pivot | The pre-mortem and expert interview shifted focus from reviewing AI changes to the **learning notebook** (practice, mastery tracking) |
| Business model (hypothesis) | Freemium for students; per-seat licenses for employers; per-course/department licenses for universities and bootcamps |
| First platform | VS Code; JetBrains is the next target |

---

## 3. Source files and what each one feeds

| Short name | File | Use it for |
|---|---|---|
| **OPP** | `Rewrite_of_Team_5_Opportunity_Identification2.docx` | Target market, problem statement, why it matters, outcomes, in-depth research, user research themes (P1–P5), final recommendations (Ideas 1–3), prompts and citations |
| **VISION** | `Team_5_Product_Vision_and_Strategy2.docx` | Executive summary, PR/FAQ (concept press release), value proposition, Lean Business Canvas, competitive analysis, desirability, viability, feasibility, pitch notes |
| **ASSUME** | `Team_5_Assumption_Mapping_Testing_and_Prototypes.docx` | The five assumptions, survey, expert interview, pre-mortem, usability test, iteration plan, synthesis and next steps |

---

## 4. Portfolio page outline

Build the page in this order. Each section lists its **purpose**, **content type**, **who writes it**, **source**, and **target length**.

### 4.1 Hero
- **Purpose:** First impression. Says what the project is and what Jess did.
- **Content:** Project title, tagline, one-line role statement, course and term, team size, status ("Prototype, Fall 2026").
- **Who writes:** Jess writes the role statement and the one-sentence description. CLI builds the layout.
- **Source:** Section 2 above.
- **Length:** Under 40 words of text.
- **Graphic:** Optional hero image: prototype screenshot (use `[[NEEDS SCREENSHOT]]` if none provided).

### 4.2 At a glance (summary card)
- **Purpose:** Lets a recruiter scan the project in ten seconds.
- **Content:** Four or five labeled fields: My role, Team, Timeline, Methods, Outcome.
- **Who writes:** Jess fills in her role and outcome. CLI fills the rest from Section 2.
- **Methods list (from sources):** Desk research, interviews (5 participants), PR/FAQ, Lean Business Canvas, Value Proposition Canvas, Journey Map and Service Blueprint, competitive analysis, assumption mapping, expert interview, pre-mortem, usability testing (3 participants), one-question survey.

### 4.3 The problem
- **Purpose:** Establish why this matters in one clear argument.
- **Content:** Problem statement, plus the "why it matters beyond the individual" argument (junior pipeline, senior engineer pipeline).
- **Who writes:** Jess writes the problem statement in her own words. The OPP report's problem statement is her starting material, not text to paste.
- **Source:** OPP, "Problem Statement" and "Why it matters beyond the individual programmer."
- **Length:** 150–200 words.
- **Graphic:** **Chart 1, "Developers' AI adoption and frustrations"** (see Section 5).

### 4.4 Research and evidence
- **Purpose:** Show that the problem is real, using secondary and primary research.
- **Content:** Two subsections:
  - *Secondary research:* what published studies and reports say (Section 6 has the figures).
  - *Primary research:* five interviews, grouped into five themes.
- **Who writes:** Jess writes the summary of each theme. CLI formats the theme cards.
- **Source:** OPP, "In-depth Research" and "User Research."
- **Length:** 300–400 words total.
- **Graphic:** **Chart 2, "The learning gap"** (quiz scores with AI versus without AI). Use a text note that this is secondary data and not from the team's own study.

### 4.5 Five themes from interviews (card layout)
- **Purpose:** Show synthesis skill, not just note-taking.
- **Content:** One card per theme with a title, a one-line insight, and one anonymized quote. Use the source's participant count (for example, "4 of 5 participants").
- **Who writes:** Jess writes each insight line. CLI pulls the participant counts from the source. Each quote must be verbatim from the source, with the speaker shown as P1–P5.
- **Themes:**
  1. AI code can look correct and still be wrong (4 of 5)
  2. Learners lower the bar for what counts as understanding (3 of 5)
  3. Verification depends on fundamentals (all 5)
  4. AI replaced the human mentor for speed, but people are still the trusted check (4 of 5)
  5. Users want smaller changes they can review, with the reasoning shown (3 of 5)
- **Source:** OPP, "User Research," Themes 1–5.

### 4.6 Competitive landscape
- **Purpose:** Show where Change Notes fits and why.
- **Content:** A comparison table and a one-paragraph "gap" statement.
- **Who writes:** Jess writes the gap statement. CLI builds the table from the source.
- **Table columns:** Competitor, Strength, Weakness, Gap. Rows: Claude Code Learning/Explanatory modes, ChatGPT Study Mode, Gemini Guided Learning, Greptile and CodeRabbit (Product Vision report), plus GitHub Classroom, Gradescope, zyBooks and Codio (Final Project pitch deck). GitHub Classroom is deprecated (ended August 28, 2026), which is an opening for a new platform. Gradescope, zyBooks and Codio are each one piece of the whole process, so describe them that way.
- **Source:** VISION, "Competitive Analysis"; OPP, "The competitive gap."
- **Check before publishing:** Verify each competitor's claimed features against the current product page. The source reports were written in late 2026 and features change. Mark the verification date.
- **Graphic:** None. The 2×2 matrix (former Chart 6) was dropped; the table carries the comparison.

### 4.7 The solution: Change Notes
- **Purpose:** Explain what the product does, from the user's point of view.
- **Content:** Value proposition, how it works in four steps, and the core features (diff view, comprehension check, explanations on hover, learning notebook).
- **Who writes:** Jess writes the value proposition in her own words.
- **Source:** VISION, "Value Proposition" and "How the Product/Service works"; OPP, Ideas 1–3.
- **Graphic:** **Diagram 1, "How Change Notes fits into a student's workflow"** (flow: IDE + AI tool → Change Notes watches changes → diff view → check question → notebook). Build as SVG.

### 4.8 Ideas explored and how the direction changed
- **Purpose:** Show the decision-making process. This is the strongest part of a product discovery portfolio.
- **Content:** Three ideas from the Opportunity report (Comprehension Diff, Skill-aware learning mode, Spec-first assistant). Then the pivot: from reviewing AI changes to a learning notebook.
- **Who writes:** Jess writes the decision narrative: what changed, what triggered it, and what she would do differently. This section is the most important one for Jess to write personally.
- **Source:** OPP, "Final Recommendations"; ASSUME, "Reflection" (pre-mortem) and "Synthesis."
- **Length:** 250–350 words plus the idea table.
- **Graphic:** **Diagram 2, "From three ideas to one direction"** (a simple tree or funnel).

### 4.9 Testing the assumptions
- **Purpose:** Show the test plan and what was learned, including what failed.
- **Content:** A table with five rows: assumption, method, success criterion, verdict, and evidence. Then a short note on each test.
- **Who writes:** Jess writes one sentence per row on what she learned. CLI builds the table.
- **Source:** ASSUME, "Selected Assumptions" and the result sections.
- **Verdicts (use the wording shown, after resolving Section 8):**
  1. Users care about learning: **Inconclusive** (survey), with prototype evidence that is mixed
  2. APIs can be integrated: **Supported** (expert interview)
  3. Feedback does not teach wrong things: **Risk confirmed**; this led to a design change
  4. Students can find the notebook and practice mode: **Not supported for the notebook; largely supported for practice**
  5. Users answer questions instead of skipping them: **Not supported in the editor; supported in the notebook when a task asked them to practice**
- **Graphic:** **Chart 3, "Survey: do you go back to understand AI code?"** (bar chart: Every time 6, Sometimes 7, Never 0; n = 13).
- **Graphic:** **Chart 4, "Usability task ease ratings"** (heatmap: participants P1–P3 by tasks 1–5, color = ease 1–7). Add a data table beside it.

### 4.10 Expert interview and pre-mortem
- **Purpose:** Show that Jess used outside input to change the product.
- **Content:** Two short subsections: what the expert said and what it changed; what the pre-mortem revealed and what it changed.
- **Who writes:** Jess writes the "what changed because of this" line for each. The expert's name is not shown without permission.
- **Source:** ASSUME, "Expert Interview" and "Pre-Mortem Method."
- **Length:** 200–300 words total.

### 4.11 Business model and market
- **Purpose:** Show that the team considered viability.
- **Content:** Three payers (students, employers, universities/bootcamps), the freemium logic, and the open questions.
- **Who writes:** Jess writes the payer summary and the open questions.
- **Source:** VISION, "Viability" and "Who pays"; OPP, "Who pays."
- **Graphic:** **Chart 5, "Reference price points for AI code review tools"** (bars: CodeRabbit $24–72 per user per month, Greptile $30 per seat per month). Add a caption that these are review tools, not learning tools, and are used as reference points only.

### 4.12 Feasibility and technical plan
- **Purpose:** Show that the team knew what could be built.
- **Content:** The technical stack at a high level (git-style diffs, VS Code extension, LLM for explanations and quizzes), the platform plan (VS Code first, then JetBrains), and the main risks.
- **Who writes:** Jess writes the risks paragraph. CLI writes nothing beyond the list.
- **Source:** VISION, "Feasibility"; ASSUME, "Expert Interview" (key findings 1–3).
- **Length:** 150–250 words.

### 4.13 Prototype
- **Purpose:** Let the reader try or see the product.
- **Content:** Embedded or linked live prototype, demo video, screenshots of the IDE and the notebook, and a short list of the tasks testers were given.
- **Who writes:** Jess writes the captions for the screenshots. CLI builds the gallery.
- **Source:** ASSUME, "Usability Test" (task list); links from Jess.
- **Placeholders:** `[[NEEDS LIVE PROTOTYPE LINK]]`, `[[NEEDS DEMO VIDEO]]`, `[[NEEDS SCREENSHOTS: IDE, notebook, progress view]]`.
- **Note:** The demo file is a `.mov`. Ask Jess whether to host it or link to it. Do not embed a large video without asking.

### 4.14 My role and reflection
- **Purpose:** The most important section for a portfolio. It shows what Jess did, not only what the team did.
- **Content:** Jess's specific contributions (for example, the interview protocol, interviews she ran, sections she drafted, the usability sessions she co-moderated), what she learned, and what she would do differently.
- **Who writes:** **Jess writes all of it.** CLI provides prompts only.
- **Prompts for Jess:**
  - Which parts of the research did you personally run or write?
  - What surprised you most when the pre-mortem changed the direction?
  - If you had another month, what would you test first?
  - What would you do differently in the next discovery project?
- **Length:** 250–400 words.

### 4.15 Next steps
- **Purpose:** Show forward thinking without overstating progress.
- **Content:** The iteration plan from ASSUME (low-fidelity prototype with the 10 recommendations, retesting Assumption 3 and 5, rerunning the survey with an anonymous form) and the next direction (notebook-first MVP).
- **Who writes:** Jess writes the next-steps paragraph. CLI formats the list.
- **Source:** ASSUME, "Iteration plan" and "Will we continue."

### 4.16 AI use disclosure
- **Purpose:** Transparency. The course required GenAI declarations, and this page should match that practice.
- **Content:** A short statement of which AI tools were used, for what, and where human judgment was applied. Include the tools named in the source reports: Claude (Opus) for ideation, rewording, research organization, and the prototype prompt; ChatGPT for a grammar and reference check.
- **Who writes:** Jess confirms the statement. CLI drafts only a list of tools and uses.
- **Source:** VISION, "GenAI Declaration"; OPP and ASSUME, "Prompts" sections.

### 4.17 References
- **Purpose:** Credibility, and a way for readers to check sources.
- **Content:** Only the sources actually cited on the page. Format consistently (APA or the format Jess prefers).
- **Who writes:** CLI formats the list from the reference sections of OPP, VISION, and ASSUME. Jess picks which sources to keep.
- **Note:** The reference sections include access dates from October 2026. Keep those dates.

---

## 5. Graphs and diagrams (Claude CLI may create these)

Create these from the numbers in Section 6. Do not add numbers that are not listed there.

| # | Title | Type | Data | Where it goes | Alt-text requirement |
|---|---|---|---|---|---|
| 1 | Developers' AI adoption and frustrations | Bar or stat tiles | 84% use or plan to use AI tools; 66% cite "almost right, but not quite" as the top frustration; 45% say debugging AI code takes longer | 4.3 | Describe each stat in words |
| 2 | The learning gap | Two bars | Quiz score: AI-assisted coders 50%; hand-coders 67% (secondary study; n = 52, mostly junior engineers, per OPP) | 4.4 | Note that this is secondary data |
| 3 | Survey: do you go back to understand AI code? | Bar (n = 13) | Every time 6 (46%), Sometimes 7 (54%), Never 0 (0%) | 4.9 | Include the caveat that the result is inconclusive |
| 4 | Usability task ease ratings | Heatmap, 3 × 5 | Ease 1–7 per participant per task (see Section 6); show the average | 4.9 | Provide the full table beside it |
| 5 | Reference price points for AI code review tools | Bar | CodeRabbit $24–72 per user per month; Greptile $30 per seat per month | 4.11 | Note that these are review tools |
| — | ~~Where the learning features sit~~ | Dropped (no 2×2) | — | 4.6 | — |
| D1 | How Change Notes fits into a student's workflow | Flow diagram (SVG) | Steps from Section 4.7 | 4.7 | Describe the flow in text |
| D2 | From three ideas to one direction | Tree or funnel (SVG) | Three ideas → pivot → notebook-first | 4.8 | Describe in text |

**Chart rules:** One accent color, a neutral for the rest, and no 3D effects. Label values directly. Keep each chart under 400px wide on mobile.

---

## 6. Data appendix (exact figures, with sources)

**Published or secondary figures (cite the original source in the caption):**

- 84% of developers use or plan to use AI tools. (Stack Overflow 2025, "AI")
- 66% of developers name "AI solutions that are almost right, but not quite" as their biggest frustration. (Stack Overflow 2025)
- 45% say debugging AI-generated code takes more time. (Stack Overflow 2025)
- Quiz scores in a 2026 randomized trial: 50% for developers who used AI, 67% for those who coded by hand. The gap was largest on debugging. (Shen and Tamkin, Anthropic, Jan. 2026)
- Employment for workers aged 22–25 in the most AI-exposed occupations fell about 13% in relative terms since late 2022. (Brynjolfsson et al., Stanford, Nov. 2025)
- CodeRabbit: $24–72 per user per month. Greptile: $30 per seat per month. (Pricing pages, accessed Oct. 2026)
- VS Code is used by 75.9% of developers. (Stack Overflow, "Technology")

**Team-generated data (from the Assumption report):**

- *Survey (one question, public Slack channels, n = 13):* Every time 6 (46%); Sometimes 7 (54%); Never 0 (0%). Pre-set success criterion was over 50% for "every time." Result: **inconclusive**. The survey was public, so social desirability bias is likely.
- *Usability task ease ratings (1–7; n = 3):*

| Task | P1 | P2 | P3 | Average |
|---|---|---|---|---|
| 1. Add top-3 checkouts function | 6 | 5 | 6 | 5.7 |
| 2. Pull up what you learned | 6 | 7 | 6 | 6.3 |
| 3. Practice concepts for midterm | 4 | 6 | 7 | 5.7 |
| 4. Quick review of today's lesson | 7 | 7 | 7 | 7.0 |
| 5. Judge progress on a concept | 1 | 7 | 7 | 5.0 |

- *Completion:* P3 completed all five tasks without help. P1 and P2 did not complete Task 2.
- *Check-your-understanding:* 1 of 3 participants answered the in-editor questions (P1).
- *Pre-question answers:* P1 read through the output; P2 and P3 asked AI or someone to explain it. No participant said they submit working code without reading it.

**Interview data (five participants):**

- P1: UMSI master's student; uses Cursor, Claude, and ChatGPT.
- P2 and P3: UMSI Big Data Analytics master's students.
- P4: computer science master's student.
- P5: independent researcher in mathematics and computational science.

---

## 7. Accessibility and quality checklist (CLI runs before handing off)

- [ ] Every image and chart has alt text.
- [ ] Each chart has a text table or caption with the numbers.
- [ ] Heading order is correct (one H1, then H2s, then H3s).
- [ ] Links have descriptive text (no "click here").
- [ ] Color contrast meets WCAG AA.
- [ ] Page works with keyboard navigation and at 375px width.
- [ ] No placeholder markers (`[[...]]`, `[[NEEDS ...]]`) remain before publishing. Flag any that do.
- [ ] Participant quotes are anonymized (P1–P5) and match the source wording.
- [ ] Every statistic matches Section 6.
- [ ] Mock press release and mock quotes are labeled as concept material.

---

## 8. Issues to resolve before publishing

Flag these to Jess. Do not fix them silently.

1. **Product name spelling.** The sources use "Change Notes" in some places and "ChangeNotes" in others. Pick one and use it throughout.
2. **Assumption 3 verdict.** The table says "Not supported; risk validated," while the Result section says "Supported." Choose one wording. Suggested: "Risk confirmed. Concern found; design changed."
3. **Usability ratings for P2, Task 2.** P2 rated Task 2 a 7 but did not complete it. The source notes that this rating "doesn't fit." Show the rating with a footnote, or leave it out.
4. **Survey scale.** The planned scale was "Every time / Sometimes / Never," but the sessions used answer choices (a)–(d). Use the Slack survey results and say so.
5. **Shen and Tamkin figures.** The Opportunity report says participants who asked follow-up questions scored "65%+." This figure is not in the Product Vision report. Verify it against the original paper before publishing.
6. **Competitor features.** Verify all competitor claims against current product pages and add a verification date.
7. **Pre-mortem placeholder.** The headline includes "$X." Remove it or label it as a hypothetical.
8. **Mock quotes.** The PR/FAQ quotes are fictional. Label them or remove them.
9. **Expert naming.** Confirm with Ben Mullins that he can be named. Until then, use "a software engineer and course instructor."
10. **Teammate credit.** Confirm each teammate's contribution and whether their names should appear.
11. **Vague statistic.** The Opportunity report says AI is "behind 25–75% of all code." This range is too broad to be useful. Do not use it on the page unless you find a precise source.
12. **Stale date.** The Product Vision press release is dated "Fourth quarter 2026," which may be outdated by publication. Confirm the date.

---

## 9. Build steps for Claude CLI

Work through these steps in order. Stop and ask Jess at the marked points.

1. **Confirm the platform.** Ask Jess: Is this a Framer page (add a new project item to the existing portfolio) or a code rebuild? Do not start until she answers.
2. **Scaffold the page.** Create the sections in Section 4 with headings, the card layouts, and placeholder blocks. Use Jess's existing design system if one exists.
3. **Build the charts.** Create Charts 1–5 and Diagrams D1–D2 from Sections 5 and 6, with alt text and data tables.
4. **Insert prompt blocks.** Add `[[JESS WRITES]]` blocks where Jess writes text. Include the prompts from Section 4.
5. **Stop and ask Jess** for: her role and contributions, the screenshots, the live prototype link, the demo video link, and the answers to Section 8 items 1, 9, and 10.
6. **Fill in her text** as she provides it. Check each claim against Section 6.
7. **Run the checklist** in Section 7.
8. **Report back** with: what is complete, what is still a placeholder, and any issues from Section 8 that remain open.
9. **Do not publish** until Jess confirms.

---

## 10. Tone and voice

- Plain, confident, and specific. Avoid marketing language ("revolutionary," "game-changing").
- Be honest about what didn't work. The inconclusive survey and the failed Notebook discovery in usability testing belong on the page.
- Write about decisions and tradeoffs, not only outcomes.
- Use "we" for team work and "I" for Jess's own contributions. Make the boundary clear.
- Keep sentences short. Use active voice.
