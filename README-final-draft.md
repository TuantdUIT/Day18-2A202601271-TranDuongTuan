# Track 1 — Day 18

## Thông tin cá nhân và nhóm

- MHV: 2A202601269
- Họ tên: Trần Đức Bảo Trung
- Tên nhóm: Nhóm gì cũng được
- Thành viên: Trần Dương Tuấn, Lại Thế Rin, Trần Đức Bảo Trung
- Case: AI Support Radar

## Hypothesis Problem

Khi theo dõi nhiều learner online, instructor hoặc coach gặp khó khăn trong việc xác định ai cần được hỗ trợ trước vì các tín hiệu hoạt động và kết quả học tập bị phân tán trong các công cụ thủ công và phụ thuộc vào learner tự báo cáo, dẫn đến follow-up thiếu nhất quán, bỏ sót learner có nguy cơ và can thiệp muộn.

Evidence Day 17 được tổng hợp trong `three-practice-notes.md`.

## Three Solution Options

- **Option A:** Instructor chọn learner; AI tóm tắt evidence.
- **Option B:** AI tạo Support Queue; instructor review, reorder hoặc reject.
- **Option C:** Learner self-report kết hợp activity data; instructor phê duyệt triage.

Prototype: `http://localhost:4174/prototype/`

## Đóng góp cá nhân

Tôi chịu trách nhiệm chính Option C, trích xuất evidence từ recording Trung, xây common learner fixture, thiết kế self-report triage, control/recovery và tích hợp prototype A/B/C.

## Feedback Và Next Change

Nhóm đã thực hiện ba walkthrough nhập vai để kiểm tra interaction. Kết quả được ghi trong `roleplay-feedback-notes.md` và `group-feedback-synthesis-final.md`.

Next Change là giữ queue của Option B, thay confidence percentage bằng evidence/uncertainty dễ hiểu, bổ sung self-report của Option C và giữ reorder, reject, manual add, reset.

Các walkthrough là mô phỏng, không phải feedback người dùng thật. Vì vậy chưa thể kết luận solution đã được validated.

## AI Support

AI hỗ trợ transcription, tổng hợp evidence, đề xuất options, build prototype và dựng walkthrough nhập vai. Tôi đã tự kiểm tra lại transcript, loại claim không có trong recording và giữ rõ các điểm chưa được chứng minh.
