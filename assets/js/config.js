"use strict";
// Đổi URL và danh mục tại đây, không sửa rải rác trong các trang.
// DummyJSON: dữ liệu shop mẫu, GET công khai không cần API key.
// Tài liệu: https://dummyjson.com/docs/products
const API_CONFIG = {
  BASE_URL: "https://dummyjson.com",
  CATEGORY: "mobile-accessories",
  LIMIT: 24
};
// Giá API là USD. Không thêm ký hiệu đ vào số tiền nguồn.
