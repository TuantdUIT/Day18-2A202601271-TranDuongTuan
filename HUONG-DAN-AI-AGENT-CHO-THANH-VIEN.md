# Hướng dẫn AI Agent hoàn thiện bài Day 18 cho thành viên nhóm

## Cách sử dụng file này

Thành viên gửi file này cho AI agent và nói:

> Hãy đọc toàn bộ file `HUONG-DAN-AI-AGENT-CHO-THANH-VIEN.md`, kiểm tra các artifact Day 18 được cung cấp, sau đó tạo và hoàn thiện repository cá nhân của tôi theo đúng hướng dẫn. Hãy thay thông tin theo thành viên tôi chọn, kiểm tra link và báo rõ những việc tôi còn phải làm thủ công.

Trước khi bắt đầu, thành viên cần nói mình là ai:

```text
Tôi là: Trần Dương Tuấn
```

hoặc:

```text
Tôi là: Lại Thế Rin
```

## Yêu cầu dành cho AI agent

Bạn đang hỗ trợ một thành viên hoàn thiện repository cá nhân cho bài Track 1 — Day 18, case **AI Support Radar**.

Hãy thực hiện công việc trong workspace của thành viên. Trước khi sửa file:

1. Đọc toàn bộ file hướng dẫn này.
2. Đọc các shared artifacts được cung cấp.
3. Kiểm tra repository hiện tại có file hoặc thay đổi nào của người dùng không.
4. Không xóa hoặc ghi đè thay đổi không liên quan.
5. Không tạo feedback người dùng thật, quote thật hoặc bằng chứng thật nếu không có dữ liệu nguồn.
6. Các walkthrough hiện tại là roleplay và phải tiếp tục được ghi rõ là roleplay, không phải human interview.

## Thông tin nhóm

- Tên nhóm: Nhóm gì cũng được
- Case: AI Support Radar
- Thành viên:
  - Trần Dương Tuấn — 2A202601271
  - Lại Thế Rin — 2A202601665
  - Trần Đức Bảo Trung — 2A202601269

## Hypothesis Problem chung

> Khi theo dõi nhiều learner online, instructor hoặc coach gặp khó khăn trong việc xác định ai cần được hỗ trợ trước vì các tín hiệu hoạt động và kết quả học tập bị phân tán trong các công cụ thủ công và phụ thuộc vào learner tự báo cáo, dẫn đến follow-up thiếu nhất quán, bỏ sót learner có nguy cơ và can thiệp muộn.

## Three Solution Options chung

### Option A — Instructor-led Review

Instructor tự chọn learner cần xem. AI tóm tắt activity, deadline, quiz signal và nêu phần dữ liệu còn thiếu. Instructor quyết định có ưu tiên learner hay không.

### Option B — Explainable AI Support Queue

AI tạo queue gợi ý dựa trên activity, deadline và quiz signal. Instructor có thể xem evidence, reorder, reject, manual add và reset.

### Option C — Learner Self-report Plus AI Triage

Learner gửi self-report. AI kết hợp self-report với activity data và draft triage queue. Instructor review trước khi liên hệ.

## Shared Next Change

Giữ Option B làm cơ chế chính. Thay confidence percentage bằng evidence và uncertainty viết bằng câu ngắn. Thêm self-report của Option C thành một loại tín hiệu riêng. Giữ reorder, reject, manual add và reset.

## Shared Still Unproven

- Instructor thật có hiểu và tin queue kết hợp hay không.
- Ranking có giúp quyết định hỗ trợ tốt hơn hay không.
- Learner có chấp nhận behavioral monitoring và self-report hay không.
- Outreach sớm có cải thiện completion outcome hay không.

## Shared artifacts cần tìm hoặc sao chép

AI agent cần tìm các file sau trong thư mục được thành viên cung cấp:

```text
three-practice-notes.md
three-option-design-sheet.md
prototype-link.md
roleplay-feedback-notes.md
group-feedback-synthesis-final.md
ai-support-log.md
prototype/
```

Nếu file có tên khác nhưng nội dung tương đương, hãy dùng file đúng nội dung và ghi lại mapping trong phần bàn giao.

Không sao chép:

```text
.transcribe-venv/
model cache
temporary server files
recording audio nếu đề không yêu cầu
```

## Trường hợp thành viên là Trần Dương Tuấn

### Repository name

```text
Track1_Day18_2A202601271_TranDuongTuan
```

### Thông tin cá nhân

- MHV: 2A202601271
- Họ tên: Trần Dương Tuấn
- Option chịu trách nhiệm chính: Option A
- Day 17 contribution: Recording Tuấn và Practice Note 2

### Đóng góp cần ghi trong README

Viết ở ngôi thứ nhất, nội dung đơn giản:

> Tôi cung cấp recording Day 17 và Practice Note 2. Tôi chịu trách nhiệm chính Option A, tập trung vào learner selection, AI evidence summary, manual decision và recovery khi instructor không đồng ý với AI.

### Feedback Note cá nhân

Ưu tiên dùng file:

```text
prototype-feedback-note-tuan-final.md
```

Nếu file không có, trích Walkthrough 1 từ `roleplay-feedback-notes.md` và tạo `prototype-feedback-note.md`.

Feedback phải ghi rõ:

> Đây là walkthrough nhập vai, không phải phiên test với người dùng thật.

## Trường hợp thành viên là Lại Thế Rin

### Repository name

```text
Track1_Day18_2A202601665_LaiTheRin
```

### Thông tin cá nhân

- MHV: 2A202601665
- Họ tên: Lại Thế Rin
- Option chịu trách nhiệm chính: Option B
- Day 17 contribution: Recording Rin và Practice Note 3

### Đóng góp cần ghi trong README

Viết ở ngôi thứ nhất, nội dung đơn giản:

> Tôi cung cấp recording Day 17 và Practice Note 3. Tôi chịu trách nhiệm chính Option B, tập trung vào ranking, evidence, uncertainty, reorder, reject và quyền quyết định cuối của instructor.

### Feedback Note cá nhân

Ưu tiên dùng file:

```text
prototype-feedback-note-rin-final.md
```

Nếu file không có, trích Walkthrough 2 từ `roleplay-feedback-notes.md` và tạo `prototype-feedback-note.md`.

Feedback phải ghi rõ:

> Đây là walkthrough nhập vai, không phải phiên test với người dùng thật.

## Cấu trúc repository cá nhân bắt buộc

AI agent cần tạo hoặc hoàn thiện cấu trúc:

```text
Track1_Day18_MHV_HoVaTen/
├── README.md
├── three-option-design-sheet.md
├── prototype-link.md
├── prototype-feedback-note.md
├── group-feedback-synthesis.md
├── ai-support-log.md
└── prototype/
    ├── index.html
    ├── styles.css
    └── script.js
```

Có thể bổ sung:

```text
three-practice-notes.md
roleplay-feedback-notes.md
test-prompt.md
```

## Nội dung README bắt buộc

README phải có sáu phần:

1. Thông tin cá nhân và nhóm.
2. Hypothesis Problem.
3. Three Solution Options và prototype link.
4. Đóng góp cá nhân.
5. Prototype Feedback, Group Next Change và Still Unproven.
6. AI Support Log.

Không ghi chung chung như “tham gia làm bài”. Ghi đúng option, recording, Practice Note và interaction mà thành viên phụ trách.

## Yêu cầu với AI Support Log

Tạo AI Support Log riêng cho thành viên, gồm:

### AI đã hỗ trợ gì?

- Chuẩn hóa cấu trúc repository.
- Tổng hợp shared artifacts.
- Viết README theo đóng góp cá nhân.
- Kiểm tra link và file Markdown.

### AI có thể sai ở đâu?

- Transcript có thể nhận sai tên riêng hoặc thuật ngữ.
- Roleplay walkthrough không phải feedback người thật.
- AI không chứng minh được ranking chính xác hoặc solution đã validated.

### Thành viên đã tự kiểm tra gì?

- Thông tin cá nhân và MHV.
- Recording và Practice Note thuộc về mình.
- Option và đóng góp cá nhân.
- Link prototype và quyền truy cập.
- Nhãn roleplay trong Feedback Note.

Không viết rằng thành viên đã tự kiểm tra nội dung nếu họ chưa thực sự kiểm tra. Để checklist chưa đánh dấu và yêu cầu thành viên xác nhận.

## Prototype link

Nếu chỉ có local prototype, có thể kiểm tra bằng:

```powershell
python -m http.server 4174
```

và mở:

```text
http://localhost:4174/prototype/
```

Tuy nhiên, link localhost không dùng để nộp. AI agent cần:

1. Tìm public deployment hiện có; hoặc
2. Chuẩn bị GitHub Pages; hoặc
3. Ghi rõ deployment là việc thành viên còn phải thực hiện.

Không tự push, publish hoặc thay đổi repository từ xa nếu thành viên chưa yêu cầu hoặc chưa cung cấp quyền.

## Kiểm tra chất lượng trước khi bàn giao

AI agent phải kiểm tra:

- [ ] Repository đúng tên theo thành viên.
- [ ] README đúng MHV và họ tên.
- [ ] Case là AI Support Radar.
- [ ] Hypothesis Problem giống artifact chung.
- [ ] A/B/C khác mechanism, không chỉ khác giao diện.
- [ ] README ghi đúng đóng góp cá nhân.
- [ ] Feedback Note đúng walkthrough được phân công.
- [ ] Feedback Note giữ nhãn roleplay.
- [ ] Group Synthesis có một Next Change.
- [ ] Still Unproven không bị viết thành kết luận đã validated.
- [ ] Prototype HTML, CSS và JavaScript tồn tại.
- [ ] JavaScript không có lỗi syntax.
- [ ] Không commit `.transcribe-venv` hoặc model files.
- [ ] Public prototype link được kiểm tra hoặc được ghi rõ là còn thiếu.

## Lệnh kiểm tra gợi ý

Tùy môi trường, AI agent có thể dùng:

```powershell
node --check prototype\script.js
Get-ChildItem -Recurse -File
git status --short
git diff --check
```

Không chạy lệnh xóa, reset hoặc ghi đè thay đổi của thành viên.

## Kết quả AI agent cần bàn giao

Sau khi hoàn tất, báo cho thành viên:

1. Repository đã tạo hoặc cập nhật ở đâu.
2. Danh sách file đã tạo hoặc chỉnh sửa.
3. Option và contribution đã ghi trong README.
4. Kết quả kiểm tra prototype và Markdown.
5. Link public hiện có hay chưa.
6. Những việc thành viên bắt buộc tự xác nhận trước khi nộp.

Không tuyên bố bài hoàn thành tuyệt đối nếu public link, thông tin cá nhân hoặc contribution chưa được thành viên kiểm tra.
