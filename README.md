# LoveChain v8 — Giao Diện Kem Ấm Mới & Cá Cược Xu Ảo Cho Cả 4 Game

Toàn bộ giao diện đã đập bỏ nền tối cũ, làm mới hoàn toàn theo phong cách **Kem ấm tươi sáng (tactile toy-card)** dành cho trẻ em, người lớn và nhóm bạn. **Tất cả 4 game đều chuyển sang cá cược xu ảo chung ví `wallets` (1.000.000đ/ngày)** — không còn phần thử thách 18+ hay hình phạt nhảy/yêu cầu.

## Luồng màn hình tách biệt hoàn toàn
1. **Trang giới thiệu (`index.html` → Splash):** Logo LoveChain + 4 icon game + nút **START GAME**.
2. **Hồ sơ cá nhân (`index.html` → Profile):** 6 avatar SVG + Tên + Mã PIN 4 số + ví xu ảo.
3. **Kho game (`index.html` → Hub):** Banner LoveChain + lưới **2×2 nổi khối** dẫn sang 4 file HTML riêng biệt.
4. **4 game độc lập:**
   - `noitu.html` — Nối Từ cá cược (2 tiếng, đồng hồ tròn, bong bóng hồng – xanh bạc hà, cược 20k–500k)
   - `rutgo.html` — Rút Gỗ 3D cá cược (nền kem sáng, thanh đo nguy cơ đổ, không thử thách, sập tháp thua cược)
   - `bom.html` — Gỡ Bom cá cược (giao diện kem–đỏ san hô tươi sáng, ES2019 nhẹ, thắng +cược / nổ -cược)
   - `phom.html` — Phỏm 2 Người (bàn nỉ xanh ngọc tươi + viền kem vàng ấm, Bot Na, kéo–thả bài bằng tay, xoay ngang 90°, ăn ×1 / chốt ×4 / cháy ×4 / ù ×5)

## File SQL chạy 1 lần trong Supabase SQL Editor
- `phom.sql` (nếu chưa chạy)
- `profiles.sql` (đăng nhập Tên + PIN 4 số)
- `wallet_games.sql` (chuyển xu ảo cho Nối Từ, Rút Gỗ 3D & Gỡ Bom)
