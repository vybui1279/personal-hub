# Violet Bùi — Personal Hub

Static site (HTML + CSS + JS thuần, không cần build). Mở `index.html` hoặc chạy `python -m http.server`.

- `index.html` – toàn bộ nội dung các section
- `style.css` – brand tokens ở `:root` (olive · espresso · giấy hồng, xanh, kem · chữ chartreuse; font Great Vibes + Noto Serif Display + Afacad)
- `script.js` – nav, reveal, marquee, thẻ Hobbies (sửa mảng `CARDS`), carousel khoá học, timeline
- Ảnh/video giữ nguyên cấu trúc thư mục cũ: `assets/ moments/ about-me/ logo/ writing/ media/ khoahoc-camnang/ lemonet/`
- `mood/` – ảnh cắt từ bộ poster thương hiệu; `gifts/` – ảnh bìa quà tặng
- `_reference/` – bản gốc từ hub.violetbui.com (bị .gitignore); `_reference/v1-kem-hong/` là giao diện kem hồng cũ

TODO: link nút "Đọc thêm trên Blog" (`#blogLink`) đang để `#`.

## Thư liên hệ

Form cuối trang → Google Apps Script (`google-sheet/Code.gs`) → lưu Google Sheet "Khách hàng Personal Hub", nhắn Telegram, gửi mail.

- Link nhận thư nằm ở `CONTACT.sheet` trong `script.js`.
- Mã bot Telegram nằm trong Script Properties (`TELEGRAM_TOKEN`) của Apps Script, không để trong repo.
- Sửa `Code.gs`: dán lại vào Apps Script (giữ dòng `SHEET_ID` đang có ở đó), rồi Deploy → Manage deployments → Edit → New version để giữ nguyên link.
