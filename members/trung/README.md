# Gói bàn giao của Trung

## Vai trò

Controller Lead.

## Branch

`feature/trung-controllers`

## File được phép sửa

- `src/controllers/*`
- `docs/report/trung.md`

## Checklist

1. Controller không truy cập trực tiếp localStorage hoặc fetch nếu Model đã có hàm.
2. Không tạo HTML dài trong Controller; chuyển sang View.
3. Bắt lỗi Model và gọi `CommonView.showToast`.
4. Không đổi ID DOM khi chưa thống nhất với Thuỷ.
5. Test đăng nhập, điều hướng, task và profile.

## Commit mẫu

`feat(controller): implement auth and dashboard event flows`

## Cách tự đưa lên GitHub

Clone repository, tạo branch ở trên, chép đúng cây thư mục trong gói Trung, chỉ `git add src/controllers docs/report/trung.md members/trung`, commit bằng tài khoản Trung, push và tạo Pull Request vào `main`.
