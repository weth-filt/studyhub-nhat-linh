# Kết quả kiểm tra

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
