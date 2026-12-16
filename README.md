# StudyHub — Không gian học tập của Nhật Linh

Website: https://weth-filt.github.io/studyhub-nhat-linh/

Repository: https://github.com/weth-filt/studyhub-nhat-linh

Hai website GitHub Pages cũ đã được tắt theo yêu cầu; repository và học liệu gốc được giữ nguyên. Liên kết tài liệu trong website mới mở nội dung tích hợp.

Ứng dụng React + TypeScript strict + Vite, giao diện tiếng Việt, top navigation, sáng/tối và lưu học tập trên trình duyệt. Dashboard chào **Xin chào Huỳnh Ngọc Nhật Linh!** Hiện có 3 môn, 389 câu trắc nghiệm và 344 mục từ HSK.

## Chạy trên Windows

```powershell
npm.cmd install
npm.cmd run dev
```

Mở http://127.0.0.1:5173. Dùng `npm.cmd` nếu PowerShell chặn npm.ps1. Đổi thương hiệu và tên tại `src/config.ts`.

## Kiểm tra

```powershell
npm.cmd run validate
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test
npm.cmd run build
npx.cmd playwright install chromium
npm.cmd run test:e2e
```

## Chức năng

- Dashboard cá nhân, mục tiêu ngày, tiếp tục bài gần nhất, hoạt động và tiến độ thực.
- Môn học, danh sách bài, kiến thức gốc (ngữ pháp, hội thoại, luyện viết).
- Ôn tập 389 câu hỏi: lọc bài, tìm kiếm, xáo trộn, phản hồi đáp án, lời giải nếu nguồn có; sổ sai và bookmark độc lập.
- Kiểm tra theo môn/bài, preset, giới hạn số câu, ưu tiên câu sai, đồng hồ theo deadline, khôi phục khi reload, tự nộp hết giờ, kết quả và làm lại cùng đề.
- 344 thẻ từ vựng HSK: lật, phát âm TTS, đã thuộc/cần ôn, lọc bài và thẻ chưa thuộc.
- Ghép cặp Hán–Việt và thử thách 10 câu dùng ngân hàng có thật.
- Tìm kiếm Ctrl/Cmd+K theo trang, môn, bài, câu hỏi và từ vựng.
- Lịch học, hoàn thành kế hoạch, Pomodoro, ghi chú tự lưu, đếm ngược ngày thi.
- Thống kê, thư viện nguồn gốc, xuất/nhập JSON có Zod validation.
- Responsive, semantic HTML, focus-visible, native dialog, hỗ trợ giảm chuyển động.

## Dữ liệu nguồn

### ENG 104 — Basic English Grammar

Tích hợp từ file người dùng cung cấp `sources/eng104.html`, gồm 14 chuyên đề và 72 câu. Nhập lại bằng `npm.cmd run import:eng104`; script chỉ đọc literal bằng TypeScript AST, không chạy JavaScript trong HTML. Câu hỏi, đáp án, lý thuyết, ví dụ và gợi ý giữ theo nguồn. Giải thích phương án sai bổ sung nằm ở `src/data/eng104-explanations.json`.

- Mở môn học: `#/subjects/eng104`.
- Lý thuyết & cấu trúc: `#/subjects/eng104?tab=content`.
- Đề cương có gợi ý và giải thích ngay sau khi chọn: `#/subjects/eng104/review`.
- **Sổ tay ôn thi cấp tốc** ngay trong đề cương: Ôn cấp tốc mặc định, Bảng công thức, Lý thuyết đầy đủ. Giữ 25 chương/94 mục/295 công thức/194 ví dụ chi tiết; thêm 75 mẹo, 55 lưu ý về bẫy, 34 bảng ôn nhanh và bảng 12 thì. Ba nhóm ưu tiên, quy trình 6 bước, bảng 18 lỗi, tìm không dấu toàn nội dung, đánh dấu từng công thức Đã nhớ/Chưa nhớ và lọc ôn lại. Desktop giữ ba cột; drawer điện thoại gọn tiêu đề/tìm/chế độ. Chương đọc độc lập với câu hỏi, giữ đọc mở rộng, bookmark, đã học, sao chép và khôi phục vị trí. `Alt+G` mở/thu sổ tay. Xem `docs/GRAMMAR_HANDBOOK.md`.
- Kiểm tra dùng engine StudyHub, không hiện gợi ý hay lời giải trước khi nộp: `#/exams?subject=eng104`.

Học liệu tự biên soạn trong file nguồn, không phải đề thi chính thức. Không nhúng iframe hay chạy giao diện web gốc. Hai môn cũ giữ nguyên ID/dữ liệu, tiến độ hiện tại không cần migration.

`sources/` giữ dữ liệu gốc công khai từ hai repository của người dùng; `scripts/import-sources.mjs` chuyển về `src/data/content.json` với ID ổn định, không đổi đáp án. Xem `docs/DATA_SCHEMA.md`.

Nguồn HSK: https://github.com/weth-filt/hsk1-de-cuong-cuoi-ky (snapshot tree `49996f0a5b05d9cf4e4d8379466b45c38411e8ff`). Nguồn tiếng Anh: https://github.com/weth-filt/on-tap-trac-nghiem (`index.html`, blob `cbbb98fe27047f06b1ceaf22ffe071568c347ef3`).

Chỉ chấm tự động câu trắc nghiệm có đáp án gốc rõ ràng. Bài tự luận và sắp xếp từ được giữ trong phần kiến thức để tự ôn, chưa có chấm tự luận. Chưa có PDF nhị phân gốc để tải; nội dung chuyên đề có trong môn HSK. Không iframe, không chỉnh website cũ. Phát âm dùng giọng trình duyệt, không phải bản thu gốc.

Dữ liệu học tập thuộc trình duyệt và origin hiện tại; xuất bản sao tại Cài đặt để chuyển thiết bị. Chưa có đăng nhập, server hay đồng bộ. Pomodoro không giữ phiên khi tải lại. Font Google có fallback hệ thống khi offline. Workflow triển khai chạy thủ công trong GitHub Actions.

Hướng dẫn kiến trúc, dữ liệu, thêm môn và deploy nằm trong `docs/`.
