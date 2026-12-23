# claude-theme

Ba theme cho Claude desktop (tab Code), đóng gói thành một mod của Claude Code tên `phu-si-themes`.

## Đổi theme

Chuột phải vào một tin nhắn trong khung chat rồi chọn **Theme: Sakura Phú Sĩ**, **Theme: Lá phong Torii** hoặc **Theme: Đêm anh đào**. Giao diện đổi ngay, và các phiên sau vẫn giữ lựa chọn đó. Menu không hiện mục theme khi bấm vào link, code hoặc chữ đang bôi chọn.

## Sakura Phú Sĩ (mặc định)

- Chế độ sáng: tranh kiểu màu nước với núi Phú Sĩ phủ tuyết, mặt trời hồng, đồi thông bên hồ và cành anh đào bên trái.
- Chế độ tối: đêm trăng với núi Phú Sĩ, tán anh đào và thuyền đèn trên hồ, dồn về bên phải để khung chat không che.
- Cánh hoa rơi, sóng và mây trôi chậm.

## Lá phong Torii

- Chế độ sáng: núi Phú Sĩ, mặt trời đỏ, cổng torii bên hồ và tán lá phong bên trái.
- Chế độ tối: cùng cảnh đó dưới trăng.
- Lá phong rơi chậm, màu nhấn đỏ cam.

## Đêm anh đào

- Chế độ tối: núi Phú Sĩ phủ tuyết dưới trăng tròn, trời chàm ngả hồng, anh đào hai bên.
- Chế độ sáng: cùng cảnh đó với màu phấn lúc sớm mai.
- Cánh hoa rơi chậm, màu nhấn tím hồng.
- Bản SVG để mở bằng Inkscape: `tranh-phu-si-dem-hoa.svg`.

## Chung cho cả ba

- Tin nhắn có card nền đặc để chữ luôn dễ đọc trên cảnh.
- Tự theo chế độ sáng hoặc tối của app.

Terminal và editor không vẽ theme.

## Cài đặt

Trong Claude desktop: bấm **+** cạnh ô nhập, chọn **Plugins**, **Add marketplace**, nhập `hoasama/claude-theme`, rồi **Add plugin**.

Trong terminal:

```
claude plugin install phu-si-themes --marketplace hoasama/claude-theme
```

Hai cách trên lấy mã từ nhánh mặc định (`main`). Mã đang phát triển nằm ở nhánh `dev`; chạy thử từ thư mục đã clone:

```
git switch dev
claude plugin install phu-si-themes --marketplace ./ --scope local
```

Rồi mở một phiên mới của thư mục này trong Claude desktop.

## Cấu trúc

| File | Nội dung |
| --- | --- |
| `hooks/themes.ts` | Danh sách theme và kiểu dáng tin nhắn dùng chung |
| `hooks/register.tsx` | Đặt theme khi phiên bắt đầu, vẽ cảnh nền, thêm menu chuột phải |
| `hooks/sakura/`, `hooks/phong/`, `hooks/dem-hoa/` | Mỗi theme một thư mục: `colors.ts` là bảng màu, `scene.ts` là cảnh nền |
| `hooks/bubble.ts` | Thêm màu bong bóng tin nhắn vào bảng màu |
| `hooks/petals.ts` | Cánh hoa rơi dùng chung cho các theme anh đào |
| `hooks/make-colors.js` | Công cụ tạo màu đi kèm Claude Code, giữ nguyên |
| `tests/theme.test.tsx` | Kiểm tra màu, bản dự phòng, cảnh nền và menu đổi theme |

Thêm theme mới: tạo một thư mục như trên rồi thêm một dòng vào `hooks/themes.ts`, menu tự có mục mới.

Kiểm tra sau khi sửa:

```
claude plugin validate .
claude plugin test .
```
