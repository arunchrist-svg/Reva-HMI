# Session 7 · Ship It — Recap block (0:00–0:30) · DRAFT v3

All six sessions, 4 minutes each (24 min), then a 6-minute rapid fire. **No laws of UX** in this version; S4 is about the screen's job, and critique uses the ten rules from S5.

Each stop has: **Remember** · **Prompts** (copy them) · **How to use** (what to do with the answer) · **Tip** · **Today**.
Every prompt uses the S3 frame: Role · Context · Task · Format · Constraints.

| Min | Session | Theme |
|---|---|---|
| 0–4 | S1 | UX, UI, usability |
| 4–8 | S2 | User research |
| 8–12 | S3 | Working with AI |
| 12–16 | S4 | Open an app: the screen's job |
| 16–20 | S5 | Name the parts: ten rules |
| 20–24 | S6 | User flows, research synthesis, Figma Make |
| 24–30 | All | Rapid fire |

Fill the square brackets with your own project. Keep one **project paragraph** in a note and paste it into every [Context].

---

## S1 · HCI foundations (0:00–0:04)

**Remember**
- **UX** = the whole experience of getting a task done. **UI** = what you see and touch.
- **Usability** = effective, efficient, satisfying. The test: a stranger finishes the task without help.
- Core terms: affordance · signifier · feedback · mental model · primary task · error state.
- Process: **Observe → State the task → Prototype → Test → Iterate.**

**Prompt 1 · Project paragraph (write this once, reuse all day)**
```
Act as a product designer.
Context: I am building [app name] for [who].
Task: Write one paragraph with the user, the one task they must finish, the situation they are in, and what "done" looks like for a stranger.
Format: One paragraph, 5 sentences max.
Constraints: Plain words. No feature list. Do not invent research.
```
**How to use:** Read it. Fix anything untrue. Save the final text in a note. Paste it into every [Context] today.

**Prompt 2 · Stranger-test script**
```
Act as a usability tester.
Context: [project paragraph].
Task: Write a 3-step stranger test: what I say, what they do, and what counts as passed.
Format: Numbered list. Max 8 lines.
Constraints: Do not explain the app to them. Do not lead.
```
**How to use:** Run it on a classmate at the end of the day. Pass = they finish without help.

**Tip** — Task first, looks second. Looks interesting but fails in use is bad design.

---

## S2 · User research (0:04–0:08)

**Remember**
- Evidence before design. Ask about **past behaviour**: "Tell me about the last time you…", never "Do you like it?"
- Insight ≠ opinion. A quote is evidence; "I think people want…" is a guess.
- **Double Diamond:** Discover · Define · Develop · Deliver · Evolve.
- Research sheet: 2 interviews · 5 quotes · 3 insights · 1 HMW.

**Prompt 1 · Discussion guide**
```
Act as an experienced UX researcher.
Context: [project paragraph].
Task: Write a discussion guide for 1:1 interviews.
Format: 7 questions, each with 2 follow-up probes.
Constraints: Non-leading. Past behaviour only. 30 minutes. People I could actually meet.
```
**How to use:** Cut any question that asks "Would you…" or "Do you like…". Run it on 1 person.

**Prompt 2 · Quotes to insights**
```
Act as an experienced UX researcher.
Context: [project paragraph].
Task: Here are my raw quotes: [paste 5 quotes]. Group them into 3 insights.
Format: For each insight: one sentence, which quotes support it, and one How-might-we question.
Constraints: Do not invent quotes. Mark anything that is a guess.
```
**How to use:** Check every insight against the quotes. If no quote supports it, delete it. The HMW tells you which screen to polish first.

**Prompt 3 · Full research synthesis (the Research Prompt Template, used in S6)**
Upload your interview transcripts or recordings-as-text (Otter, Whisper, or paste) to Claude, ChatGPT or Gemini, then send the template's master prompt:
```
# ROLE
You are a senior UX researcher. You have read all the transcripts I uploaded. Synthesise them into a rigorous UX research report. Base every claim on evidence; separate what participants said, what you observed, and what you interpret.
# PROJECT CONTEXT
Project: [name] · Description: [one paragraph] · Domain: [x] · Market: [x] · Stage: [Discovery]
# PARTICIPANTS
Group 1: [who], n = [x], [age range], [key traits]
# RESEARCH QUESTIONS
RQ1: [x]  RQ2: [x]  RQ3: [x]
# TRANSCRIPTS
[x] files, labelled P01, P02… Language: [x]. Method: [interviews]. Gaps: [x]
# PRODUCE
1 Overview · 2 Personas · 3 Findings (headline, evidence, quotes, implication) · 4 Current-state journey map · 5 Hypothesis check · 6 Unexpected findings · 7 Prioritised design opportunities
```
**How to use:** Fill every [bracket]. Upload the files first, then paste. If it stops, reply "continue". Drill in with follow-ups ("go deeper on finding 2"). Check every finding against a quote; the final section feeds your design brief in S6.
**Tip for the files:** name them `P01_transcript.txt`, remove personal details, transcribe audio first.

**Tip** — Write Know / Guess / Find out. Do not ship a guess as a fact.

---

## S3 · Working with AI (0:08–0:12)

**Remember**
- AI is a fast intern. You bring the context. You judge the output.
- Five parts: **Role · Context · Task · Format · Constraints.**
- A one-line prompt gives an average answer. The five-part version gives yours.

**The frame (copy it, reuse it all day)**
```
Act as [role].
Context: [project paragraph].
Task: [one exact deliverable].
Format: [the shape you want].
Constraints: [three rules].
```

**Prompt 2 · Fix round**
```
Only change this: [paste the bad lines and say what is wrong].
Leave everything else exactly as it is.
```
**How to use:** After the first answer, never restart. Paste the bad lines only and say what to change. One change per prompt.

**Prompt 3 · Ask first**
```
Before you answer, ask me up to 5 questions you need to do this well.
```
**How to use:** Add it to the end of any big prompt. Answer the questions, then say "Now do it."

**Tip** — The more specific the constraints, the less you rewrite.

---

## S4 · Open an app: the screen's job (0:12–0:16)

**Remember**
- Phone first. Two questions before you draw: *What is this screen? Why does it exist?* No answer, no frame.
- Job sentence: "A [person] can [task] without [barrier]."
- Screen shape: **job · one fact · one verb.** Big type is the job, small type is the helper.
- If you removed one thing, would the job still work? Remove it.

**Prompt 1 · Job sentence**
```
Act as a UX writer.
Context: [project paragraph]. This screen is: [screen name].
Task: Write the job of this screen in one sentence: "A [person] can [task] without [barrier]."
Then give me the one fact the user needs and the one verb for the button.
Format: Three lines: Job. Fact. Verb.
Constraints: Plain words. One job only.
```
**How to use:** Put the three lines on the screen as heading, helper and button. If the answer has two jobs, split the screen.

**Prompt 2 · Cut list**
```
Act as a critical design reviewer.
Context: [project paragraph]. Here is my screen: [paste screenshot or list every element].
Task: Which elements are not needed for the job of this screen? List what to remove, and why.
Format: A list, most removable first.
Constraints: Do not add anything. Only remove.
```
**How to use:** Remove the top two items in Figma and look again. Keep a removal only if the screen still works.

**Tip** — A screen with two jobs is two screens.

---

## S5 · Name the parts (0:16–0:20)

**Remember — the ten rules**
1. **Simplicity:** one job on the screen.
2. **Consistency:** same control, same place.
3. **Hierarchy:** the user sees the next tap first.
4. **Feedback:** they tap, the UI answers.
5. **Access:** if they can't read it, it is not there.
6. **Clarity:** words they already know.
7. **Control:** they can leave, they can undo.
8. **Recover:** stop the miss, then help fix it.
9. **Quiet:** quiet, not decoration.
10. **Fit:** phone first, still works bigger.

**Parts:** bar · row · card · field · button · sheet · toast · chip · tab.
**Figma:** frame 390 × 844 · instances from the kit · auto layout · name layers.

**Prompt 1 · Describe a screen with part names**
```
Act as a mobile UI designer.
Context: [project paragraph].
Task: List the parts of the [Welcome] screen, top to bottom.
Format: One line per part: part name, exact copy, and what it does.
Constraints: Use only these part names: bar, heading, text, image, card, row, field, button, chip, tab, sheet, toast. One primary button. Max 7 parts.
```
**How to use:** This list is your screen spec. Check it against the Figma frame. Missing part? Add it. Extra part? Cut it.

**Prompt 2 · Rule check**
```
Act as a critical design reviewer.
Context: [project paragraph]. This is the [Welcome] screen: [paste part list or screenshot].
Task: Check it against these ten rules: Simplicity, Consistency, Hierarchy, Feedback, Access, Clarity, Control, Recover, Quiet, Fit.
Format: A table: rule · pass or fail · one fix. Fails first.
Constraints: Max 3 fixes. Do not redesign the screen.
```
**How to use:** Make the three fixes in Figma, then run it again. Stop when there are no fails. This is the polish audit you run in Block 1.

**Tip** — If you cannot name a part, you cannot ask for it. The AI answers the vocabulary you give it.

---

## S6 · User flows (0:20–0:24)

**Remember**
- One user. One task. One happy path. Two goals = two flows.
- Six questions: **Who · Why · Start · Route · Branch · Finish.**
- Flow = text first, then you draw it. Then **Figma Make** turns brief + research into wireframes.

**Prompt 1 · Happy path**
```
Act as a UX flow-mapping partner.
Context: [project paragraph]. My area: [onboarding / search / player …].
Task: Write the happy path for one task: [task].
Format: Numbered steps. Each step: who acts, what they do, what the system shows.
Constraints: Text only, no diagram. Do not invent screens or policies. Ask up to 5 questions first.
```
**How to use:** Each numbered step becomes one screen. Count them. That is the number of screens you build today.

**Prompt 2 · Branches and recovery**
```
Act as a UX flow-mapping partner.
Context: [project paragraph]. Here is my happy path: [paste steps].
Task: Add the decisions, errors and recovery. What can go wrong at each step, and how does the user get back?
Format: For each step: problem, what the user sees, how they continue.
Constraints: Label guesses as assumptions. Max 5 branches.
```
**How to use:** Pick the 1–2 branches that really happen. Add only those today. The rest go on the "next time" list.

**Prompt 3 · Design brief for Figma Make (research report + brief in, design brief out)**
```
Act as a senior product designer.
Context: [project paragraph]. Research report: [paste findings and design opportunities]. Project brief: [paste brief].
Task: Write a design brief I can paste into Figma Make to generate wireframes for the task flow.
Format: Users and task · key screens in order (from my happy path) · parts on each screen · tone · constraints.
Constraints: Mobile first. Only the screens in my flow. Use findings from the report; do not invent research.
```
**How to use:** Paste the output into **Figma Make** and generate the task-flow wireframes. Check each screen against your happy path. Fix with short follow-up prompts, one change at a time. These wireframes are the starting point for today's polish.

**Figma Make · learn it** (shared in S6): Figma Make crash course 2026 (youtu.be/w1IssNgKM28) and the Figma Make "Zero to Expert" playlist (youtube.com/playlist?list=PLXdRMPwB8CHmbSLEKimjJMuvlAQgi09I_).

**Tip** — Unknowns are assumptions, not facts.

---

## Prompts → code (the bridge to Block 3)

Same frame, new role. This is how the recap turns into the build.

**Prompt · Build one screen**
```
Act as a front-end developer building a mobile web app.
Context: [project paragraph]. This is screen [n] of [N]: [step from my happy path].
Task: Build this screen from the attached screenshot.
Format: One HTML file with CSS and JS. 390 px wide, centred on desktop.
Constraints: Parts, top to bottom: [part list with exact copy]. Spacing in multiples of 8. Tap targets at least 44 px. Do not add anything I did not list.
```
**How to use:** Attach the Figma screenshot. Open the result on your phone. Then run the fix round.

---

## Rapid fire (0:24–0:30)

First hand answers. Exact 5 · close 3 · wrong −3.
1. **S1** · What is usability? (effective, efficient, satisfying)
2. **S2** · Why not ask "Do you like it?" (opinion, not past behaviour)
3. **S3** · The five parts of a prompt? (Role, Context, Task, Format, Constraints)
4. **S5** · A screen has ten equal buttons. Which rule? (Simplicity or Hierarchy)
5. **S5** · The user taps and nothing happens. Which rule? (Feedback)

**Close:** "Today's rule: no BUILD, no finish."

---

## Output: Remember sheet

`session-7-remember.html`. Six cards (one per session) plus a "prompts → code" card. Every prompt has a Copy button and a **How to use** line. Kept open all day.
