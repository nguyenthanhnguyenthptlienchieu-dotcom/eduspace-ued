# EduSpace UED

Website quản lý học tập dành cho sinh viên Trường Đại học Sư phạm - Đại học Đà Nẵng.

## Công nghệ

- HTML5
- CSS3
- JavaScript ES6+
- PostgreSQL trên Supabase
- Supabase Auth và Row Level Security

## Chức năng

- Đăng ký, đăng nhập, duy trì phiên và đăng xuất bằng Supabase Auth.
- Dashboard tổng quan học tập.
- Môn học, nhiệm vụ, lịch, nhóm học tập và kết quả.
- Hồ sơ sinh viên với 38 ngành đào tạo UED.
- Giao diện responsive cho máy tính và điện thoại.

## Chạy dự án

1. Tải hoặc clone repository.
2. Mở thư mục bằng Visual Studio Code.
3. Chạy `index.html` bằng Live Server.

Không nên mở bằng `file://` khi kiểm thử Supabase.

## Cấu hình Supabase

1. Mở Supabase Dashboard.
2. Chạy nội dung `supabase-schema.sql` trong SQL Editor.
3. Bật Email provider trong Authentication.
4. Khi triển khai, cấu hình Site URL và Redirect URLs theo tên miền HTTPS.

Publishable key được phép dùng ở frontend. Không đưa `service_role key`, mật khẩu hoặc file `.env` lên GitHub.

## Phạm vi hiện tại

Luồng xác thực dùng Supabase Auth. Dữ liệu môn học, lịch, nhóm và điểm hiện chủ yếu là dữ liệu minh họa trong frontend; các bảng nghiệp vụ sẽ được bổ sung trong giai đoạn tiếp theo.
