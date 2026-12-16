# Schema và nguồn dữ liệu

Question: `id, subject, unit, category, text, options:string[], answer:number, explanation, translation, audio, context`. Answer là index gốc, 0-based. Không suy diễn đáp án. Câu không có lời giải gốc hiển thị thông báo thay vì tạo lời giải mới.

Vocabulary: `id, unit, front, back, pinyin, example, translation`. ID chứa môn, bài và vị trí gốc, giữ ổn định khi cập nhật.

389 câu: 237 câu HSK (bài 1–15, PDF và đề thi thử), 80 câu Reflect (8 Unit), 72 câu ENG 104 (14 chuyên đề). 344 mục từ HSK (có thể trùng từ giữa các bài vì giữ ngữ cảnh gốc). Các bộ matching/fill bank của đề gốc ánh xạ key chữ cái sang index theo bank, giữ nguyên lời giải. Toàn bộ grammar, dialogues, writing và chuyên đề giữ trong JSON để tra cứu. Bài tự luận chưa chấm tự động.

ENG 104 tách trong `src/data/eng104.json`, nguồn lưu tại `sources/eng104.html`. `scripts/import-eng104.mjs` dùng AST chỉ chấp nhận literal chuỗi/mảng, không eval hay chạy script HTML. ID `eng104-{topicIndex}-{questionIndex}` bám vị trí nguồn, unit 1-based. Thứ tự lựa chọn được xoay cố định để đáp án nguồn không luôn xuất hiện ở A; index đáp án và giải thích đi cùng lựa chọn. Import giữ nguyên câu đúng, có test đối chiếu toàn bộ 72 câu với literal nguồn.

Question có thêm trường tùy chọn `hint`, `theory`, `optionExplanations:string[]`. Gợi ý/lý thuyết/câu giải thích đúng lấy từ HTML; giải thích các phương án sai được bổ sung và quản lý riêng. Chỉ Review bật `showHints`; Exam không bật, mọi giải thích chỉ render khi `reveal=true`. Không thay schema lưu tiến độ version 1.

Import: `node scripts/import-sources.mjs`, sau đó `npm.cmd run validate`. Script chỉ chạy trên bản nguồn đã kiểm tra, không chạy JS người dùng tải lên. Không thay đổi source websites. Snapshot gốc nằm trong sources.

Storage key `studyhub.state`, schema `version:1`: records (attempts/correct/wrong/last/answer/subject), bookmarks, known, results, active exam, last, plans, notes, examDate, goal. Key theme riêng `studyhub.theme`. Nhập JSON kiểm tra schema Zod trước thay dữ liệu. Bản sai schema không ghi đè dữ liệu hiện tại. Khi không đọc được bản lưu, không tự ghi đè bản cũ. Có thông báo quota hoặc trình duyệt chặn storage.

Chưa có migration từ tiến độ hai website cũ vì chúng dùng schema và ID riêng. Không tự gán dữ liệu học cũ sang ID mới khi chưa có map kiểm chứng. Version tương lai cần migration rõ ràng, hiện version ngoài 1 bị từ chối.

Sổ tay bổ trợ thêm trường **tùy chọn** `handbook` vào version 1: `collapsed`, `navigatorCollapsed`, `mode`, `openChapters`, `openSections`, `bookmarks`, `recent`, `completed`, `scrollTop`. Đây là phần mở rộng tương thích ngược: bản sao cũ không có trường này vẫn parse như trước, mặc định chỉ tạo khi dùng sổ tay. Không migration/ghi lại records, IDs câu hỏi hoặc đáp án. Test round-trip cả bản cũ và bản có sổ tay cùng records. Bookmark kiến thức dùng khóa `chapterId/sectionId`, riêng với bookmark câu hỏi cấp root.

Dữ liệu sổ tay nằm trong `src/features/handbook/data/`, không đưa vào ngân hàng thi và không yêu cầu `theoryId` trên câu hỏi. 25 chương là phạm vi bổ trợ tự biên soạn, khác 14 chuyên đề gốc của môn ENG 104.

Ôn cấp tốc mở rộng `handbook.mode` nhận `cram`, `formulas`, `detailed` và chấp nhận legacy `quick`. Thêm hai trường tùy chọn: `quickReviewVersion:1`, `recall: Record<formulaId, boolean>`. Khi mở workspace, `upgradeHandbook` tạo **bản sao** preferences: bản chưa có marker chuyển mặc định sang `cram`; bản mới giữ lựa chọn mode; legacy `quick` chuyển `cram`. Giữ nguyên chương/mục/scroll/bookmark/đã học và toàn bộ records/exam/progress cấp root. Không đổi version 1 hoặc ID câu hỏi, không ghi lại dữ liệu gốc. Unit test kiểm tra bản sao backup cũ → nâng cấp → round-trip backup mới và giữ records. E2E kiểm tra reload, cùng một công thức ở các chế độ, bật/tắt nhớ, bộ lọc và records không đổi.

Khóa công thức là `chapterId/sectionId/formula-index`, dựa vào các mảng công thức chi tiết giữ nguyên. Khi tương lai sửa thứ tự hoặc xóa công thức đã phát hành cần map/migration recall tương ứng; không tự coi “Đã học” cấp mục trước đây là “Đã nhớ” từng công thức.
