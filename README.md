# 📝 Todo Application Challenge - React.js + Tailwind CSS

Dự án chuyển đổi ứng dụng **Todo List** từ Vanilla JavaScript sang **React.js** kết hợp với **Tailwind CSS**. Mục tiêu là xây dựng một ứng dụng quản lý công việc hiện đại, có khả năng lưu trữ dữ liệu và giao diện phản hồi (responsive).

## 🚀 Mục tiêu dự án
Tái cấu trúc và nâng cấp ứng dụng Todo với các công nghệ mới nhất để cải thiện hiệu suất và trải nghiệm người dùng.
* **Demo mẫu:** [Coding2Go Todo App](https://www.coding2go.com/todo-application/)

## 🛠 Tech Stack
- **Framework:** React.js (v18+)
- **Build Tool:** Vite (khuyến khích)
- **Styling:** Tailwind CSS (v3+)
- **Storage:** LocalStorage API

## 📋 Yêu cầu chức năng

### 1. Thêm công việc (Add Todo)
- [ ] Nhập nội dung qua input field.
- [ ] Thêm bằng nút "ADD" hoặc phím `Enter`.
- [ ] Tự động xóa trống input sau khi thêm.
- [ ] **Validation:** Không cho phép nội dung rỗng hoặc chỉ toàn khoảng trắng.

### 2. Hiển thị & Tương tác
- [ ] Hiển thị danh sách Todo trực quan.
- [ ] **Checkbox:** Đánh dấu hoàn thành (Toggle state).
- [ ] **Nội dung:** Hiển thị text rõ ràng.
- [ ] **Nút Xóa:** Loại bỏ Todo khỏi danh sách ngay lập tức.

### 3. Trạng thái Hoàn thành
Khi một Todo được đánh dấu là xong:
- [ ] Checkbox chuyển sang màu `accent`.
- [ ] Text nội dung hiển thị gạch ngang (`line-through`).
- [ ] Màu chữ chuyển sang tông `secondary`.

### 4. Lưu trữ dữ liệu (Persistence)
- [ ] Sử dụng `localStorage` để đồng bộ dữ liệu.
- [ ] Tự động lưu khi: Thêm, Xóa, hoặc Đổi trạng thái.
- [ ] Tự động tải lại dữ liệu cũ khi người dùng mở lại ứng dụng.

## 🎨 Thông số thiết kế (Theme Colors)
Dự án sử dụng bảng màu Dark Mode hiện đại:

| Thành phần | Mã màu (Hex) |
| :--- | :--- |
| **Background** | `#101114` |
| **Primary (Card)** | `#1C1D20` |
| **Secondary (Muted)** | `#4A4D57` |
| **Accent (Highlight)** | `#00FFC4` |
| **Text** | `#F9F9F9` |

## 💻 Yêu cầu kỹ thuật & Best Practices
- **Component Structure:** Chia nhỏ thành các Component (Input, List, Item).
- **Hooks:** Sử dụng `useState`, `useEffect` và khuyến khích tạo **Custom Hook** (ví dụ: `useTodos`).
- **Responsive:** Tiếp cận theo hướng **Mobile-first**.
- **Code Quality:** Code sạch, xử lý các trường hợp biên (edge cases) và tối ưu render.

---
*Dự án thuộc lộ trình thực hành React.js cơ bản.*
