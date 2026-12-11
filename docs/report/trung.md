# Phần báo cáo của Trung

## Vai trò

Controller Lead.

## Mục phụ trách

1. Use case và tác nhân.
2. Phân rã chức năng đến Controller.
3. Luồng chính, luồng thay thế và xử lý lỗi.
4. Sequence đăng ký, đăng nhập, task và profile.
5. Ánh xạ sự kiện giao diện sang Model và View.

## File minh chứng

- `src/controllers/auth.controller.js`
- `src/controllers/dashboard.controller.js`
- `src/controllers/navigation.controller.js`

## Nội dung giải thích

Controller không lưu dữ liệu và không quyết định cách hiển thị. Controller nhận event từ View, kiểm tra đầu vào, gọi Model, sau đó truyền kết quả cho View. Cấu trúc này giúp thay database hoặc giao diện mà không viết lại toàn bộ ứng dụng.
