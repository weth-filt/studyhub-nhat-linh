# Kết quả kiểm tra

## Sổ tay ngữ pháp và workspace ba cột

- Validate thực tế: 389 câu, 344 mục từ; sổ tay 25 chương, 94 mục, 295 dòng công thức/quy tắc, 194 ví dụ có bản dịch, 46 bảng (gồm 25 tổng kết) và 94 lỗi có sửa/giải thích. Kiểm tra nội dung bắt buộc, ID duy nhất, highlight khớp ví dụ, bảng đủ cột, tổng kết khớp công thức, định nghĩa không trùng, không placeholder và đủ ba dạng của 12 thì.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `git diff --check`: đạt. Vitest: 15/15 đạt, bao gồm tương thích backup cũ và mới, tìm toàn nội dung và đối chiếu ngân hàng với nguồn. Không sửa ngân hàng câu hỏi/đáp án.
- Playwright lượt đầy đủ: **53/53 đạt**. Sau đó thêm 2 kịch bản và bổ sung bàn phím/đóng bảng khi chọn câu, chạy lại toàn bộ sổ tay: **22/22 đạt**. Tổng 55 kịch bản riêng biệt đã chạy qua (33 cũ, 22 sổ tay).
- Đã kiểm tra grid ba cột, thu/mở hai cột, lý thuyết điều kiện khi làm câu danh từ, chuyển câu giữ chương/mục/vị trí cuộn, lưu kiến thức/đã học/reload, copy clipboard thật, tra nhanh/chi tiết, tìm trong khung đọc rộng và chuyển sang chương khác, bộ lọc, kết quả rỗng. Phím mũi tên khi focus bảng không đổi câu hỏi.
- Mobile: hai bảng trượt tách biệt, chỉ một dialog; đọc toàn màn hình, Escape quay về, focus trap và trả focus, khóa cuộn và khôi phục window scroll, giữ câu/đáp án/hint/feedback. Chọn số câu đóng bảng và chuyển câu. Mô phỏng tải chunk lỗi: thông báo khôi phục và vẫn trả lời/chấm được. Luồng thi cũ kiểm tra không hiện gợi ý/giải thích trước nộp.
- Responsive Chromium: **320, 375, 390, 430, 768, 1024, 1280, 1440, 1920px**, mỗi cỡ cả light/dark, không tràn ngang trang/khung sổ tay và không pageerror. Kiểm tra reduced motion. Đã xem trực tiếp ảnh desktop light, mobile dark và 320px light; ảnh đại diện tại `docs/screenshots/handbook-desktop.png`, `handbook-mobile-dark.png`.
- Production build đạt; sổ tay được lazy load riêng, khoảng 154 kB JS (gzip 51 kB). Cảnh báo chunk lớn của ứng dụng/ngân hàng và annotation Zod vẫn còn, không chặn build. Chưa có đo Lighthouse hoặc kiểm tra điện thoại vật lý.

Phạm vi biên soạn và nguồn đối chiếu nằm trong `docs/GRAMMAR_HANDBOOK.md`. Đây là sổ tay bổ trợ, chưa được giảng viên ENG 104 duyệt độc lập; không khẳng định toàn bộ là chương trình chính thức. Kiểm tra tự động không chứng minh mọi quy tắc ngôn ngữ đều đúng. Trạng thái đọc dùng localStorage hiện có, chưa đồng bộ thiết bị.

Đã triển khai commit `a03a38f` qua [GitHub Actions 49815291700](https://github.com/weth-filt/studyhub-nhat-linh/actions/runs/49815291700), build và deploy đều thành công. Chạy `scripts/verify-deployment.mjs` trên site công khai: HTTP 200, đúng lời chào, đủ 3 liên kết môn nội bộ, 25 chương sổ tay, tìm và mở điều kiện độc lập với câu danh từ, giữ chương sau chuyển câu, gợi ý/giải thích trong đề cương hoạt động; trong bài thi không hiện sổ tay/gợi ý/lời giải; không pageerror. Điều chỉnh nút cảm ứng cuối cùng đã được build lại và chạy lại 4 kiểm tra 320/390px light/dark: 4/4 đạt.

## Bổ sung môn ENG 104

- Đã nhập 14 chuyên đề, 72 câu từ `sources/eng104.html`. Đối chiếu bằng AST toàn bộ nội dung câu, tập lựa chọn, đáp án và lời giải gốc; SHA256 nguồn lưu trong `src/data/eng104.json`.
- Tổng ngân hàng: 389 câu và 344 mục từ; validate, lint, typecheck đạt. Unit test 12/12 đạt, bao gồm kiểm tra source fidelity và giữ nguyên tiến độ/môn cũ.
- Playwright lượt đầy đủ: 31/33 đạt; 2 lỗi đến từ bộ test (getByLabel exact với select và so sánh innerText/textContent). Đã sửa selector/so sánh và chạy lại toàn bộ ENG 104: 11/11 đạt. Tổng 33 kịch bản riêng biệt đã chạy qua; 22 kịch bản cũ đạt ở lượt đầy đủ.
- ENG 104 đã kiểm tra: khám phá môn, 14 chuyên đề lý thuyết, gợi ý bật/tắt, giải thích ngay và đủ 4 phương án, chuyển câu reset gợi ý, sổ câu sai/lưu tiến độ, mở bài thi theo chuyên đề, không lộ gợi ý/lời giải khi thi, giữ đáp án xáo trộn sau reload, xem lời giải sau nộp.
- Screenshot thư viện môn, lý thuyết, đề cương (gợi ý và giải thích), thiết lập thi: 360/390/768/1440px ở light/dark, không tràn ngang và không pageerror. Đã xem ảnh lý thuyết desktop light và đề cương mobile dark. Ảnh đại diện tại `docs/screenshots/eng104-theory.png`, `eng104-review-mobile.png`.
- Đã sửa tương phản số câu hiện tại khi vừa active vừa answered sau kiểm tra ảnh; 2 test tập trung về feedback/màu chữ và ảnh mobile dark đều đạt.
- Build thành công. CSS 37.02 kB (gzip 8.48 kB), main JS 1,190.36 kB (gzip 244.94 kB); chunk học liệu cũ không đổi. Cảnh báo chunk lớn và annotation Zod vẫn là giới hạn đã biết.

Phạm vi dữ liệu: file nguồn là học liệu tự biên soạn, không phải đề thi chính thức. Giải thích phương án sai được bổ sung trong `eng104-explanations.json`, không thay câu/đáp án gốc. Không có cơ chế di chuyển tiến độ từ trang HTML độc lập sang website mới; tiến độ StudyHub hiện tại được giữ nguyên.

Đã triển khai thành công qua [GitHub Actions 49760502985](https://github.com/weth-filt/studyhub-nhat-linh/actions/runs/49760502985). Script kiểm tra trực tiếp website công khai nhận HTTP 200, xác nhận đủ 3 liên kết môn nội bộ, 14 chuyên đề ENG 104, gợi ý/giải thích hoạt động trong đề cương, không lộ gợi ý hay lời giải khi thi và không có pageerror.

## Các kiểm tra nền tảng trước đó

Đã chạy thực tế trên Windows, Node 22.19.0:

- `npm.cmd run validate`: 317 câu hỏi và 344 mục từ hợp lệ, không trùng ID; index đáp án hợp lệ.
- `npm.cmd run lint`: đạt, không lỗi.
- `npm.cmd run typecheck`: đạt.
- `npm.cmd run test`: 9/9 test logic đạt (shuffle, sample, score, deadline, progress, schema, restore, option mapping).
- Playwright: 20/20 test ở lượt đầy đủ đạt; sau đó 16/16 ở lượt chụp lại ảnh với animation tắt và 2 test mới đạt. Tổng cộng 22 test riêng biệt đã chạy qua.
- Luồng đã kiểm tra: dashboard, điều hướng, theme, command palette, trả lời sai/bookmark/reload, restore thi, nộp trùng, tự nộp hết giờ, kế hoạch, flashcard, nội dung gốc, ghép cặp hoàn chỉnh, đáp án xáo trộn giữ nguyên qua reload, focus/kết quả thi mobile, reduced motion, skip link, xuất JSON và nhập file không hợp lệ không làm mất dữ liệu.
- Dashboard: screenshot 360/390/768/1440/1920px, hai theme; không tràn ngang, không lỗi JavaScript pageerror.
- 11 trang chính: screenshot 360/1440px, hai theme; không tràn ngang, không pageerror. Đã xem trực tiếp ảnh dashboard desktop/mobile, trang thiết lập thi mobile và ôn tập desktop dark. Bản chụp đại diện lưu tại docs/screenshots/.
- `npm.cmd run build`: đạt. Main JS 1,121.70 kB (gzip 232.58 kB), phần học liệu tải khi mở 801.65 kB (gzip 117.42 kB), CSS 34.43 kB (gzip 7.94 kB). Vite có cảnh báo chunk trên 500 kB; cần tách ngân hàng theo môn khi mở rộng. Không có điểm Lighthouse hay benchmark thực tế để báo cáo.
- Lần cài dependency cuối báo 0 vulnerabilities sau nâng Vitest; không tuyên bố thay cho đánh giá bảo mật toàn diện.

Build còn cảnh báo annotation PURE từ Zod bị Rollup loại bỏ; không chặn build. Chưa kiểm tra trên thiết bị di động vật lý. Phát âm TTS phụ thuộc giọng có sẵn trên trình duyệt/hệ điều hành.

## Triển khai GitHub Pages

- Workflow https://github.com/weth-filt/studyhub-nhat-linh/actions/runs/49735935161 hoàn tất thành công cả build và deploy. Các bước validate, lint, typecheck, unit test và build chạy thành công trên GitHub.
- Chromium mở https://weth-filt.github.io/studyhub-nhat-linh/ nhận HTTP 200, xác nhận đúng lời chào và không có pageerror.
- Hai nút trong thư viện tài liệu đã kiểm tra: đều mở route nội bộ của site mới.
- Đã tắt Pages của hai repository `hsk1-de-cuong-cuoi-ky` và `on-tap-trac-nghiem`; API xác nhận `has_pages:false`. Cả hai repository vẫn tồn tại.
- Có thể kiểm tra lại site bằng `node scripts/verify-deployment.mjs https://weth-filt.github.io/studyhub-nhat-linh/`.
