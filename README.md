# Node.js MVC CRUD – Product & Supplier Management  

## 📌 Giới thiệu  
Dự án này xây dựng một website quản lý **nhà cung cấp (suppliers)** và **sản phẩm (products)** theo mô hình MVC.  
Ứng dụng được phát triển bằng **Node.js**, **Express.js**, **MongoDB (Mongoose)** và sử dụng **EJS** cho phần view.  

Người dùng có thể thực hiện các thao tác CRUD (Create, Read, Update, Delete) cho cả hai đối tượng:  
- **Suppliers**: name, address, phone  
- **Products**: name, price, quantity, supplierId  

## 📌 Yêu cầu chung  
1. Sử dụng **Bootstrap** cho phần view.  
2. Thông tin cấu hình đặt trong file `.env` (ví dụ: `MONGO_URI`).  
3. Sử dụng `.gitignore` để bỏ qua `node_modules/` và `.env`.  
4. Tạo file `README.md` mô tả dự án.  
5. Cấu hình **Swagger** để mô tả các RESTful API.  

## 📌 Mô hình quan hệ  
- **Suppliers** (1) --- (n) **Products**  
Mỗi sản phẩm sẽ tham chiếu đến một nhà cung cấp thông qua `supplierId`.  

## 📌 Kiến trúc thư mục  
