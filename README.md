# LoveChain v6 — Nối Từ, Rút Gỗ 3D, Gỡ Bom & Phỏm 2 Người

Bộ game cặp đôi & nhóm bạn online, đặt phẳng toàn bộ file cùng 1 thư mục gốc để dễ upload và sửa ngay trên điện thoại.

## Danh sách game
1. **Nối Từ Tình Yêu (`index.html` + `data.js`)** — đúng 2 tiếng, chỉ đối phương duyệt từ mới, tự ghi nhớ vào kho từ chung `custom_words`, ghép đôi heartbeat (ngẫu nhiên & từ khóa bí mật).
2. **Rút Gỗ 3D (`index.html` + `jenga3d.js` + `data.js`)** — tháp 12 tầng / 36 thanh (Three.js + OrbitControls), vuốt xoay 360°, ẩn **35% trống / 25% câu hỏi / 20% thử thách (`sweet` hoặc `spicy`) / 20% đặc quyền**.
3. **Gỡ Bom Tình Yêu (`bom.html`)** — chơi 2–5 người, mỗi người một máy, không cần Supabase. Nhập mã 5 số, 6 loại mô-đun, 9 cấp độ.
4. **Phỏm 2 Người (`phom.html` + `phom.sql`)** — 2 người chơi thật + Bot Na làm MC/chia bài (hỏi tự xáo/tự chia, tự chat vui), phòng riêng qua Supabase Realtime, ví xu ảo **1.000.000đ/ngày** (giờ VN) & hộp thế chấp/yêu cầu.

## Cấu trúc file phẳng (đặt chung 1 thư mục trên GitHub)
- `index.html` — Sảnh chung LoveChain + Nối Từ + Rút Gỗ 3D
- `data.js` — Kho từ Nối Từ, câu hỏi/thử thách Rút Gỗ, thưởng/phạt (dễ tự sửa trên điện thoại)
- `jenga3d.js` — Tháp gỗ 3D Three.js xoay bằng tay
- `bom.html` — Game Gỡ Bom (tự chứa, chạy tốt trên iPhone đời cũ)
- `phom.html` — Game Phỏm 2 người & Bot Na (tự chứa)
- `phom.sql` — Script chạy 1 lần trong Supabase SQL Editor để tạo `wallets`, `phom_rooms` và các hàm RPC
- `README.md`, `LICENSE` (MIT), `vercel.json`
