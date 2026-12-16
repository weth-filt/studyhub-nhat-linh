# Kiến trúc

React 19 + TypeScript strict + Vite, React Router HashRouter, Lucide, Motion, Zod. CSS thuần cho token và layout; không cần Tailwind để tránh thêm lớp phụ thuộc cho cùng chức năng.

- `src/main.tsx`: bootstrap, Store và router.
- `src/App.tsx`: shell bền vững, header/navigation, theme, command palette, routes.
- `src/ui.tsx`: Heading, Empty, Progress, Dialog dùng native HTML dialog có focus trap/Escape/restore focus.
- `src/pages.tsx`: dashboard, thư viện môn, workspace, nội dung gốc, tài liệu, thống kê.
- `src/learning.tsx`: QuestionView dùng chung, review, mistakes/bookmarks, flashcard, games.
- `src/exams.tsx`: thiết lập, focus mode, deadline, kết quả, retry.
- `src/tools.tsx`: Pomodoro, notes, countdown, planner, backup/preferences.
- `src/core.ts`: lấy mẫu Fisher–Yates, chấm điểm, timer, validation storage.
- `src/store.tsx`: Context, persistence và import/export.
- `src/data/index.ts`: subject registry; `content.json`: dữ liệu chuẩn hóa cùng bản gốc bài khóa.
- `src/data/eng104.json`: 14 chuyên đề và 72 câu ENG 104, nhập từ HTML bằng AST; nối vào registry và ngân hàng chung. `eng104-explanations.json` chứa chú giải bổ sung cho phương án sai.
- `src/features/eng104/TopicContent.tsx` và `styles.css`: lý thuyết, ví dụ, gợi ý, liên kết luyện/thi theo chuyên đề và cover xanh lá; dùng AppShell và tokens hiện tại.
- `src/features/handbook/data/`: sổ tay bổ trợ 25 chương, tách thành foundations, verbs, clauses; không liên kết ID câu hỏi. `types.ts` định nghĩa chương/mục/ví dụ/công thức/bảng/lỗi thường gặp; `search.ts` lập nội dung tìm kiếm đầy đủ, bỏ dấu tiếng Việt.
- `src/features/handbook/Workspace.tsx`: chunk lazy riêng của ENG 104 review/mistakes/bookmarks, grid ba cột >=1280px, lý thuyết drawer dưới 1280px, navigator drawer dưới 900px. Center giữ nguyên vị trí DOM để mở bảng không reset QuestionView. Một native dialog cho các bảng và chế độ đọc rộng, khóa cuộn và khôi phục focus/scroll theo phiên modal. `ReviewBoundary.tsx` cho tiếp tục làm bài nếu tải chunk lỗi.
- `src/features/handbook/Handbook.tsx`, `SectionContent.tsx`, `workspace.css`: accordion hai cấp, chỉ render mục mở, tìm toàn nội dung, hai chế độ đọc, dấu đã học/lưu, sao chép công thức. Trạng thái riêng trong storage hiện có, không làm đổi records hoặc active exam. Shortcut quiz bỏ qua vùng sổ tay để phím mũi tên cuộn bảng không chuyển câu.

Metadata môn chứa lessonCount, coverTag/coverLabel/coverCaption, reviewFeedback. ENG 104 dùng phản hồi ngay khi chọn trong Review; hai môn cũ vẫn dùng nút kiểm tra. QuestionView có showHints mặc định false; Exam không bật gợi ý và không render explanation trước khi nộp. Engine chấm điểm và storage được tái sử dụng, không có iframe hay ứng dụng HTML thứ hai.

Mọi lượt review/thi cập nhật cùng records, lịch sử sai không bị xóa sau khi đúng. Kết quả thi ghi theo ID duy nhất để tránh nộp trùng. Trạng thái thi lưu thứ tự câu, đáp án, flags, index và deadline; không lấy mẫu lại khi reload. Điểm bỏ trống tính riêng. Số liệu dashboard bắt đầu từ 0, không có dữ liệu hoạt động giả.

Giới hạn: dữ liệu ngân hàng được bundle tĩnh; phù hợp quy mô hiện tại. Khi dữ liệu lớn nên tách lazy import theo môn. Context và storage là ranh giới có thể thay thế bằng adapter backend, hiện chưa tích hợp Supabase.
