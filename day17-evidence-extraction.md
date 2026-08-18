# Day 17 Evidence Extraction

## Source And Reliability

- Source: `interview/recording.m4a` from the Day 17 repository.
- Duration: approximately 6 minutes 58 seconds.
- Participant described himself as an instructor for an online Python course, managing approximately 80 learners.
- Transcript method: `faster-whisper-small`, Vietnamese, CPU inference.
- Reliability note: behavioral claims below are supported by timestamped speech. Quoted wording is lightly normalized from automatic speech recognition and must be checked against the audio before being submitted as an exact quote.

## Practice Note 1

### Tester / Context

The participant is an instructor for an online Python course and manages approximately 80 learners. He uses the center's LMS to track progress and Zalo to communicate with learners. `[00:27-00:39]`

### Situation

The instructor needs to detect learners who are struggling or becoming inactive while managing a class of approximately 80 learners.

### Observed Story

- A learner who had previously submitted work on time and received good quiz scores stopped interacting for two weeks. `[00:49-01:02]`
- The instructor detected the issue only after manually checking the LMS and seeing that the submission deadline had passed by three days. `[01:17-01:32]`
- Messages through Zalo and email received no response. The learner responded after the instructor called and explained that a health issue required a temporary break. `[01:02-01:11]`
- The instructor extended the deadline, and the learner later returned and completed the course. `[01:35-01:52]`

### Current Detection Behavior

- The instructor mainly knows that a learner is struggling when the learner contacts him or when a deadline passes without a submission. `[02:07-02:25]`
- The LMS dashboard shows completion percentages, but checking approximately 80 learner records requires manual work. `[02:28-02:41]`
- He checks the dashboard only when he has time, approximately once or twice per week. `[02:39-02:45]`

### Workarounds

- Manually check missed deadlines in the LMS.
- Wait for learners to contact the instructor.
- Contact learners through Zalo, email, or phone after noticing inactivity.
- Respond first to learners who send messages or to learners the instructor recognizes more easily. `[03:46-03:59]`

### Barriers

- The dashboard presents many numbers but does not make it clear where to begin. `[02:50-02:59]`
- The instructor said he did not know who needed help first. `[02:59-03:06]`
- He did not have specific prioritization criteria. `[03:46-03:55]`
- Temporary inactivity is difficult to distinguish from a learner who is genuinely at risk. `[03:03-03:13]`

### Consequences

- In one recent case, five learners showed signs of decline. The instructor contacted only two or three, forgot the remaining learners because he was busy, and two of the uncontacted learners later left. `[03:17-03:36]`
- The instructor described another learner whose difficulty was noticed only after failing a midterm exam, despite having been quiet since the beginning of the course. `[04:19-04:36]`
- Another previously engaged learner gradually interacted less and then disappeared. The instructor initially assumed the learner was studying independently. `[05:15-05:57]`
- The instructor expressed self-blame and helplessness after realizing that earlier detection might have allowed him to help. `[06:02-06:14]`

### Provisional Quotes

These are normalized ASR excerpts. Listen to the timestamp before treating them as exact quotes.

> "Mình chủ yếu biết khi họ tự liên lạc với mình, hoặc khi deadline đã qua mà họ không nộp. Ngoài ra mình không còn cách nào biết trước được." `[02:13-02:25]`

> "Nhiều khi mình mở dashboard lên thì thấy toàn số, không biết bắt đầu từ đâu. Mình không biết ai cần được giúp đỡ trước." `[02:50-03:03]`

> "Mình không có tiêu chí cụ thể để ưu tiên đâu. Ai nhắn tin cho mình thì mình trả lời thôi." `[03:46-03:55]`

> "Mình luôn muốn giúp hết nhưng không thể hỗ trợ hết được 80 người." `[04:03-04:10]`

> "Mình cũng tự nhận lỗi về phía mình... Nếu mình biết sớm hơn thì có thể làm được điều đó. Cảm giác khá là bất lực." `[06:02-06:14]`

### Evidence That Supports The Day 18 Problem

1. Detection is reactive: the instructor usually learns about difficulty after self-reporting or a missed deadline.
2. Monitoring is manual and infrequent because the instructor manages approximately 80 learners.
3. The dashboard provides data but not a clear prioritization decision.
4. The instructor uses inconsistent priority rules, including familiarity and who messages first.
5. Delayed or forgotten outreach was associated with learners leaving the course.

### Interpretation

The instructor may need help converting scattered learner activity signals into a reviewable priority list. The evidence supports both the Blind Spot and Priority Paralysis hypotheses, but it does not yet establish that an AI-generated ranking is accurate, trusted, or better than rule-based or learner-led alternatives.

### Still Unproven

- Whether the same behavior appears across other instructors or courses.
- Whether the participant's experience is representative of instructors managing fewer or more learners.
- Which signals reliably distinguish temporary inactivity from genuine dropout risk.
- Whether instructors trust AI-generated risk scores or recommendations.
- Whether earlier outreach improves completion outcomes.
- Whether learner consent or privacy concerns affect the use of behavioral data.

## Recommended Hypothesis Problem Draft

When managing approximately 80 online learners, an instructor struggles to decide who needs support first because progress signals are scattered and the LMS does not provide a clear, reliable prioritization method, leading to inconsistent follow-up, missed at-risk learners, and late intervention.

Vietnamese version:

> Khi đang theo dõi khoảng 80 learner trong một khóa học online, instructor gặp khó khăn trong việc xác định ai cần được hỗ trợ trước vì các tín hiệu tiến độ phân tán và LMS không cung cấp cách ưu tiên rõ ràng, đáng tin cậy, dẫn đến follow-up thiếu nhất quán, bỏ sót learner có nguy cơ và can thiệp muộn.

## Claims In Day 17 README Requiring Correction

The following claims were not found in the recording and should not be presented as observed evidence unless another Practice Note supports them:

- The coach intentionally avoided checking the progress list because he was afraid of seeing a high dropout number.
- The participant was named "Coach Minh". The recording introduction appears to address the participant as "anh Hoàng".
- The participant experienced "trauma". The recording supports self-blame and helplessness, but "trauma" is a stronger interpretation not stated by the participant.

The recording does support the claims that monitoring is manual, the instructor lacks clear prioritization criteria, some learners become inactive without early detection, and delayed outreach creates emotional and operational costs.
