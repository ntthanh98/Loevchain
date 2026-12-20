# LoveChain — Nối Từ Tình Yêu

Game **nối từ tình yêu online 2 máy** với chế độ ghép đôi tự động, bộ lọc thưởng/phạt cảm xúc và nhạc nền dịu nhẹ.

## Tính năng nổi bật
- **Ghép đôi 2 máy không cần tạo phòng:**
  - **Ghép đôi ngẫu nhiên** theo cùng gu (`Ngọt ngào` / `Tình tứ 18+` / `Táo bạo`).
  - **Ghép riêng với người yêu** bằng từ khóa bí mật chung.
- **Luật chơi chuẩn:** Ván đầu chọn ngẫu nhiên người đi trước, các ván sau người thắng đi trước, AI ra từ mở màn.
- **Thưởng & Phạt tăng cảm xúc:** Phần thưởng lãng mạn/tình tứ 18+ tinh tế, hình phạt linh hoạt (AI chọn, **Nhảy 2 phút** có đồng hồ đếm ngược, hoặc theo yêu cầu người thắng).
- **Nhạc nền hộp nhạc dịu nhẹ:** Bật/tắt độc lập trên từng thiết bị.
- **Đồng bộ real-time:** Hoạt động qua Supabase Realtime, không cần thuê server WebSocket riêng.

## Công nghệ
- HTML5 / Tailwind CSS / JavaScript (bản 1 file gọn nhẹ, triển khai nhanh trên Vercel)
- [Supabase](https://supabase.com) (Database & Realtime sync giữa 2 máy)
- Web Audio API (âm thanh nền tự tổng hợp)

## Chạy & triển khai
1. Chạy SQL tạo 2 bảng `match_queue` và `matches` trên Supabase (bật Realtime cho `matches`).
2. `index.html` đã gắn sẵn `SUPABASE_URL` và `SUPABASE_ANON_KEY` (publishable key).
3. Import repo GitHub này vào [Vercel](https://vercel.com) và bấm **Deploy**.

## Lộ trình nâng cấp
- Nạp kho từ điển tiếng Việt **100.000 từ** (`vi_100k.json`).
- Tách backend Next.js + Vercel Serverless để gắn **Gemini API** kiểm tra nghĩa từ thông minh và bảo mật key.

## Giấy phép
Phát hành theo giấy phép [MIT](./LICENSE).
