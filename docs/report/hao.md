# Phần báo cáo của Hảo

## Mục phụ trách

1. Danh sách thực thể và quan hệ.
2. ERD, CRUD và data dictionary.
3. Supabase Auth và REST API.
4. PostgreSQL schema, trigger và constraint.
5. Row Level Security và kiểm thử quyền.

## File minh chứng

- `src/models/*.js`
- `src/data/mock-data.js`
- `database/schema.sql`
- `database/profiles-schema.sql`

## Nội dung giải thích

Model chịu trách nhiệm dữ liệu và API, không thao tác DOM. Bảo mật không chỉ dựa vào việc ẩn nút trên giao diện; PostgreSQL RLS kiểm tra `auth.uid()` tại database. Publishable key có thể ở frontend, còn service role tuyệt đối không đưa lên GitHub.
