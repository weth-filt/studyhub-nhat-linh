# Sổ tay ôn thi cấp tốc trong StudyHub

Mở `#/subjects/eng104/review`. Từ màn hình rộng 1280px, sổ tay ở trái, bài tập ở giữa, danh sách câu ở phải. Hai cột ngoài có thể thu gọn. Ở màn hình hẹp hơn, dùng nút **Sổ tay ôn thi cấp tốc**; dưới 900px, danh sách câu cũng dùng bảng trượt riêng. Chỉ một bảng mở tại một thời điểm. Nhấn Escape hoặc nút đóng để quay lại, chọn số câu trong bảng điều hướng sẽ đóng bảng và chuyển câu.

Ba chế độ: **Ôn cấp tốc** mặc định hiển thị công thức trước, sau đó mẹo nhận diện/loại trừ, bẫy, bảng và ví dụ; **Bảng công thức** gom đủ 295 dòng theo chương; **Lý thuyết đầy đủ** giữ nguyên 25 chương và 94 mục gốc. Công thức/ID và ví dụ được tham chiếu từ dữ liệu chi tiết, không tự cắt văn bản thành bản ôn nhanh. Lớp ôn nhanh có 183 công thức trọng tâm tham chiếu, 75 mẹo, 55 lưu ý về bẫy, 34 bảng (172 hàng), cùng bảng đủ 12 thì được ghép từ dữ liệu thì gốc và nhận diện đã biên soạn.

Danh sách ôn cấp tốc/công thức hiển thị trực tiếp theo ba nhóm A ưu tiên, B dễ nhầm, C bổ sung. Mở chương để đọc, nút cuối chương đưa về lý thuyết đầy đủ. Hai mục chung đầu sổ tay: **Mẹo nhận diện đáp án** (6 bước và 14 dấu hiệu có giới hạn áp dụng), **Bẫy đề thi cần nhớ** (18 lỗi kèm sửa và lý do). Thứ tự ưu tiên không phải dự đoán đề thi.

Tìm kiếm nhận tiếng Việt có/không dấu, công thức, từ khóa, ví dụ, bảng ôn nhanh, mẹo và bẫy, toàn bộ lý thuyết đầy đủ. Kết quả ghi rõ “Ôn cấp tốc” hoặc “Lý thuyết đầy đủ”; chọn kết quả mở chế độ và chương/mục tương ứng, cuộn đến nội dung khớp khi có thể. Bộ lọc chuyên đề nằm trong mục thu gọn ở vùng cuộn, không chiếm header điện thoại. Header điện thoại giữ tiêu đề/đóng, tìm kiếm, ba nút chế độ.

Nút **Chưa nhớ/Đã nhớ** đánh dấu riêng từng công thức, dùng cùng khóa ổn định ở ba chế độ. Bật **Chỉ công thức chưa nhớ** để lọc các dòng công thức; bảng so sánh và mẹo vẫn có thể đọc trong chế độ cấp tốc. Bộ lọc không đổi dữ liệu làm bài. Cơ chế sao lưu JSON hiện có mang theo trạng thái ghi nhớ; chưa đồng bộ tài khoản.

**Lưu kiến thức**, **Đánh dấu đã học**, chuyên đề gần đây và vị trí cuộn được lưu trong `studyhub.state`, cùng cơ chế sao lưu hiện có. Nút sao chép dùng clipboard trình duyệt và báo khi bị chặn. Phím `Alt+G` mở/thu sổ tay. Đổi câu không đổi chuyên đề đang đọc. Gợi ý và giải thích đáp án vẫn ở bài tập; khi làm bài kiểm tra không có sổ tay/gợi ý/lời giải trước nộp.

## Phạm vi và số lượng

25 chương: từ loại; cấu trúc câu; danh từ; đại từ; mạo từ; từ hạn định; lượng từ; tính từ; trạng từ; so sánh; thì; hòa hợp chủ–vị; động từ khuyết thiếu; V-ing/to V; cụm động từ; giới từ; liên từ; bị động; điều kiện; quan hệ; tường thuật; câu hỏi/câu hỏi đuôi; ước muốn/sở thích; biến đổi câu; cấu tạo từ/lỗi thường gặp.

94 mục, 295 dòng công thức/quy tắc, 194 ví dụ có bản dịch, 94 lỗi kèm sửa và lý do. Có 46 bảng: 25 bảng tổng kết chương và 21 bảng kiến thức/so sánh. Số lượng không tính bảng ký hiệu hoặc dòng ví dụ trong bảng. Riêng chương thì có đủ khẳng định, phủ định, nghi vấn của 12 thì, cách nói tương lai khác và bảng động từ bất quy tắc. Số liệu được đếm từ dữ liệu thực bởi `node scripts/validate-handbook.mjs`.

Nội dung tiếng Việt và ví dụ được biên soạn bổ trợ theo yêu cầu, không thay đổi 72 câu/đáp án hay 14 chuyên đề nguồn. Chưa có xác nhận toàn bộ 25 chương là chương trình ENG 104 chính thức. Không phải tài liệu bao quát mọi ngoại lệ ngôn ngữ hoặc đề thi chính thức. Người dùng có thể xuất JSON ở Cài đặt để chuyển trạng thái đọc sang thiết bị khác; chưa đồng bộ tài khoản.

## Kiểm tra chất lượng và tài liệu đối chiếu

`npm.cmd run validate` kiểm tra cả ngân hàng và sổ tay: ID duy nhất, nội dung bắt buộc, bản dịch, highlight đúng chuỗi, bảng đủ cột, tổng kết khớp công thức, không trùng định nghĩa hoặc placeholder, đủ ba dạng của 12 thì. Kiểm tra tự động xác nhận cấu trúc và tính nhất quán, không thay thế thẩm định ngôn ngữ. Đã rà soát các cấu trúc và ngoại lệ quan trọng khi biên soạn, đối chiếu thêm nguồn gốc dưới đây. Chưa có biên tập độc lập bởi giảng viên ENG 104.

Validate ôn nhanh kiểm tra đủ 25 chương, mỗi chương có công thức tham chiếu hợp lệ, mẹo/bẫy/bảng/ví dụ; ba nhóm phủ đủ chương đúng một lần; đủ nội dung nhận diện của 12 thì. Bản lưu cũ được nâng cấp trên bản sao sang chế độ cấp tốc khi chưa có `quickReviewVersion`, giữ chương/mục/vị trí/đã học/bookmark. Không sửa 389 câu, đáp án hoặc học liệu chi tiết gốc. Mục tiêu tra trong 5–15 giây là định hướng thiết kế, chưa có thử nghiệm người dùng để đo thời gian thực tế.

- [Cambridge: Articles](https://dictionary.cambridge.org/grammar/british-grammar/articles).
- [British Council: Present perfect](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect).
- [Cambridge: Future perfect continuous](https://dictionary.cambridge.org/grammar/british-grammar/future-perfect-continuous).
- [British Council: Conditionals](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second).
- [Cambridge: Must and have to](https://dictionary.cambridge.org/grammar/british-grammar/have-to-and-must).
- [Cambridge: Verb patterns](https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb-infinitive-or-verb-ing).
- [Cambridge: Reported speech](https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech).
- [British Council: Reporting verbs](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/patterns-reporting-verbs).
- [British Council: Possessive pronouns](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/possessives-pronouns).

Nguồn tham khảo cũng có trong cuối sổ tay. Không sao chép nguyên bài; định nghĩa, ví dụ và bản dịch trong ứng dụng được viết riêng.

## Các file của thay đổi

Tạo mới: `src/features/handbook/{types.ts,search.ts,Handbook.tsx,SectionContent.tsx,Workspace.tsx,ReviewBoundary.tsx,workspace.css,data/index.ts,data/foundations.ts,data/verbs.ts,data/clauses.ts}`; `scripts/{handbook-quality.mjs,validate-handbook.mjs}`; `tests/handbook.test.ts`; `tests/e2e/handbook.spec.ts`; tài liệu này và ảnh đại diện `docs/screenshots/handbook-*.png`.

Chỉnh sửa: `src/{App.tsx,learning.tsx,core.ts}`; `package.json`; `scripts/verify-deployment.mjs`; `README.md`; `docs/{ARCHITECTURE.md,DATA_SCHEMA.md,VERIFICATION.md}`. Các ngân hàng câu hỏi và dữ liệu môn cũ được giữ nguyên.

Lượt ôn cấp tốc thêm `src/features/handbook/{FormulaList.tsx,QuickContent.tsx,QuickGuides.tsx,quick-review.css,quick/types.ts,quick/foundations.ts,quick/verbs.ts,quick/clauses.ts,quick/index.ts,quick/strategy.ts}`. Chỉnh `Handbook.tsx`, `SectionContent.tsx`, `Workspace.tsx`, `search.ts`, `src/core.ts`, hai script validate, script kiểm tra triển khai, unit/E2E và các tài liệu liên quan. Ba module lý thuyết chi tiết trong `data/` được giữ nguyên.

Chạy phát triển: `npm.cmd install`, `npm.cmd run dev`; kiểm tra: `npm.cmd run validate`, `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, `npm.cmd run build`, `npm.cmd run test:e2e`. Kết quả thực tế ở `docs/VERIFICATION.md`.
