# Day 18 — Three-option Design Sheet

## 1. Evidence Continuity

The three Day 17 recordings show a repeated difficulty: instructors and coaches monitor many online learners through dashboards, spreadsheets, learner messages, missed deadlines, or failed assessments, but do not have a consistent way to decide who needs support first.

See [three-practice-notes.md](./three-practice-notes.md) for the timestamped evidence.

## 2. Hypothesis Problem

### Problem Statement

When monitoring many online learners, an instructor or coach struggles to decide who needs support first because learner activity and performance signals are scattered across manual tools and learner self-report, leading to inconsistent follow-up, missed at-risk learners, and late intervention.

### Evidence Supporting The Hypothesis

- All three participants primarily detect difficulty after learner self-report, missed deadlines, or failed assessments.
- All three report manual dashboard or spreadsheet work.
- All three report no clear prioritization criterion.
- All three describe learners who became inactive or left before timely intervention.

### Still Unproven

- Whether AI is the right mechanism.
- Which signals reliably indicate genuine support need.
- Whether instructors trust automated prioritization.
- Whether learners accept monitoring based on activity data.
- Whether earlier outreach improves completion outcomes.

## 3. Comparison Contract

| Component | Shared decision for A/B/C |
|---|---|
| Target user | Instructor or coach managing online learners |
| Situation | Several learners show mixed or incomplete signs of difficulty |
| Task | Decide who to support first and prepare the next support action |
| Desired outcome | A defensible, reviewable support priority for the next intervention |
| Content/data fixture | The same five learner records and the same activity signals |
| Time available | Approximately 30 minutes to review and act |
| Final decision maker | Instructor/coach |

## 4. Shared Content/Data Fixture

The prototype will use the same five learner records in all options. These are fictionalized test fixtures based on patterns from Day 17, not real learner data.

| Learner | Signals |
|---|---|
| An | Previously active; no login for 8 days; one missed deadline; quiz score declining |
| Binh | Sends messages regularly; quiz score low; asks for help directly |
| Chi | Logs in but watches less content; no missed deadline; quiz score stable |
| Duy | No group interaction for 14 days; no quiz attempt; last activity declining |
| Ha | Two missed deadlines; activity dropped sharply; no self-report |

The desired task is:

> You have 30 minutes today. Use this option to decide who you would support first and what you would do next.

## 5. Solution Options

### Option A — Instructor-led Review With AI Evidence Summary

#### Mechanism

The instructor chooses filters or a learner manually. AI summarizes the selected learner's recent signals and identifies questions to verify. AI does not rank the entire learner list.

#### User Does

- Selects the learner or filter to inspect.
- Reviews the evidence summary.
- Decides whether the learner needs support.
- Chooses the next action.

#### AI Does

- Summarizes activity, deadline, and assessment signals.
- Points out missing or conflicting evidence.
- Suggests questions for the instructor to verify.

#### Trigger

The instructor opens the dashboard and selects a learner or signal filter.

#### Main Trade-off

High instructor control and lower automation risk, but the instructor still has to decide where to start.

### Option B — Explainable AI Support Queue

#### Mechanism

AI ranks the five learners into a support queue, shows the evidence and uncertainty behind each position, and lets the instructor accept, reorder, or reject the queue.

#### User Does

- Reviews the top-ranked learners.
- Opens evidence and uncertainty.
- Accepts, reorders, rejects, or manually adds a learner.
- Chooses the next support action.

#### AI Does

- Combines activity, deadline, and assessment signals.
- Produces a ranked queue.
- Explains the main reasons for each ranking.
- Marks low-confidence cases.

#### Trigger

The instructor asks AI to generate today's support queue.

#### Main Trade-off

Fast prioritization at scale, but the instructor may over-trust an incorrect ranking.

### Option C — Learner Self-Report Plus AI Triage

#### Mechanism

Learners can send a structured difficulty signal. AI groups self-reports with activity data and drafts a support queue; the instructor reviews the queue before contacting anyone.

#### User Does

- Reviews learner-reported difficulty and supporting activity signals.
- Decides whether the report is actionable.
- Approves, edits, or dismisses the suggested queue.
- Chooses the outreach action.

#### AI Does

- Summarizes learner self-reports.
- Groups similar issues.
- Combines self-report with activity data.
- Drafts a support queue and outreach reason.

#### Trigger

A learner submits a structured "I am struggling" signal, or the instructor opens the triage inbox.

#### Main Trade-off

The learner has more agency and the signal may be more interpretable, but silent learners can still be missed.

## 6. Distance Check

- A differs from B because A starts with the instructor choosing whom to inspect, while B starts with AI ranking the whole queue.
- B differs from C because B infers priority mainly from platform activity and performance signals, while C gives learner self-report a central role before AI triage.
- A differs from C because A is instructor-led and works without learner participation, while C depends on a learner-generated signal before AI prepares the queue.

## 7. Human–AI Decision Table

| Decision | Option A | Option B | Option C |
|---|---|---|---|
| User role | Selects and judges learner | Reviews and controls AI queue | Reviews learner report plus AI triage |
| AI role | Summarizes selected evidence | Ranks queue and explains reasons | Groups reports and drafts queue |
| AI Act/Ask/Don't Act | Ask: wait for instructor decision | Act with preview: generate queue, never contact learner | Ask: draft queue, instructor approves outreach |
| Capability/limit | AI only summarizes available signals | Ranking is a recommendation, not a diagnosis | Silent learners may be absent from the queue |
| Evidence | Activity, deadlines, quiz history | Same signals plus ranking reasons | Self-report plus activity signals |
| Uncertainty | Missing-data warning | Confidence label and conflicting-signal warning | Report quality and missing-self-report warning |
| Control | Change learner/filter; dismiss summary | Reorder, reject, edit, regenerate | Edit, dismiss, request more information |
| Recovery | Return to learner list | Undo queue changes and return to manual list | Remove report from queue and continue manually |

## 8. Prototype Scope

Each option will contain three states:

```text
Common learner list and task
        -> critical AI/human interaction
        -> priority decision and next support action
```

The prototype will not send real messages, store real learner data, calculate a real risk model, or claim to predict dropout.

## 9. Decisions To Confirm Before Build

- [ ] Group accepts the provisional Hypothesis Problem.
- [ ] Group accepts the shared five-learner fixture.
- [ ] Option A owner:
- [ ] Option B owner:
- [ ] Option C owner:
- [ ] Prototype tool: HTML/JavaScript or Figma.
- [ ] Common support action shown after prioritization: call, message, or schedule a check-in.
