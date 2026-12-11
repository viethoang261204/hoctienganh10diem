/* Thêm / đổi mật khẩu tài khoản:  npm run add-user -- <tên> <mật khẩu>
   Xóa tài khoản:                   npm run add-user -- <tên> --delete
   Mật khẩu được băm scrypt (có salt) trước khi lưu vào data/users.json. */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const FILE = path.join(__dirname, "..", "data", "users.json");
const [name, pass] = process.argv.slice(2);
if (!name || !pass) { console.log("Cách dùng: npm run add-user -- <tên> <mật khẩu>   |   npm run add-user -- <tên> --delete"); process.exit(1); }

const user = name.trim().toLowerCase();
if (!/^[a-z0-9_.-]{3,64}$/.test(user)) { console.error("Tên chỉ gồm chữ thường không dấu, số, . _ - (3–64 ký tự)."); process.exit(1); }

let users = {};
try { users = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) { /* file mới */ }

if (pass === "--delete") {
  delete users[user];
  console.log("Đã xóa tài khoản", user);
} else {
  const salt = crypto.randomBytes(16);
  users[user] = { salt: salt.toString("hex"), hash: crypto.scryptSync(pass, salt, 64).toString("hex") };
  console.log("Đã lưu tài khoản", user);
}
fs.mkdirSync(path.dirname(FILE), { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(users, null, 2) + "\n");
