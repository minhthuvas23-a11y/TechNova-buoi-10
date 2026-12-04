"use strict";

// BƯỚC 3: Lấy các vùng HTML cần cập nhật. File này chỉ nạp trên products.html.
const productList = document.querySelector("#product-list");
const productStatus = document.querySelector("#product-status");
const productSearch = document.querySelector("#product-search");
const retryButton = document.querySelector("#retry-products");
const sortSelect = document.querySelector("#product-sort");
let products = []; // Dữ liệu gốc từ API; tìm kiếm không làm thay đổi mảng này.
let isLoading = false;
let productsReady = false;

// BƯỚC 5: Lọc trên mảng đã tải, không fetch lại mỗi lần gõ phím.
function renderProducts() {
  if (!productsReady) return;
  const keyword = productSearch.value.trim().toLowerCase();
  const visibleProducts = products.filter(product => product.title.toLowerCase().includes(keyword));
  // Sắp xếp trước khi render; chỉ đăng ký sự kiện change MỘT lần ở cuối file.
  if (sortSelect.value === "price-asc") visibleProducts.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-desc") visibleProducts.sort((a, b) => b.price - a.price);

  productList.replaceChildren();
  visibleProducts.forEach(product => productList.append(createProductCard(product)));
  productStatus.className = "text-secondary mb-3";
  productStatus.textContent = visibleProducts.length
    ? `Hiển thị ${visibleProducts.length} sản phẩm`
    : "Không tìm thấy sản phẩm phù hợp.";

}

// BƯỚC 6: Nối API với UI, có đủ trạng thái tải / thành công / lỗi.
async function loadProducts() {
  if (isLoading) return;
  isLoading = true;
  productsReady = false;
  sortSelect.disabled = true;
  productSearch.disabled = true;
  retryButton.hidden = true;
  productList.setAttribute("aria-busy", "true");
  productStatus.className = "text-secondary mb-3";
  productStatus.textContent = "Đang tải sản phẩm...";

  try {
    products = await fetchProducts();
    productsReady = true;
    renderProducts();
    sortSelect.disabled = false;
    productSearch.disabled = false;
  } catch (error) {
    productList.replaceChildren();
    productStatus.className = "alert alert-danger";
    productStatus.textContent = `${error.message} Kiểm tra kết nối Internet và thử lại.`;
    retryButton.hidden = false;
  } finally {
    productList.setAttribute("aria-busy", "false");
    isLoading = false;
  }
}

// BƯỚC 7: Đăng ký sự kiện, rồi tải dữ liệu lần đầu.
productSearch.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
retryButton.addEventListener("click", loadProducts);
loadProducts();
