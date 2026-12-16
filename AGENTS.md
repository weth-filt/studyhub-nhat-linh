# Quy tắc dự án

- Giao tiếp bằng tiếng Việt; đọc kiến trúc trước khi sửa.
- Giữ design tokens và top navigation; không đưa sidebar toàn cục trở lại.
- Không thay layout tổng nếu không được yêu cầu.
- Không xóa dữ liệu học tập; thay schema cần migration và kiểm thử bản sao.
- Không đổi ID câu hỏi đã phát hành; không tự tạo hoặc sửa đáp án thiếu căn cứ.
- Thêm môn theo schema và subject registry, tái sử dụng quiz engine, không viết lại engine.
- Không sửa nội dung môn khác nếu không liên quan.
- Tái sử dụng UI, xử lý loading/empty/error và bàn phím.
- Kiểm tra responsive và hai theme sau đổi giao diện.
- Chạy validate, lint, typecheck, test, build và E2E khi sửa luồng người dùng.
- Không push, deploy hay xóa dữ liệu quan trọng khi chưa được phép.
