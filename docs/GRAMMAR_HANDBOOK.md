# Sổ tay ngữ pháp trong StudyHub

Mở `#/subjects/eng104/review`. Từ màn hình rộng 1280px, lý thuyết ở trái, bài tập ở giữa, danh sách câu ở phải. Hai cột ngoài có thể thu gọn. Ở màn hình hẹp hơn, dùng nút **Sổ tay lý thuyết**; dưới 900px, danh sách câu cũng dùng bảng trượt riêng. Chỉ một bảng mở tại một thời điểm. Nhấn Escape hoặc nút đóng để quay lại, chọn số câu trong bảng điều hướng sẽ đóng bảng và chuyển câu.

Bấm tên chương rồi mục nhỏ để đọc; biểu tượng mở rộng cạnh chương mở khung đọc lớn. Tìm kiếm nhận tiếng Việt có/không dấu và tìm cả định nghĩa, công thức, ví dụ, bản dịch, bảng, ngoại lệ, lỗi thường gặp. Kết quả đưa đến đúng mục. Chọn bộ lọc chương để thu hẹp tìm kiếm. Chế độ **Tra cứu nhanh** giữ công thức, cách dùng, bảng và lưu ý; **Chi tiết** thêm định nghĩa, ví dụ và phân tích lỗi.

**Lưu kiến thức**, **Đánh dấu đã học**, chuyên đề gần đây và vị trí cuộn được lưu trong `studyhub.state`, cùng cơ chế sao lưu hiện có. Nút sao chép dùng clipboard trình duyệt và báo khi bị chặn. Phím `Alt+G` mở/thu sổ tay. Đổi câu không đổi chuyên đề đang đọc. Gợi ý và giải thích đáp án vẫn ở bài tập; khi làm bài kiểm tra không có sổ tay/gợi ý/lời giải trước nộp.

## Phạm vi và số lượng

25 chương: từ loại; cấu trúc câu; danh từ; đại từ; mạo từ; từ hạn định; lượng từ; tính từ; trạng từ; so sánh; thì; hòa hợp chủ–vị; động từ khuyết thiếu; V-ing/to V; cụm động từ; giới từ; liên từ; bị động; điều kiện; quan hệ; tường thuật; câu hỏi/câu hỏi đuôi; ước muốn/sở thích; biến đổi câu; cấu tạo từ/lỗi thường gặp.

94 mục, 295 dòng công thức/quy tắc, 194 ví dụ có bản dịch, 94 lỗi kèm sửa và lý do. Có 46 bảng: 25 bảng tổng kết chương và 21 bảng kiến thức/so sánh. Số lượng không tính bảng ký hiệu hoặc dòng ví dụ trong bảng. Riêng chương thì có đủ khẳng định, phủ định, nghi vấn của 12 thì, cách nói tương lai khác và bảng động từ bất quy tắc. Số liệu được đếm từ dữ liệu thực bởi `node scripts/validate-handbook.mjs`.

Nội dung tiếng Việt và ví dụ được biên soạn bổ trợ theo yêu cầu, không thay đổi 72 câu/đáp án hay 14 chuyên đề nguồn. Chưa có xác nhận toàn bộ 25 chương là chương trình ENG 104 chính thức. Không phải tài liệu bao quát mọi ngoại lệ ngôn ngữ hoặc đề thi chính thức. Người dùng có thể xuất JSON ở Cài đặt để chuyển trạng thái đọc sang thiết bị khác; chưa đồng bộ tài khoản.

## Kiểm tra chất lượng và tài liệu đối chiếu

`npm.cmd run validate` kiểm tra cả ngân hàng và sổ tay: ID duy nhất, nội dung bắt buộc, bản dịch, highlight đúng chuỗi, bảng đủ cột, tổng kết khớp công thức, không trùng định nghĩa hoặc placeholder, đủ ba dạng của 12 thì. Kiểm tra tự động xác nhận cấu trúc và tính nhất quán, không thay thế thẩm định ngôn ngữ. Đã rà soát các cấu trúc và ngoại lệ quan trọng khi biên soạn, đối chiếu thêm nguồn gốc dưới đây. Chưa có biên tập độc lập bởi giảng viên ENG 104.

- [Cambridge: Articles](https://dictionary.cambridge.org/grammar/british-grammar/articles).
- [British Council: Present perfect](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect).
- [Cambridge: Future perfect continuous](https://dictionary.cambridge.org/grammar/british-grammar/future-perfect-continuous).
- [British Council: Conditionals](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second).
- [Cambridge: Must and have to](https://dictionary.cambridge.org/grammar/british-grammar/have-to-and-must).
- [Cambridge: Verb patterns](https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb-infinitive-or-verb-ing).
- [Cambridge: Reported speech](https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech).
- [British Council: Reporting verbs](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/patterns-reporting-verbs).

Nguồn tham khảo cũng có trong cuối sổ tay. Không sao chép nguyên bài; định nghĩa, ví dụ và bản dịch trong ứng dụng được viết riêng.

## Các file của thay đổi

Tạo mới: `src/features/handbook/{types.ts,search.ts,Handbook.tsx,SectionContent.tsx,Workspace.tsx,ReviewBoundary.tsx,workspace.css,data/index.ts,data/foundations.ts,data/verbs.ts,data/clauses.ts}`; `scripts/{handbook-quality.mjs,validate-handbook.mjs}`; `tests/handbook.test.ts`; `tests/e2e/handbook.spec.ts`; tài liệu này và ảnh đại diện `docs/screenshots/handbook-*.png`.

Chỉnh sửa: `src/{App.tsx,learning.tsx,core.ts}`; `package.json`; `scripts/verify-deployment.mjs`; `README.md`; `docs/{ARCHITECTURE.md,DATA_SCHEMA.md,VERIFICATION.md}`. Các ngân hàng câu hỏi và dữ liệu môn cũ được giữ nguyên.

Chạy phát triển: `npm.cmd install`, `npm.cmd run dev`; kiểm tra: `npm.cmd run validate`, `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, `npm.cmd run build`, `npm.cmd run test:e2e`. Kết quả thực tế ở `docs/VERIFICATION.md`.
