# Chạy và triển khai

Local: `npm.cmd install`, `npm.cmd run dev`, mở http://127.0.0.1:5173.

Production build: `npm.cmd run build`; preview: `npm.cmd run preview`. Vite base `./`, routing dùng hash, refresh deep link không cần server rewrite. Build tĩnh ở dist/.

Repository: https://github.com/weth-filt/studyhub-nhat-linh

Địa chỉ GitHub Pages: https://weth-filt.github.io/studyhub-nhat-linh/

Workflow thủ công (`workflow_dispatch`), không tự deploy khi push. Để cập nhật: push lên main, rồi chạy workflow Deploy StudyHub trong tab Actions. Workflow validate/lint/typecheck/test/build trước upload Pages artifact.

Theo yêu cầu thay thế hai web cũ, chỉ tắt hosting GitHub Pages của `hsk1-de-cuong-cuoi-ky` và `on-tap-trac-nghiem` sau khi site mới hoạt động; giữ nguyên repository và học liệu. Các nút tài liệu trong site mới dẫn vào nội dung tích hợp, không dẫn sang hai website cũ.

Không có secret frontend, không cần API key. GitHub Pages công khai: chỉ đưa dữ liệu được quyền công bố. Website chưa có xác thực. Đổi origin khi deploy sẽ có vùng LocalStorage riêng; xuất backup trước, nhập lại tại site mới.
