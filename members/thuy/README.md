# Gói bàn giao của Thuỷ

## Branch

`feature/thuy-views-ui`

## File được phép sửa

- `public/*`
- `src/views/*`
- `docs/report/thuy.md`

## Checklist

1. View không import Model và không gọi API.
2. Giữ ổn định ID DOM và `data-view`.
3. Kiểm tra desktop và viewport 360 px.
4. Input có label, button có tên, màu đủ tương phản.
5. Escape nội dung người dùng trước khi chèn HTML.

## Commit mẫu

`feat(view): build responsive dashboard views and accessibility states`

## Cách tự đưa lên GitHub

Clone repository, tạo branch ở trên, chép đúng cây thư mục trong gói Thuỷ, chỉ `git add public src/views docs/report/thuy.md members/thuy`, commit bằng tài khoản Thuỷ, push và tạo Pull Request vào `main`.
