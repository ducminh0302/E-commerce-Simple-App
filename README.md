# Hướng Dẫn Cài Đặt và Chạy Dự Án Website Bán Hàng Đơn Giản

Chào mừng bạn đến với dự án Website Bán Hàng (E-commerce) cơ bản. Đây là dự án mẫu sử dụng **HTML, CSS và JavaScript thuần**, không sử dụng bất kỳ thư viện hay framework phức tạp nào. Dự án này rất phù hợp cho những bạn mới bắt đầu học lập trình web để hiểu về cấu trúc và logic cơ bản.

---

## 🚀 Giới Thiệu
Dự án bao gồm các tính năng cơ bản của một trang web bán hàng:
- **Trang Landing Page**: Giới thiệu thương hiệu.
- **Trang chủ**: Danh sách sản phẩm.
- **Chi tiết sản phẩm**: Xem thông tin, phóng to ảnh, chọn số lượng.
- **Giỏ hàng**: Thêm/sửa/xóa sản phẩm, tự động tính tổng tiền.
- **Thanh toán**: Form nhập thông tin mua hàng.
- **Đăng nhập / Đăng ký**: Giao diện giả lập chức năng tài khoản.
- **Lưu trữ**: Dữ liệu giỏ hàng được lưu trên trình duyệt (LocalStorage), không bị mất khi tải lại trang.

---

## 🛠️ Yêu Cầu
Bạn không cần cài đặt phần mềm máy chủ hay môi trường phức tạp. Chỉ cần:
1.  **Trình duyệt web**: Google Chrome, Cốc Cốc, Firefox, Edge, v.v.
2.  **Git**: Để tải mã nguồn về (nếu chưa có, bạn có thể tải tại [git-scm.com](https://git-scm.com/)).
3.  **Visual Studio Code (VS Code)**: Để xem và sửa code (khuyên dùng).

---

## 📥 Bước 1: Tải Dự Án Về Máy (Clone Repo)

### Cách 1: Dùng dòng lệnh (Git Bash / Terminal)
1.  Mở thư mục bạn muốn chứa dự án trên máy tính.
2.  Chuột phải chọn **Git Bash Here** (hoặc mở Terminal).
3.  Gõ lệnh sau và nhấn Enter:
    ```bash
    git clone https://github.com/ducminh0302/E-commerce-Simple-App.git
    ```
4.  Sau khi tải xong, bạn sẽ thấy thư mục `E-commerce-Simple-App`.

### Cách 2: Tải file ZIP thủ công (nếu không dùng Git)
1.  Truy cập link: [https://github.com/ducminh0302/E-commerce-Simple-App](https://github.com/ducminh0302/E-commerce-Simple-App)
2.  Bấm vào nút màu xanh **<> Code**.
3.  Chọn **Download ZIP**.
4.  Giải nén file tải về ra một thư mục.

---

## ▶️ Bước 2: Chạy Dự Án
Vì đây là web tĩnh, cách chạy cực kỳ đơn giản:

1.  Vào thư mục dự án vừa tải về.
2.  Tìm file có tên **`index.html`** hoặc **`landing.html`**.
3.  **Nháy đúp chuột** vào file đó.
4.  Trình duyệt web của bạn sẽ tự động mở trang web lên.

🎉 **Vậy là xong! Bạn đã chạy thành công website.**

---

## 📂 Cấu Trúc Thư Mục
Để giúp bạn dễ dàng tìm hiểu code, dưới đây là giải thích chức năng của từng file:

- **`index.html`**: Trang chủ, hiển thị danh sách sản phẩm.
- **`landing.html`**: Trang giới thiệu, chào mừng khách hàng.
- **`product.html`**: Trang chi tiết từng sản phẩm.
- **`cart.html`**: Trang giỏ hàng.
- **`script.js`**: Chứa toàn bộ logic (dữ liệu sản phẩm giả, code thêm vào giỏ, tính tiền...).
- **`style.css`**: Chứa toàn bộ mã định dạng giao diện (màu sắc, bố cục) cho web.
- **Các file .html khác**: `login.html`, `register.html`, `checkout.html`, `contact.html`.

---

## 💡 Mẹo Cho Người Mới Học
1.  **Dữ liệu sản phẩm ở đâu?**
    - Mở file `script.js`, bạn sẽ thấy mảng `const products = [...]`. Bạn có thể sửa tên, giá hoặc ảnh sản phẩm trực tiếp tại đây.
2.  **Sửa màu sắc thế nào?**
    - Mở file `style.css`, tìm phần `:root` ở ngay đầu file. Thay đổi mã màu (ví dụ `--primary-color`) để đổi màu chủ đạo của toàn trang web.
3.  **Xóa dữ liệu giỏ hàng?**
    - Vì wed dùng LocalStorage, nếu muốn reset lại từ đầu, bạn có thể xóa cache trình duyệt hoặc mở Console (F12) -> gõ `localStorage.clear()`.

Chúc bạn học tập vui vẻ! Nếu có thắc mắc, hãy tạo câu hỏi (Issue) trên Github nhé.
