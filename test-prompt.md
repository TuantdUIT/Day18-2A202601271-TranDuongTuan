# Day 18 — Test Prompt And Observation Focus

## Relevant Context

Ask this once, before opening the prototype:

> Gần đây bạn có từng phải theo dõi nhiều người học hoặc đồng nghiệp, nhưng không biết ai cần được hỗ trợ trước không?

If the tester has no relevant context, continue the test but do not make a strong value claim from that session.

## Opening Script

> Chúng mình đang thử ba cách thiết kế, không kiểm tra bạn. Không có câu trả lời đúng hoặc sai. Bạn hãy tự thao tác và nói to điều mình đang nghĩ; mình sẽ cố gắng không hướng dẫn.

## Outcome Task

> Bạn đang hỗ trợ một cohort Python online và có 30 phút hôm nay. Hãy dùng từng phương án A, B và C để quyết định learner nào bạn sẽ hỗ trợ trước và chuẩn bị hành động tiếp theo.

Do not explain which button to press or what each option is intended to prove.

## Option Order

Use a different order for each tester to reduce order effects:

- Tester 1: A → B → C
- Tester 2: B → C → A
- Tester 3: C → A → B

Keep the same learner fixture, task and desired outcome.

## Observation Focus

Record behavior before interpretation:

1. First action: which learner, report or control did the tester open first?
2. Hesitation: where did the tester pause, reread, ask for help or express doubt?
3. Evidence: did the tester inspect the reason, source or uncertainty?
4. Misunderstanding: what did the tester think the AI had done?
5. Control/recovery: did the tester reorder, reject, dismiss, reset or continue manually?
6. Option choice: which option did the tester prefer and what trade-off did they state?

## Rescue Prompts

Use only when the tester is stuck:

- “Bạn cứ nói to suy nghĩ của mình nhé.”
- “Bạn sẽ làm gì tiếp theo?”
- “Theo bạn, nó nên hoạt động như thế nào?”

Do not narrate the interface, explain icons, or defend the design.

## Timing

| Time | Activity |
|---|---|
| 0–2 min | Context and opening script |
| 2–14 min | Tester uses A/B/C, about 4 min each |
| 14–18 min | Compare choices and trade-offs |
| 18–20 min | Complete one Feedback Note |
