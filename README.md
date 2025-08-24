# React Custom Hook - Blog Posts

โปรเจกต์นี้เป็น Full-stack React application ที่ใช้ Custom Hook เพื่อลดความซ้ำซ้อนของโค้ด

## 🚀 การรันโปรเจกต์

### 1. รัน Backend Server
```bash
cd server
npm install
npm start
```
Server จะทำงานที่ port 4000

### 2. รัน Frontend Client
```bash
cd client
npm install
npm run dev
```
Client จะทำงานที่ port 5173

## 📱 การทดสอบ

### หน้า Home
- URL: `http://localhost:5173/`
- แสดงรายการ posts ทั้งหมด
- มีปุ่ม "Create Post", "View post", "Edit post"

### หน้า View Post
- URL: `http://localhost:5173/post/view/1`
- แสดงรายละเอียดโพสต์ที่เลือก
- แสดงรายการ "All Posts" ด้านล่าง
- มีปุ่ม "View post" และ "Edit post" สำหรับแต่ละโพสต์

### หน้า Create Post
- URL: `http://localhost:5173/post/create`
- ฟอร์มสำหรับสร้างโพสต์ใหม่

### หน้า Edit Post
- URL: `http://localhost:5173/post/edit/1`
- ฟอร์มสำหรับแก้ไขโพสต์

## 🛠️ Custom Hook

### useBlogPosts
- อยู่ใน `client/src/components/BlogPosts.jsx`
- ใช้สำหรับดึงข้อมูล posts จาก server
- ลดความซ้ำซ้อนของโค้ดตามหลัก DRY
- มี state management สำหรับ posts, loading, และ error

## 📁 โครงสร้างไฟล์

```
├── server/                 # Backend Express.js
│   ├── app.js             # Server logic และ API endpoints
│   └── package.json       # Dependencies
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Custom Hook และ Components
│   │   ├── pages/         # หน้าต่างๆ ของแอป
│   │   ├── App.jsx        # Main component และ routing
│   │   └── App.css        # Styles
│   └── package.json       # Dependencies
└── README.md              # ไฟล์นี้
```

## 🔧 API Endpoints

- `GET /posts` - ดึงข้อมูล posts ทั้งหมด
- `GET /posts/:id` - ดึงข้อมูล post ตาม ID
- `POST /posts` - สร้าง post ใหม่
- `PUT /posts/:id` - อัปเดต post
- `DELETE /posts/:id` - ลบ post

## ✨ คุณสมบัติ

- ✅ Custom Hook สำหรับดึงข้อมูล posts
- ✅ ลดความซ้ำซ้อนของโค้ด (DRY)
- ✅ React Router สำหรับ navigation
- ✅ Responsive design
- ✅ Error handling และ loading states
