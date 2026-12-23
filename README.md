# claude-theme

Theme **Sakura Phú Sĩ** cho Claude desktop (tab Code), đóng gói thành một mod của Claude Code tên `fuji-sakura`.

- Núi Phú Sĩ kiểu khắc gỗ mọc lên từ hồ gợn sóng, mặt trời đỏ sau đỉnh núi. Bản tối là trăng.
- Cành anh đào ở góc trên bên trái, cánh hoa rơi chậm.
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
| `hooks/scene.ts` | Cảnh nền SVG: núi, hồ, hoa, mây |
| `hooks/register.tsx` | Đặt theme khi phiên bắt đầu và vẽ cảnh nền |
| `hooks/make-colors.js` | Công cụ tạo màu đi kèm Claude Code, giữ nguyên |
| `tests/theme.test.tsx` | Kiểm tra màu, bản dự phòng và cảnh nền |

Kiểm tra sau khi sửa:

```
claude plugin validate .
claude plugin test .
```
