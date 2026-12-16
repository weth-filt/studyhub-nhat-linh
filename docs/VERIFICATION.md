# Kết quả kiểm tra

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
