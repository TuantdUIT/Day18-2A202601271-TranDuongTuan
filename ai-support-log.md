# AI Support Log

## AI Đã Hỗ Trợ Gì?

- Hỗ trợ chuyển ba recording thành transcript có timestamp.
- Hỗ trợ tách `Observed`, `Interpretation` và `Still Unproven`.
- Hỗ trợ tìm pattern chung giữa ba Practice Notes.
- Hỗ trợ đề xuất ba solution mechanisms khác nhau.
- Hỗ trợ dựng prototype HTML/JS cho common context và A/B/C.

## AI Có Thể Sai Hoặc Hời Hợt Ở Đâu?

- Automatic speech recognition có thể nhận sai tên riêng, thuật ngữ LMS và một số câu tiếng Việt.
- Một số claim trong README Day 17 mạnh hơn evidence trong recording.
- Các options ban đầu có nguy cơ chỉ khác giao diện nếu không kiểm tra bằng Distance Check.
- AI không thể tự chứng minh rằng ranking dự đoán dropout chính xác.

## Tôi Đã Kiểm Tra Và Sửa Gì?

- Đối chiếu Trung.m4a với recording trong repo bằng SHA-256.
- Giữ timestamp và đánh dấu candidate quote cần nghe lại.
- Loại các claim không xuất hiện trong audio khỏi evidence chính thức.
- Giữ rõ uncertainty, user control, reject, reorder, dismiss và reset path.
- Không tạo feedback tester giả.

## Phần Do Tôi Tự Quyết Định

- Hypothesis Problem cuối.
- Shared learner fixture.
- Cơ chế Option C.
- Các hành vi sẽ quan sát trong phiên test.
- Next Change sau khi có đủ ba Feedback Notes.
