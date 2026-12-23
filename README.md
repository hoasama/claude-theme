# claude-theme

Theme **Sakura Phú Sĩ** cho Claude desktop (tab Code), đóng gói thành một mod của Claude Code tên `fuji-sakura`.

- Chế độ sáng: tranh kiểu màu nước với núi Phú Sĩ phủ tuyết, mặt trời hồng, đồi thông bên hồ và cành anh đào bên trái.
- Chế độ tối: đêm trăng với núi Phú Sĩ, tán anh đào và thuyền đèn trên hồ, dồn về bên phải để khung chat không che.
- Cánh hoa rơi, sóng và mây trôi chậm.
- Tin nhắn có card nền đặc để chữ luôn dễ đọc trên cảnh.
- Tự theo chế độ sáng hoặc tối của app.

Terminal và editor không vẽ theme.

## Cài đặt

Trong Claude desktop: bấm **+** cạnh ô nhập, chọn **Plugins**, **Add marketplace**, nhập `hoasama/claude-theme`, rồi **Add plugin**.

Trong terminal:

```
claude plugin install fuji-sakura --marketplace hoasama/claude-theme
```

Hai cách trên lấy mã từ nhánh mặc định (`main`). Mã đang phát triển nằm ở nhánh `dev`; chạy thử từ thư mục đã clone:

```
git switch dev
claude --plugin-dir .
```

## Cấu trúc

| File | Nội dung |
| --- | --- |
| `hooks/look.ts` | Bảng màu và kiểu dáng tin nhắn |
| `hooks/scene.ts` | Ghép hai cảnh, chuyển động và cánh hoa rơi |
| `hooks/scene-day.ts` | Cảnh SVG cho chế độ sáng |
| `hooks/scene-night.ts` | Cảnh SVG cho chế độ tối |
| `hooks/register.tsx` | Đặt theme khi phiên bắt đầu và vẽ cảnh nền |
| `hooks/make-colors.js` | Công cụ tạo màu đi kèm Claude Code, giữ nguyên |
| `tests/theme.test.tsx` | Kiểm tra màu, bản dự phòng và cảnh nền |

Kiểm tra sau khi sửa:

```
claude plugin validate .
claude plugin test .
```
