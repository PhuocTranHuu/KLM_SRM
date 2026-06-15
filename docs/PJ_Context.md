# PROJECT CONTEXT (PJ_Context)
**Project Name:** SRM System - Vendor Management & Price Scout Integration
**Objective:** Xây dựng hệ thống quản lý nhà cung cấp, luồng báo giá, sinh PO tự động và tích hợp module cào giá tham chiếu từ TMĐT.
**Status:** Planning / Requirement Analysis

---

## 📖 REQUIRED READING FLOW (Quy trình đọc tài liệu)
> [!IMPORTANT]
> Khi Agent bắt đầu làm việc hoặc khởi tạo context, **BẮT BUỘC** phải tuân thủ nghiêm ngặt luồng đọc sau. 
> **CẢNH BÁO: Sau khi được điều hướng đi đọc một file bất kỳ (plan, task, skill), Agent PHẢI quay lại đọc tiếp file `PJ_Context.md` này để không bị đứt đoạn ngữ cảnh.**
> 
> 1. Đọc từ đầu file `PJ_Context.md` này.
> 2. Dừng lại, dùng tool để mở và đọc bản kế hoạch `docs/implementation_plan.md` (nếu có) và file tiến độ `docs/task.md` hiện tại. Sau đó **quay lại đọc tiếp bước 3**.
> 3. Dừng lại, dùng tool liệt kê và đọc ĐẦY ĐỦ các file hướng dẫn (Skills) trong thư mục `docs/skills/` và các quy trình dự án. Các chỉ dẫn trong Skill phải được ghi nhớ và tái sử dụng triệt để trong suốt quá trình code. Sau đó **quay lại đọc tiếp bước 4**.
> 4. Đọc lịch sử công việc trong `docs/10_task_history.md` (nếu có).
> 5. Tiếp tục đọc các phần `IMPORTANT NOTICES` và `MASTER PLAN` ngay bên dưới để nắm các quy định cứng.

---

## ⚠️ IMPORTANT NOTICES (Quy tắc & Cảnh báo)
1. **Bảo mật & CORS:** Hệ thống cào giá cần chuyển từ Frontend (hiện dùng `r.jina.ai`) xuống Backend Service độc lập để tránh lộ IP, bảo mật dữ liệu và bypass rate-limit.
2. **Kiến trúc:** Tuân thủ thiết kế Microservices hoặc Service-Oriented (Tách biệt SRM Core và Price Scout Crawler).
3. **Tính toàn vẹn PO:** Đơn giá trên PO bắt buộc kế thừa 100% từ Đơn giá đã duyệt, không cho phép sửa thủ công tại bước sinh PO để đảm bảo tính minh bạch.
4. **Cập nhật Tiến độ BẮT BUỘC:** Mỗi khi hoàn thành xong một task hoặc một công đoạn lớn, AI/Lập trình viên **BẮT BUỘC** phải:
   - Cập nhật trạng thái vào file `task.md`.
   - Cập nhật vào lịch sử công việc (`10_task_history.md` / `history`).
   - Thực hiện `git commit` và `git push/sync` đồng bộ code lên repository.

---

## 📅 MASTER PLAN (Lộ trình phát triển)

### Phase 1: Core SRM (Quản lý NCC & Luồng Báo giá)
- [ ] Xây dựng Phân hệ Quản lý Nhà cung cấp (Hồ sơ, Phân loại nhóm hàng).
- [ ] Phát triển luồng tiếp nhận Yêu cầu vật tư (PR).
- [ ] Xây dựng tính năng Lập/Duyệt bảng giá nội bộ.
- [ ] Phát triển Module Sinh PO tự động từ Yêu cầu đã duyệt giá.

### Phase 2: Price Scout Integration (Tích hợp Cào giá)
- [ ] Xây dựng Crawler Backend (Chuyển đổi logic từ `app.js` sang Node.js/Python).
- [ ] Tích hợp API Crawler vào UI Duyệt giá.
- [ ] Thiết lập cơ chế cảnh báo giá (Auto-flag) khi Giá NCC > Giá Thị trường + Biên độ.

### Phase 3: Automation & AI (Advanced)
- [ ] Tích hợp Local LLM xử lý chuẩn hóa và mapping từ khóa tên vật tư.
- [ ] Xây dựng Supplier Portal cho NCC tự báo giá trực tiếp.

---

## 📋 TASK TRACKING (Quản lý công việc)

| Task ID | Component | Phụ trách | Trạng thái | Deadline | Ghi chú |
|---|---|---|---|---|---|
| TSK-001 | Database Design | BE Team | To Do | | Thiết kế bảng `Price_History` |
| TSK-002 | Chuyển đổi Crawler | BE Team | To Do | | Xem xét Puppeteer/Cheerio |
| TSK-003 | Luồng PR & PO | BE Team | To Do | | Đảm bảo kế thừa dữ liệu giá |
| TSK-004 | UI/UX Duyệt giá | FE Team | To Do | | Bổ sung cột Giá Tham Chiếu |

---

## 🔄 RECAP HISTORY (Lịch sử cập nhật & Quyết định)

* **[2026-06-15] Khởi tạo PJ_Context:**
  - Chốt BRD phác thảo cho phân hệ SRM.
  - Quyết định kiến trúc: Chuyển module cào giá (Websosanh, DMX) thành Backend service.
  - *Next action:* Lập sơ đồ Database và API Contract cho Core SRM.
