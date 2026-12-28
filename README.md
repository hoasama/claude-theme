# claude-theme

Ba theme cho Claude desktop (tab Code), đóng gói thành một mod của Claude Code tên `phu-si-themes`.

## Đổi theme

Chuột phải vào một tin nhắn trong khung chat rồi chọn **Theme: Christmas**, **Theme: Strolling Cat** hoặc **Theme: Unbothered Duck**. Giao diện đổi ngay, các phiên khác đang mở có plugin đổi theo sau khoảng 2 giây, và các phiên sau vẫn giữ lựa chọn đó. Chọn **Theme: Claude Default** để gỡ theme và trở về giao diện gốc của app. Menu không hiện mục theme khi bấm vào link, code hoặc chữ đang bôi chọn.

## Christmas (mặc định)

- Chế độ sáng: cây thông phủ tuyết và hộp quà trên đồi tuyết ở bên phải khung chat, trời màu kem.
- Chế độ tối: cùng cảnh đó dưới trời đêm xanh.
- Tuyết rơi chậm, màu nhấn xanh thông. Cây to dần theo cỡ cửa sổ và luôn đứng cạnh khung chat.
- Bản SVG để mở bằng Inkscape: `christmas.svg`.
- Muốn đổi hình thì sửa `tools/draw_christmas.py` rồi chạy `python tools/draw_christmas.py`, script ghi lại cả `scene.ts` và bản SVG.

## Strolling Cat

- Chế độ sáng: mèo xanh xám trên nền kem, đi bộ bên phải khung chat.
- Chế độ tối: mèo màu kem dịu trên nền xanh xám.
- Mèo bước liên tục, dấu chân mờ dần phía sau, màu nhấn xanh chàm.
- Bản SVG để mở bằng Inkscape: `strolling-cat.svg`.

## Unbothered Duck

- Chế độ sáng: chú vịt cầm cốc ngồi cạnh laptop bốc cháy ở bên phải khung chat, nền vàng bơ.
- Chế độ tối: cùng cảnh đó trên nền nâu ấm.
- Lửa và nét vẽ rung nhẹ liên tục, màu nhấn cam lửa. Hình to dần theo cỡ cửa sổ.
- Bản SVG để mở bằng Inkscape: `duck.svg`.

## Chung cho mọi theme

- Tin nhắn có card nền đặc để chữ luôn dễ đọc trên cảnh.
- Tự theo chế độ sáng hoặc tối của app.

Terminal và editor không vẽ theme.

### Activity panel bị đóng khi bật theme

App Claude tự ẩn Activity panel khi theme có cảnh nền. Khi cảnh nền đã hiện, bấm nút **Activity panel** ở góc trên bên phải phiên để mở lại. Chỉ cần làm một lần, app sẽ nhớ cho các lần đổi theme sau.

## Cài đặt

Trong Claude desktop: bấm **+** cạnh ô nhập, chọn **Plugins**, **Add marketplace**, nhập `hoasama/claude-theme`, rồi **Add plugin**.

Trong terminal:

```
claude plugin install phu-si-themes --marketplace hoasama/claude-theme
```

Hai cách trên lấy mã từ nhánh mặc định (`main`). Mã đang phát triển nằm ở nhánh `dev`; chạy thử từ thư mục đã clone:

```
git switch dev
claude plugin install phu-si-themes --marketplace ./ --scope user
```

Rồi mở một phiên mới trong Claude desktop. Bản cài này đọc mã từ thư mục đã clone, nên đừng xóa hay chuyển thư mục đó.

Plugin chỉ chạy khi cài cho mọi repo (`--scope user`, cũng là mặc định). Cài với `--scope local` hoặc `--scope project` thì theme không được áp dụng, vì app giữ lại màu khi chuyển sang repo không có plugin.

## Cấu trúc

| File | Nội dung |
| --- | --- |
| `hooks/themes.ts` | Danh sách theme và kiểu dáng tin nhắn dùng chung |
| `hooks/register.tsx` | Đặt theme khi phiên bắt đầu, vẽ cảnh nền, thêm menu chuột phải |
| `hooks/christmas/`, `hooks/strolling-cat/`, `hooks/duck/` | Mỗi theme một thư mục: `colors.ts` là bảng màu, `scene.ts` là cảnh nền |
| `tools/draw_christmas.py` | Script vẽ cảnh Christmas |
| `hooks/bubble.ts` | Thêm màu bong bóng tin nhắn vào bảng màu |
| `hooks/make-colors.js` | Công cụ tạo màu đi kèm Claude Code, giữ nguyên |
| `tests/theme.test.tsx` | Kiểm tra màu, bản dự phòng, cảnh nền và menu đổi theme |

Thêm theme mới: tạo một thư mục như trên rồi thêm một dòng vào `hooks/themes.ts`, menu tự có mục mới.

Kiểm tra sau khi sửa:

```
claude plugin validate .
claude plugin test .
```
