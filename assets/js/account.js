"use strict";
// Giữ key cũ để tài khoản học sinh đã đăng ký vẫn dùng được.
function readUsers() {
  const users = Store.read("shop_users", []);
  return Array.isArray(users) ? users.filter(user => user && typeof user.name === "string" &&
    typeof user.email === "string" && typeof user.password === "string") : [];
}
function showAccountMessage(text, type = "error") {
  const box = document.getElementById("message-box");
  box.textContent = text;
  box.className = "message-box " + type;
}
