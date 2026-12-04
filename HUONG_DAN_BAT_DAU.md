# Đọc và phát triển tiếp TechNova

Mở thư mục TechNova-buoi-10 bằng VS Code, dùng Live Server mở index.html.
Cần Internet để tải Bootstrap, ảnh và DummyJSON. Không cần npm hoặc backend.

## Thứ tự đọc code

1. products.html: tìm vùng product-list và template product-card-template.
2. assets/js/config.js: xem BASE_URL, CATEGORY, LIMIT.
3. assets/js/api.js: fetch -> response.ok -> response.json() -> data.products.
   Danh sách trả object chứa mảng products, chi tiết trả một object sản phẩm.
4. assets/js/ui.js: clone template, điền textContent, tạo link product-detail.html?id=ID.
5. assets/js/products.js: await fetchProducts(), giữ mảng gốc, tìm/sắp xếp rồi render.
6. assets/js/product-detail.js: URLSearchParams đọc ID -> fetchProductById(id)
   -> renderDetail(product). API kiểm tra danh mục trước khi đưa lên giao diện.
7. assets/js/storage.js và cart-store.js: đọc JSON, kiểm tra số lượng,
   find sản phẩm đã có, cộng số lượng rồi lưu ID + quantity.
8. assets/js/cart.js: đọc giỏ -> lấy sản phẩm API theo từng ID -> render và tính tổng.
9. assets/js/home.js: dùng lại fetchProducts và createProductCard cho bốn card đầu.
10. account.js, dang-ky.js, dang-nhap.js và contact.js: validate trước khi lưu.

## Theo dõi một sản phẩm

- Mở products.html, F12 -> Network -> Fetch/XHR -> tải lại.
- Request danh sách: https://dummyjson.com/products/category/mobile-accessories?limit=24
- Chọn một card, xem id trên URL và request /products/ID trong Network.
- Nhập số lượng rồi thêm giỏ. Application -> Local Storage -> technova_cart:

```json
[{ "id": 99, "quantity": 2 }]
```

ID ở trên chỉ minh họa cấu trúc. Khi thực hành phải lấy ID thật của card API.
Giá không nằm trong storage; trang giỏ gọi API để lấy giá USD và tồn kho hiện tại.
Đổi số lượng trong giỏ rồi bấm Cập nhật. Số lượng sai không được lưu.
Sản phẩm không tải được hoặc vượt tồn kho chưa được cộng vào tạm tính.

## Phân biệt vai trò file

- HTML: khung, label, template và vùng thông báo.
- CSS/Bootstrap: màu, kích thước, grid và responsive.
- config.js: địa chỉ nguồn; api.js: lấy và kiểm tra dữ liệu.
- ui.js: cách dựng card dùng chung; các file theo trang: gọi API và xử lý sự kiện.
- storage.js: đọc/ghi; cart-store.js: quy tắc dữ liệu giỏ.
- Script dùng defer, nạp storage/config/api trước các file sử dụng chúng.

Dùng Ctrl+Shift+F tìm product-list, createProductCard, fetchProducts,
fetchProductById hoặc technova_cart để lần từ HTML sang JS.

## Bài tập tiếp theo

Thêm lọc Còn hàng trên danh sách API. Kết hợp được với ô tìm tên và sắp xếp giá.
Chỉ lọc mảng đã tải, không gọi API lại sau mỗi lần gõ. Không ghi đè mảng gốc.
Tự giải thích fetch, async/await, response.ok, URLSearchParams và JSON localStorage.
Xem thêm NOTE_REVIEW_CUA_THAY.txt để biết các phần thầy đã chỉnh.

Nguồn dữ liệu: https://dummyjson.com/docs/products. Đây là dữ liệu shop mẫu.
Tài khoản và liên hệ chỉ thực hành trên trình duyệt. Mật khẩu demo còn lưu trong
shop_users, không dùng mật khẩu thật. Có thêm đặt đơn demo, không có thanh toán thật.

## Bước đặt đơn demo

Từ giỏ hợp lệ bấm Đặt đơn demo để vào checkout.html. Đọc checkout.js theo thứ tự:
readCheckoutItems -> renderCheckout -> readReceiver -> sự kiện submit -> showOrder.
Form hợp lệ mới lấy lại sản phẩm API, kiểm tra số lượng và tổng giá. Sau khi lưu
đơn vào technova_last_order thành công mới xóa technova_cart. Chỉ giữ đơn gần nhất,
không có trang lịch sử đơn. Refresh URL có ?order=... để xem lại xác nhận.

Thử tên toàn dấu cách, số điện thoại thiếu số, email sai, địa chỉ quá ngắn,
giỏ trống và API lỗi. Những trường hợp này không được tạo đơn hoặc xóa giỏ.
