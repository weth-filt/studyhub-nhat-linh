# Thêm môn học

1. Xác minh quyền sử dụng và nguồn. Giữ bản gốc, ghi URL/hash và phạm vi trích xuất.
2. PDF/Word/PowerPoint: trích nội dung theo trang/slide; kiểm tra thủ công dấu tiếng Việt/chữ Hán, bảng, câu hỏi, đáp án và hình. Không suy diễn đáp án khi OCR thiếu.
3. Excel/CSV: map cột sang Question; index đáp án phải đúng với options. HTML/text: đọc dữ liệu gốc, không sao chép UI. Không chạy script không tin cậy.
4. Chuẩn hóa Question trong `src/data/content.json` (hoặc script import riêng). Tạo ID cố định theo môn/bài/câu, không dùng thứ tự ngẫu nhiên.
5. Thêm cấu hình môn vào `subjects` tại `src/data/index.ts`: id/name/subtitle/code/description/symbol/color/units/source. UI dashboard và selector tự dùng registry.
6. Từ vựng phải có cặp front/back có thể kiểm chứng. Hiện flashcard và matching chỉ dùng HSK, cần mở rộng bộ lọc theo subject khi thêm ngân hàng mới.
7. Chạy validate/lint/typecheck/test/build; kiểm tra học, thi, reload, mistakes và responsive. Không đổi ID đã phát hành.

Bản sao trong Cài đặt là dữ liệu tiến độ, không phải bộ câu hỏi. Import nội dung mới thực hiện qua repository theo quy trình trên.
