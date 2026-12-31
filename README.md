# LoveChain v8 — Giao Diện Kem Ấm Mới, 5 Game Độc Lập & Kho Game Web

Toàn bộ giao diện sử dụng phong cách **Kem ấm tươi sáng (tactile toy-card)** dành cho trẻ em, người lớn và nhóm bạn. **Tất cả game dùng chung ví xu ảo `wallets` (`1.000.000đ`/ngày theo giờ Việt Nam)** — không còn thử thách 18+ hay hình phạt cũ.

## Cấu trúc thư mục
- **Thư mục gốc (`/`):** 6 file HTML (`index.html`, `noitu.html`, `rutgo.html`, `bom.html`, `phom.html`, `trieuphu.html`), JS/cấu hình (`data.js`, `jenga3d.js`, `manifest.json`, `sw.js`, `vercel.json`), 4 file SQL (`phom.sql`, `profiles.sql`, `wallet_games.sql`, `web_games.sql`), `README.md`, `AGENTS.md`, `LICENSE`.
- **Thư mục `images/`:** 12 avatar chibi pastel (`avt-cat.png` → `avt-star.png`, `avt-boy1..3.png`, `avt-girl1..3.png`) + `icon-192.png` + `icon-512.png`.

## Luồng màn hình trong `index.html`
1. **Trang giới thiệu (`splashView`):** Logo LoveChain + icon các game + nút **START GAME**.
2. **Hồ sơ cá nhân (`profileView`):** 12 avatar chibi đất sét (có hiệu ứng nhún/lắc/ăn mừng) + Tên + Mã PIN 4 số (`lc_login`) + nút nhận `1.000.000đ`/ngày (tự làm mờ & khóa khi đã nhận hôm nay).
3. **Kho game (`hubView`):** Banner LoveChain + lưới thẻ game dẫn sang 5 file HTML riêng biệt.
4. **Kho Game Web (`webView` — tab riêng `Game Web`):** Dán link game web ngoài, bấm **Lấy info** để lấy tên/icon (Microlink + dự phòng Google Favicon), chọn **OK (Lưu riêng)** hoặc **Share (Kho chung)** qua Supabase (`lc_share_web_game`, tự chặn trùng URL).

## Danh sách 5 game độc lập
- **`noitu.html` — Nối Từ:** 2 tiếng, đồng hồ tròn, từ điển tự học (`custom_words`), cược `20k–500k` (`lc_settle`), có chế độ **đấu solo Bot AI**.
- **`rutgo.html` — Rút Gỗ 3D:** Three.js `r128`, thanh đo nguy cơ đổ, cược `20k–500k` (`lc_settle`), có chế độ **đấu solo Bot AI**.
- **`bom.html` — Gỡ Bom:** 2–5 người, mã ván 5 số, 6 mô-đun, 9 cấp, ES2019 nhẹ, cược `50k–500k` (`lc_adjust_wallet`), có nút **Trợ lý AI gợi ý bước tiếp**.
- **`phom.html` — Phỏm 2 Người:** bàn nỉ xanh ngọc, Bot Na (MC + chế độ **đấu solo Bot Na AI** + nút **Gợi ý AI**), kéo–thả xếp bài, đếm ngược 30s, xoay ngang 90° (`body.force-rotate`), ES2019 nhẹ, ăn ×1 / chốt ×4 / cháy ×4 / ù ×5.
- **`trieuphu.html` — Ai Là Triệu Phú Nhí (Lớp 1–2):**
  - **2 lớp riêng biệt:** `Lớp 1` (48 câu) và `Lớp 2` (48 câu) — tổng 96 câu + tự sinh Toán nhanh vô hạn + chống lặp câu (`tp_seen_g*`), mỗi lượt **10 câu tăng dần độ khó (3 Dễ → 4 Vừa → 3 Hóc búa)**.
  - **2 chế độ:** `1 Bé chinh phục` (mốc an toàn Câu 5 = `100.000đ`, Câu 10 = `1.000.000đ`, 3 trợ giúp `50:50` / `Hỏi Cô` / `Hỏi Bạn`, giọng đọc `vi-VN`) và `Cùng máy` (mỗi bé chơi trọn 5 câu riêng biệt rồi chuyển máy) và `2 Máy` (online qua mã phòng `TP-XXXX`, tái sử dụng bảng `phom_rooms` không cần thêm SQL).
  - **Màn hình Bảng Vàng Vinh Danh:** bục vinh danh Hạng 1 / Hạng 2, pháo hoa giấy, cộng xu ảo chung ví qua `lc_adjust_wallet` (ES2019 nhẹ, không trừ xu khi sai).

## File SQL chạy 1 lần trong Supabase SQL Editor
Chạy theo thứ tự (mỗi file copy toàn bộ dán vào SQL Editor rồi bấm **Run**):
1. `phom.sql` (tạo bảng `wallets`, `phom_rooms`, bật RLS kèm policy & RPC `phom_claim`, `phom_join`, `phom_commit`)
2. `profiles.sql` (đăng nhập Tên + PIN 4 số: `lc_login`, `lc_update_profile`)
3. `wallet_games.sql` (chuyển xu ảo chung cho các game khác: `lc_settle`, `lc_adjust_wallet` — nếu chạy trước `phom.sql` thì chọn *Run without RLS*)
4. `web_games.sql` (bảng `web_games` + RPC `lc_share_web_game` chống trùng URL)

## Quy tắc cập nhật & triển khai
- Tải nguyên cấu trúc thư mục gốc kèm thư mục **`images/`** lên GitHub Pages (`main` / `root`).
- Cache PWA hiện tại trong `sw.js`: **`lovechain-v8.10-shell`** (luôn nâng `CACHE_NAME` mỗi khi sửa code hoặc ảnh).
- Mọi thay đổi/bổ sung game phải được ghi nhận lại trong **`README.md`** và **`AGENTS.md`**.
