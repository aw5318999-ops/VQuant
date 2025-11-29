# 🚀 Quick Start Guide - VQuant Registration API

## Bước 1: Cấu hình Environment

1. Tạo file `.env` từ template:
   ```bash
   cp .env.example .env
   ```

2. Chỉnh sửa file `.env` với thông tin thực tế:
   ```env
   DATABASE_URL=postgresql://your-user:your-password@localhost:5432/vquant_db
   
   MAIL_HOST=smtp.pavietnam.vn
   MAIL_PORT=587
   MAIL_SECURE=false
   MAIL_USER=your-email@pavietnam.vn
   MAIL_PASSWORD=your-smtp-password
   MAIL_FROM="VQuant Support <noreply@vquant.vn>"
   ```

## Bước 2: Khởi động Server

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

Server sẽ chạy tại: **http://localhost:3001**

## Bước 3: Test API

### Sử dụng cURL

```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "SecurePass123",
    "name": "Nguyễn Văn A"
  }'
```

### Sử dụng Postman/Thunder Client

**Endpoint:** `POST http://localhost:3001/auth/register`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "test@example.com",
  "password": "SecurePass123",
  "name": "Nguyễn Văn A"
}
```

### Response mẫu

**Success (201):**
```json
{
  "success": true,
  "message": "Đăng ký thành công. Vui lòng kiểm tra email."
}
```

**Error - Email đã tồn tại (400):**
```json
{
  "statusCode": 400,
  "message": "Email này đã được sử dụng",
  "error": "Bad Request"
}
```

## Kiểm tra Email

Sau khi đăng ký thành công:
1. Kiểm tra inbox của email đã đăng ký
2. Tìm email từ "VQuant Support"
3. Click vào nút "Xác thực Email"

## Troubleshooting

### Lỗi kết nối Database
```
Error: connect ECONNREFUSED
```
**Giải pháp:** Kiểm tra `DATABASE_URL` trong file `.env`

### Lỗi gửi email
```
Error: Invalid login
```
**Giải pháp:** 
- Kiểm tra `MAIL_USER` và `MAIL_PASSWORD`
- Đảm bảo tài khoản P.A Vietnam đã được kích hoạt SMTP

### Port đã được sử dụng
```
Error: listen EADDRINUSE: address already in use :::3001
```
**Giải pháp:** 
- Tắt process đang chạy ở port 3001
- Hoặc đổi port trong `main.ts`

## Cấu trúc Project

```
apps/api/
├── src/
│   ├── auth/
│   │   ├── dto/
│   │   │   └── register.dto.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── mail/
│   │   ├── templates/
│   │   │   └── confirmation.hbs
│   │   ├── mail.module.ts
│   │   └── mail.service.ts
│   ├── db/
│   │   ├── schema.ts
│   │   └── index.ts
│   ├── app.module.ts
│   └── main.ts
├── .env
├── .env.example
└── nest-cli.json
```

## Các lệnh hữu ích

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run start:dev

# Build production
npm run build

# Chạy production
npm run start:prod

# Run database migrations (nếu có)
npm run db:migrate

# Format code
npm run format

# Lint code
npm run lint
```

## Tính năng đã implement

✅ Đăng ký tài khoản  
✅ Kiểm tra email trùng lặp  
✅ Mã hóa password (bcrypt)  
✅ Lưu user vào PostgreSQL  
✅ Gửi email xác thực (P.A Vietnam SMTP)  
✅ CORS cho localhost:3000  
✅ DTO validation structure  

## Tính năng cần phát triển thêm

- [ ] Email verification endpoint (`/auth/confirm?token=xxx`)
- [ ] Login endpoint
- [ ] Password reset
- [ ] JWT authentication
- [ ] Rate limiting
- [ ] Input validation (class-validator)
- [ ] Unit tests
- [ ] E2E tests

---

**Chúc bạn code vui vẻ! 🎉**
