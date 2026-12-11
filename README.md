# Ôn thi VSTEP – English File Pre-intermediate (Units 7–12)

Trang ôn 4 kỹ năng Nghe – Nói – Đọc – Viết. Viết và Nói được Claude chấm qua máy chủ. Nghe, Đọc và Ngữ pháp được chấm offline. Phải đăng nhập mới vào được trang.

## Chạy trên máy

```bash
npm install
cp .env.example .env      # rồi điền TEAMSOCLO_API_KEY và SESSION_SECRET
npm start                 # http://localhost:3000
```

## Tài khoản

Tài khoản lưu ở `data/users.json`, mật khẩu băm bằng scrypt.

```bash
npm run add-user -- tenmoi matkhau      # thêm tài khoản hoặc đổi mật khẩu
npm run add-user -- tenmoi --delete     # xoá tài khoản
```

- Gói token AI dùng chung cho mọi tài khoản.
- Điểm và lịch sử làm bài lưu riêng từng tài khoản, ở `DATA_DIR/<tên>.json`.

## Deploy lên Render

1. New → **Blueprint** → chọn repo này. Render đọc `render.yaml` và tạo gói **Free**, không tốn tiền.
2. Ở mục Environment, điền `TEAMSOCLO_API_KEY`. `SESSION_SECRET` được Render tự sinh.
3. Gói Free không có ổ đĩa: điểm trên máy chủ mất mỗi lần site khởi động lại, nhưng trình duyệt vẫn giữ bản sao và tự đồng bộ lại. Site không ai vào 15 phút sẽ tự tắt, lần vào sau phải chờ khoảng 30–60 giây.
4. Muốn lưu điểm chắc chắn: đổi sang `plan: starter` (khoảng $7/tháng), thêm khối `disk` (mountPath `/var/data`, $0.25/GB/tháng) và đặt `DATA_DIR=/var/data/store`.

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `TEAMSOCLO_API_KEY` | – | Key gateway Claude (bắt buộc để chấm AI) |
| `SESSION_SECRET` | ngẫu nhiên | Khoá ký cookie đăng nhập |
| `DATA_DIR` | `data/store` | Nơi lưu điểm từng tài khoản |
| `AI_MODEL` | `claude-opus-5-5` | Model chấm |
| `DAILY_GRADE_CAP` | `300` | Số lượt chấm AI tối đa mỗi ngày, tính cho cả trang |
| `GRADES_PER_IP_PER_HOUR` | `15` | Số lượt chấm AI mỗi IP mỗi giờ |

## Bảo mật

- Key API chỉ nằm trên máy chủ, ở biến môi trường. Trình duyệt không bao giờ thấy key.
- Cookie phiên là HttpOnly, SameSite=Lax, Secure khi chạy production, ký bằng HMAC và có hạn 14 ngày.
- Đăng nhập giới hạn 10 lần mỗi 15 phút. API giới hạn tần suất gọi và kiểm tra Origin.
- Dùng helmet: CSP chặt (không có script inline), HSTS, chặn nhúng iframe, noindex.
- Chưa đăng nhập thì không tải được bất cứ trang, tệp JS, audio hay API nào.
