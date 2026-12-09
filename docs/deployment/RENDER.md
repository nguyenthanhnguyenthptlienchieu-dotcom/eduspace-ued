# Triển khai Render kết nối GitHub

## Phương án

Render chạy Node.js/Express từ repository GitHub. Supabase tiếp tục cung cấp Auth và PostgreSQL. Hai dịch vụ giao tiếp qua HTTPS.

## Các bước Long thực hiện

1. Đăng ký Render bằng tài khoản GitHub cá nhân.
2. Chọn New, Blueprint.
3. Kết nối repository `eduspace-ued`.
4. Render đọc `render.yaml` và tạo Web Service `eduspace-ued`.
5. Chờ build `npm install`, start `npm start`.
6. Kiểm tra `/health` trả JSON có `status: ok`.
7. Mở URL chính và kiểm tra đăng nhập Supabase.
8. Trong Supabase Authentication, thêm URL Render vào Site URL và Redirect URLs.
9. Dán URL Render vào báo cáo cuối kỳ.

## Kiểm thử sau deploy

- Trang chủ trả HTTP 200.
- `/health` trả HTTP 200.
- CSS và ES modules tải không lỗi.
- Đăng ký/đăng nhập có thể gọi Supabase.
- Mobile viewport không tràn.
- Commit mới trên `main` kích hoạt auto deploy.

## Tài liệu chính thức

- https://render.com/docs/deploy-node-express-app
- https://render.com/docs/blueprint-spec
- https://supabase.com/docs/guides/database/postgres/row-level-security
