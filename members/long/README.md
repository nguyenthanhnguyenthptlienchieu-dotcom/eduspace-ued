# Gói bàn giao của Long

## Branch

`feature/long-cloud-tests`

## File được phép sửa

- `server.js`
- `package.json`
- `package-lock.json`
- `.gitignore`
- `render.yaml`
- `tests/*`
- `docs/deployment/*`
- `docs/report/long.md`

## Checklist

1. `/health` trả HTTP 200.
2. Server bind `0.0.0.0` và dùng biến `PORT`.
3. Render nối đúng repository GitHub.
4. Chạy test trước và sau deploy.
5. Lưu URL cloud và ảnh log thành công cho báo cáo.

## Commit mẫu

`deploy(render): add Node web service blueprint and smoke tests`

## Cách tự đưa lên GitHub

Clone repository, tạo branch ở trên, chép đúng cây thư mục trong gói Long, chỉ `git add server.js package.json package-lock.json .gitignore render.yaml tests docs/deployment docs/report/long.md members/long`, commit bằng tài khoản Long, push và tạo Pull Request. Chỉ bật Render sau PR tích hợp cuối của Trung.
