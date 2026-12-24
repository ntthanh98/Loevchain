# LoveChain v5 — Nối Từ Tình Yêu & Rút Gỗ 3D

Game cặp đôi online **2 máy qua Supabase**, đặt phẳng toàn bộ file cùng 1 chỗ để dễ upload và sửa ngay trên điện thoại.

## Có gì mới ở v5?
- **2 giao diện (Sáng kem hồng Pastel / Tối Rose-Gold):** đổi ngay ở nút góc trên màn hình.
- **Chọn 1 trong 2 game:**
  1. **Nối Từ Tình Yêu** (đúng 2 tiếng, chỉ đối phương duyệt từ mới, tự ghi nhớ vào kho từ chung `custom_words`).
  2. **Rút Gỗ 3D (Three.js + OrbitControls):** vuốt xoay 360° trái/phải/lên/xuống, thanh gỗ giống hệt màu lúc đầu, rút ra ẩn **35% trống / 25% câu hỏi / 20% thử thách 18+ / 20% đặc quyền**.
- **Chế độ ghép đôi 2 nút:** Ngẫu nhiên & Từ khóa bí mật.
- **Hiệu ứng chiến thắng + đồng hồ đếm ngược cho MỌI hình phạt (50% AI chọn / 30% Nhảy 2p / 20% Yêu cầu).**

## Gỡ Bom Tình Yêu (`bom.html`)
Chơi 2–5 người, mỗi người một máy, không cần Supabase. Người cầm bom đọc mã 5 số, người cầm sách nhập mã để mở đúng bộ luật. 6 loại mô-đun, 9 cấp độ, mỗi mã một bom và luật khác.

## Cấu trúc file phẳng (đặt chung 1 thư mục trên GitHub)
- `index.html` — Giao diện & logic chính
- `data.js` — Kho từ Nối Từ, câu hỏi/thử thách Rút Gỗ, thưởng/phạt (dễ tự sửa trên điện thoại)
- `bom.html` — Game Gỡ Bom (tự chứa, chạy được trên iPhone đời cũ)
- `jenga3d.js` — Tháp gỗ 3D Three.js xoay bằng tay
- `README.md`, `LICENSE` (MIT), `vercel.json`
