# Gói bàn giao của Nguyên

## Vai trò

Trưởng nhóm và Integration Lead.

## Branch

`feature/nguyen-integration`

## File được phép sửa

- `src/app.js`
- `src/config/*`
- `README.md`
- `docs/TEAM_ASSIGNMENT.md`
- `docs/GIT_WORKFLOW.md`
- `docs/MVC_CONTRACTS.md`
- `docs/LEGACY_MIGRATION.md`
- `docs/report/nguyen.md`

## Checklist

1. Không sửa nội dung Controller, Model hoặc View của thành viên khác.
2. Import đúng interface trong `src/app.js`.
3. Chạy `npm run check` và `npm test` sau khi tích hợp.
4. Đưa tài liệu nền trước; chỉ đưa app/config trong Pull Request tích hợp cuối.
5. Dọn code frontend cũ ở root sau khi MVC đã chạy và test đạt.

## Commit mẫu

Tài liệu nền:

`docs: add team ownership and GitHub workflow`

Tích hợp cuối:

`chore(integration): switch main entry point to MVC application`

## Cách tự đưa lên GitHub

Clone repository, tạo branch ở trên, chép đúng cây thư mục trong gói Nguyên, chỉ add các file được phép sửa, commit bằng tài khoản Nguyên, push và tạo Pull Request. Nguyên phải tách Pull Request tài liệu nền và Pull Request tích hợp cuối.
