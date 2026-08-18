# Track 1 — Day 18

## 1. Thông Tin Cá Nhân Và Nhóm

- MHV: 2A202601269
- Họ tên: Trần Đức Bảo Trung
- Tên nhóm: Nhóm gì cũng được
- Thành viên: Trần Dương Tuấn, Lại Thế Rin, Trần Đức Bảo Trung
- Case: AI Support Radar

## 2. Hypothesis Problem

Khi monitoring nhiều learner online, instructor hoặc coach gặp khó khăn trong việc xác định ai cần được hỗ trợ trước vì các tín hiệu hoạt động và kết quả học tập bị phân tán trong các công cụ thủ công và phụ thuộc vào learner tự báo cáo, dẫn đến follow-up thiếu nhất quán, bỏ sót learner có nguy cơ và can thiệp muộn.

Evidence từ ba recording được tổng hợp tại `three-practice-notes.md`.

## 3. Three Solution Options

- Option A: Instructor chọn learner; AI tóm tắt evidence và nêu câu hỏi cần kiểm tra.
- Option B: AI tạo Support Queue có ranking, evidence và uncertainty; instructor review, reorder hoặc reject.
- Option C: Learner self-report được kết hợp với activity data; AI draft triage queue; instructor phê duyệt trước khi liên hệ.

## 4. Đóng Góp Của Tôi Trong Nhóm

- Chịu trách nhiệm chính Option C — Learner Self-report Plus AI Triage.
- Trích xuất và tổng hợp evidence từ recording Trung.
- Xây common context, shared learner fixture và reset flow.
- Thiết kế evidence, uncertainty, control và recovery cho Option C.
- Tích hợp prototype HTML/JS chung A/B/C.
- Review kết quả AI-simulated Walkthrough 3 và tổng hợp limitation.

## 5. Prototype Feedback

Nhóm thực hiện ba AI-simulated walkthrough bằng fictional personas để kiểm tra interaction risk. Đây không phải human interview.

- Walkthrough 1 chọn B vì tốc độ và queue có thể chỉnh sửa.
- Walkthrough 2 chọn A vì muốn giữ quyền lựa chọn ban đầu.
- Walkthrough 3 chọn C nhưng yêu cầu thêm passive alerts cho silent learners.

### Group Next Change

Giữ Option B làm cơ chế chính, thay numerical confidence bằng evidence và uncertainty ngắn gọn, đồng thời thêm learner self-report từ Option C dưới dạng signal riêng biệt. Giữ reorder, reject, manual add và reset.

### Still Unproven

- Real instructors có hiểu và tin queue kết hợp hay không.
- Ranking có cải thiện quyết định hỗ trợ hay không.
- Learner có chấp nhận behavioral monitoring và self-report hay không.
- Outreach sớm có cải thiện completion outcome hay không.

## 6. AI Support Log

AI hỗ trợ transcription, evidence extraction, solution options, prototype implementation và simulated walkthrough. Học viên giữ trách nhiệm kiểm tra transcript, xác nhận contribution và không trình bày simulated personas như người tham gia thật.
