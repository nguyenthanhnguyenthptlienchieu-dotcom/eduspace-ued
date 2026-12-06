# Gói bàn giao của Hảo

## Branch

`feature/hao-models-database`

## File được phép sửa

- `src/models/*`
- `src/data/*`
- `database/*`
- `docs/report/hao.md`

## Checklist

1. Model không thao tác DOM, modal hoặc toast.
2. Mọi bảng cá nhân bật RLS.
3. Không commit service role hoặc mật khẩu.
4. Constraint và khóa ngoại phải rõ.
5. Test user A không đọc/sửa dữ liệu user B.
6. `mock-data.js` là dữ liệu seed của Model; View và Controller không tự tạo bản sao dữ liệu.

## Commit mẫu

`feat(db): add learning entities and row level security policies`

## Cách tự đưa lên GitHub

Clone repository, tạo branch ở trên, chép đúng cây thư mục trong gói Hảo, chỉ `git add src/models src/data database docs/report/hao.md members/hao`, commit bằng tài khoản Hảo, push và tạo Pull Request vào `main`.
