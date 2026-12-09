# Phần báo cáo của Long

## Mục phụ trách

1. Chiến lược kiểm thử unit, integration, E2E và security.
2. Node.js/Express web server và endpoint health.
3. Render Blueprint, kết nối GitHub và auto deploy.
4. Kết nối website Render với Supabase.
5. Log, giám sát, rollback và rủi ro vận hành.

## File minh chứng

- `server.js`
- `package.json`
- `package-lock.json`
- `.gitignore`
- `render.yaml`
- `tests/*.test.js`
- `docs/deployment/RENDER.md`

## Nội dung giải thích

Render được kết nối trực tiếp với GitHub; mỗi commit vào `main` có thể kích hoạt deploy. `/health` giúp Render và nhóm kiểm tra dịch vụ. Supabase là database/Auth độc lập; URL Render phải được thêm vào cấu hình redirect của Supabase.
