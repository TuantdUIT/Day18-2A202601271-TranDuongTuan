# Group Feedback Synthesis — Roleplay Walkthroughs

> Kết quả dưới đây đến từ ba walkthrough nhập vai, không phải ba phiên test với người dùng thật.

| Nội dung | Walkthrough 1 | Walkthrough 2 | Walkthrough 3 | Pattern hoặc khác biệt |
|---|---|---|---|---|
| First action | Chọn Ha ở A | Xem queue ở B | Mở self-report của Binh ở C | Người dùng bắt đầu từ cơ chế nổi bật nhất của option |
| Breakdown chính | Confidence percentage khó hiểu | AI queue giống dự đoán dropout | Self-report bỏ sót learner im lặng | Cần phân biệt rõ recommendation, evidence và diagnosis |
| Evidence | Đọc lý do trước khi reorder | Tìm evidence trước khi tin ranking | Đọc cả self-report và activity signal | Evidence phải xuất hiện trước hành động chính |
| Recovery | Reorder, reject, restore | Reject rồi quay về manual review | Dismiss và reset | Các control recovery đều cần giữ |
| Option chọn | B | A | C có passive alert | Không có option thắng tuyệt đối |
| Trade-off | Chấp nhận AI gợi ý để tiết kiệm thời gian | Chấp nhận tốn công để giữ quyền kiểm soát | Chấp nhận self-report nhưng cần phủ silent learner | Iteration tiếp theo cần kết hợp ba điểm mạnh |

## Next Change

Giữ Option B làm cơ chế chính để tạo queue nhanh. Thay confidence percentage bằng evidence và uncertainty viết bằng câu ngắn. Bổ sung self-report của Option C thành một loại tín hiệu riêng, đồng thời giữ reorder, reject, manual add và reset.

## Evidence Dẫn Đến Quyết Định

- Người dùng mô phỏng đều tìm evidence trước khi muốn hành động.
- Confidence percentage tạo cảm giác chính xác nhưng không giải thích được nguồn gốc.
- Option A tạo cảm giác kiểm soát tốt nhưng vẫn yêu cầu người dùng tự biết bắt đầu từ đâu.
- Option C dễ hiểu hơn khi learner tự nói vấn đề, nhưng bỏ sót learner im lặng.

## Still Unproven

- Instructor thật có hiểu và tin queue kết hợp hay không.
- Ranking có giúp quyết định hỗ trợ tốt hơn hay không.
- Learner có chấp nhận việc dùng activity data hay không.
- Outreach sớm có làm giảm dropout hay không.
