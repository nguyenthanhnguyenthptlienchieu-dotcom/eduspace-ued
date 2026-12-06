# Hướng dẫn thành viên tự upload lên GitHub

Thay `<branch-cua-ban>` bằng branch ghi trong `members/<ten>/README.md`.

```bash
git clone https://github.com/nguyenthanhnguyenthptlienchieu-dotcom/eduspace-ued.git
cd eduspace-ued
git checkout -b <branch-cua-ban>
```

Giải nén gói cá nhân và chép các thư mục trong gói vào đúng thư mục repository. Sau đó:

```bash
git status
git add <chi-cac-file-cua-ban>
git commit -m "<commit-mau-trong-README-ca-nhan>"
git push -u origin <branch-cua-ban>
```

Mở GitHub, chọn **Compare and pull request**, tạo Pull Request vào `main`, gắn Trung và người review theo `docs/GIT_WORKFLOW.md`.

## Không được làm

- Không upload bằng tài khoản của Trung.
- Không commit trực tiếp vào `main`.
- Không dùng `git add .` khi có file ngoài phạm vi.
- Không đưa `node_modules`, `.env`, mật khẩu hoặc service role key lên GitHub.
- Không sửa file thành viên khác nếu chưa có issue và đồng ý.

Giảng viên sẽ kiểm tra đúng tài khoản commit, branch, Pull Request, thư mục sở hữu và danh sách Contributors.
