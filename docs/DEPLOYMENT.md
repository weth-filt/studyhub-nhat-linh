# Chạy và triển khai

Local: `npm.cmd install`, `npm.cmd run dev`, mở http://127.0.0.1:5173.

Production build: `npm.cmd run build`; preview: `npm.cmd run preview`. Vite base `./`, routing dùng hash, refresh deep link không cần server rewrite. Build tĩnh ở dist/.

Đã chuẩn bị GitHub Pages workflow thủ công (`workflow_dispatch`), không tự deploy khi push. Khi được phép: đẩy repository mới, bật Pages source GitHub Actions, chạy workflow Deploy StudyHub. Không thay hai repository cũ. Workflow validate/lint/typecheck/test/build trước upload Pages artifact.

Không có secret frontend, không cần API key. GitHub Pages công khai: chỉ đưa dữ liệu được quyền công bố. Website chưa có xác thực. Đổi origin khi deploy sẽ có vùng LocalStorage riêng; xuất backup trước, nhập lại tại site mới.
