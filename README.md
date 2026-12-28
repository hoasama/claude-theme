# claude-theme

Bảy theme cho Claude desktop (tab Code), đóng gói thành một mod của Claude Code tên `phu-si-themes`.

## Đổi theme

Chuột phải vào một tin nhắn trong khung chat rồi chọn **Theme: Lá phong Torii**, **Theme: Hoa anh đào**, **Theme: Giáng sinh**, **Theme: Gojo & Geto**, **Theme: Gojo Satoru**, **Theme: Yato Dracula** hoặc **Theme: Mèo đi dạo**. Giao diện đổi ngay, các phiên khác đang mở có plugin đổi theo sau khoảng 2 giây, và các phiên sau vẫn giữ lựa chọn đó. Chọn **Theme: Mặc định của Claude** để gỡ theme và trở về giao diện gốc của app. Menu không hiện mục theme khi bấm vào link, code hoặc chữ đang bôi chọn.

## Lá phong Torii (mặc định)

- Chế độ sáng: núi Phú Sĩ, mặt trời đỏ, cổng torii bên hồ và tán lá phong bên trái.
- Chế độ tối: cùng cảnh đó dưới trăng.
- Lá phong rơi chậm, màu nhấn đỏ cam.

## Hoa anh đào

- Chế độ sáng: cành anh đào, mặt trời đỏ, chùa và núi Phú Sĩ bên hồ trên nền giấy màu kem.
- Chế độ tối: cùng cảnh đó dưới trăng, trời xanh đêm, chùa lên đèn.
- Cánh hoa nhỏ rơi chậm, màu nhấn hồng đậm. Hoa và chùa nằm hai bên khung chat.
- Bản SVG để mở bằng Inkscape: `tranh-anh-dao.svg`.

## Giáng sinh

- Chế độ sáng: cây thông phủ tuyết và hộp quà trên đồi tuyết ở bên phải khung chat, trời màu kem.
- Chế độ tối: cùng cảnh đó dưới trời đêm xanh.
- Tuyết rơi chậm, màu nhấn xanh thông. Cây to dần theo cỡ cửa sổ và luôn đứng cạnh khung chat.
- Bản SVG để mở bằng Inkscape: `tranh-giang-sinh.svg`.
- Muốn đổi hình thì sửa `cong-cu/ve-giang-sinh.py` rồi chạy `python cong-cu/ve-giang-sinh.py`, script ghi lại cả `scene.ts` và bản SVG.

## Gojo & Geto

- Chế độ tối: nền đen, hai nhân vật chibi nét trắng ở hai góc dưới, gọi tên nhau trong bong bóng thoại.
- Chế độ sáng: cùng cảnh đó trên nền xám nhạt.
- Cảnh đứng yên, màu nhấn xanh lam trầm.
- Bản SVG để mở bằng Inkscape: `tranh-gojo-geto.svg`. Sửa xong thì chạy `python cong-cu/chep-gojo-geto.py` để chép nét vào `scene.ts`.

## Gojo Satoru

- Chế độ sáng: Gojo ngước nhìn trời xanh ở bên phải khung chat, chữ tiếng Nhật phía trên (ẩn khi cửa sổ hẹp).
- Chế độ tối: cùng cảnh đó dưới ánh trăng.
- Cảnh đứng yên, màu nhấn xanh lam.
- Bản SVG để mở bằng Inkscape: `tranh-gojo-theme.svg`.

## Yato Dracula

- Chế độ tối: Yato ôm má hoảng hốt ở góc dưới bên phải, có viền trắng bao quanh, nền và giao diện theo bảng màu Dracula của VS Code, code cũng tô màu Dracula.
- Chế độ sáng: cùng nhân vật trên nền kem của Alucard, bản sáng chính thức của Dracula.
- Cảnh đứng yên, màu nhấn tím. Nhân vật to dần theo cỡ cửa sổ và luôn đứng cạnh khung chat.

## Mèo đi dạo

- Chế độ sáng: mèo xanh xám trên nền kem, đi bộ bên phải khung chat.
- Chế độ tối: mèo màu kem dịu trên nền xanh xám.
- Mèo bước liên tục, dấu chân mờ dần phía sau, màu nhấn xanh chàm.
- Bản SVG để mở bằng Inkscape: `tranh-meo.svg`.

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
| `hooks/phong/`, `hooks/anh-dao/`, `hooks/giang-sinh/`, `hooks/gojo-geto/`, `hooks/gojo/`, `hooks/yato/`, `hooks/meo/` | Mỗi theme một thư mục: `colors.ts` là bảng màu, `scene.ts` là cảnh nền |
| `cong-cu/ve-giang-sinh.py` | Script vẽ cảnh Giáng sinh |
| `cong-cu/chep-gojo-geto.py` | Script chép tranh Gojo & Geto vào theme |
| `hooks/bubble.ts` | Thêm màu bong bóng tin nhắn vào bảng màu |
| `hooks/make-colors.js` | Công cụ tạo màu đi kèm Claude Code, giữ nguyên |
| `tests/theme.test.tsx` | Kiểm tra màu, bản dự phòng, cảnh nền và menu đổi theme |

Thêm theme mới: tạo một thư mục như trên rồi thêm một dòng vào `hooks/themes.ts`, menu tự có mục mới.

Kiểm tra sau khi sửa:

```
claude plugin validate .
claude plugin test .
```
