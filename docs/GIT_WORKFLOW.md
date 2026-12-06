# Quy trình GitHub không xung đột

## Thiết lập tài khoản

Mỗi thành viên tạo tài khoản GitHub riêng và gửi username cho Nguyên. Nguyên vào repository, chọn Settings, Collaborators và mời đủ bốn thành viên còn lại.

## Branch cố định

- `feature/nguyen-integration`
- `feature/trung-controllers`
- `feature/hao-models-database`
- `feature/thuy-views-ui`
- `feature/long-cloud-tests`

Không commit trực tiếp vào `main`.

## Thứ tự Pull Request để dự án luôn kiểm soát được

1. Nguyên PR tài liệu nền (`docs`, ownership), chưa commit `src/app.js`.
2. Hảo PR `src/models`, `src/data`, `database`.
3. Thuỷ PR `public`, `src/views`.
4. Trung PR `src/controllers`.
5. Long PR server, package, tests, `render.yaml`; chưa bật production.
6. Nguyên PR tích hợp `src/app.js`, `src/config` và dọn các file legacy ở root.
7. Long bật Render sau khi main đạt `npm run check` và `npm test`.

Trong các PR trung gian, ứng dụng có thể chưa chạy vì module phụ thuộc chưa được merge đủ. Trạng thái bắt buộc chạy hoàn chỉnh được kiểm tra ở PR tích hợp cuối của Trung.

## Quy trình hằng ngày

```bash
git checkout main
git pull origin main
git checkout feature/<ten-branch>
git rebase main
# sửa đúng file sở hữu
git add <file-cua-minh>
git commit -m "feat(controller): mo ta thay doi"
git push origin feature/<ten-branch>
```

Sau đó tạo Pull Request vào `main`.

## Quy tắc commit

- `feat(view): ...` cho Thuỷ.
- `feat(controller): ...` cho Trung.
- `feat(model): ...` hoặc `feat(db): ...` cho Hảo.
- `test: ...` hoặc `deploy: ...` cho Long.
- `chore(integration): ...` hoặc `docs: ...` cho Nguyên.

Một commit chỉ giải quyết một mục tiêu, không dùng `git add .` nếu có file ngoài phạm vi.

## Review bắt buộc

- Model/database: Hảo + Nguyên review.
- Controller: Trung + Nguyên review.
- View: Thuỷ + Trung review để kiểm tra ID/hàm.
- Deploy/test: Long + Nguyên review.
- Integration: ít nhất hai thành viên khác review.

## Xử lý xung đột

1. Không chọn “Accept all” khi chưa hiểu.
2. Người sở hữu file quyết định nội dung cuối.
3. Rebase branch trên `main` mới nhất trước khi merge.
4. Chạy `npm run check` và `npm test` sau khi sửa conflict.
5. Không force push vào `main`.

## Cách để giảng viên thấy đóng góp từng người

Mỗi thành viên phải tự đăng nhập tài khoản của mình, tự push branch và tự tạo Pull Request. GitHub sẽ ghi đúng tài khoản trong commit, Pull Request và danh sách Contributors. Không dùng một tài khoản để upload thay cả nhóm.
