# AI-simulated Prototype Walkthroughs

> These walkthroughs use fictional personas to inspect interaction risks. They are not recordings of real people and must not be described as human interviews.

## Walkthrough 1 — Large-cohort Instructor

### Context

- Instructor managing approximately 80 online learners.
- Current behavior: checks the LMS periodically and contacts learners after missed deadlines.
- Option order: A → B → C.

### Simulated Behavior

- Selected An first in Option A because the missing-login signal was easy to recognize.
- Read the observed signal but skipped the AI limit on the first pass.
- Scanned the first three learners in Option B, moved one learner up and rejected Chi because the evidence did not appear urgent.
- Opened Binh's report in Option C but noticed that silent learners such as Duy and Ha were not represented.

### Breakdown

The numerical confidence label looked precise without explaining how it was calculated.

### Control And Recovery

Used reorder, reject and restore in Option B.

### Selected Option And Trade-off

Selected **Option B** for faster prioritization, provided that concise evidence replaces unexplained confidence percentages.

### Still Unproven

Whether a real instructor would understand, trust or improve decisions using the ranking.

## Walkthrough 2 — Control-focused Coach

### Context

- Coach managing approximately 40 learners.
- Current behavior: responds to messages and checks completion percentages.
- Option order: B → C → A.

### Simulated Behavior

- Hesitated at confidence percentages in Option B and looked for raw evidence.
- Selected Binh first in Option C because the learner explicitly requested help.
- Noticed the warning that silent learners may be absent.
- Manually inspected An, Duy and Ha in Option A before prioritizing anyone.

### Breakdown

The AI queue could be misunderstood as a dropout prediction rather than a support recommendation.

### Control And Recovery

Rejected one queue item and returned to manual review.

### Selected Option And Trade-off

Selected **Option A**, accepting more manual work in exchange for clearer responsibility and lower automation risk.

### Still Unproven

Whether the preference for manual control remains under greater cohort size and time pressure.

## Walkthrough 3 — Learner-agency Administrator

### Context

- Learner-support administrator managing approximately 100 learners.
- Current behavior: uses messages, email and a manually updated spreadsheet.
- Option order: C → A → B.

### Simulated Behavior

- Opened Binh's self-report and read the learner statement with the supporting activity signal.
- Drafted a check-in, then dismissed Chi's low-confidence report.
- Found Option A slower because it still required deciding where to start.
- Valued silent-learner coverage in Option B but questioned the confidence percentages.

### Breakdown

Option C made explicit reports easy to understand but could hide learners who never self-report.

### Control And Recovery

Dismissed a low-confidence report, selected another report and used reset.

### Selected Option And Trade-off

Selected **Option C**, provided that passive alerts from Option B are added for silent learners.

### Still Unproven

Whether learners would submit honest self-reports and consent to combining them with behavioral data.

## Cross-walkthrough Pattern

- Evidence needs to appear before the decision, not behind a confidence score.
- Numerical confidence may create false precision.
- Reorder, reject, dismiss and reset controls were useful across the three walkthroughs.
- Option A protects control but retains manual workload.
- Option B improves coverage and speed but risks over-trust.
- Option C improves learner agency but misses silent learners.

## Proposed Next Change

Use Option B as the main mechanism, replace numerical confidence with concise evidence and uncertainty labels, and add a visibly separate learner self-report signal from Option C. Keep reorder, reject, manual add and reset controls.

## Still Unproven After Simulation

- Whether real instructors trust or understand the combined queue.
- Whether ranking improves support decisions.
- Whether learners accept behavioral monitoring and submit honest self-reports.
- Whether earlier outreach improves completion outcomes.
