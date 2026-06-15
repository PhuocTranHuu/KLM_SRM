# SRM System - Vendor Management & Price Scout Integration

Bản kế hoạch này nhằm xây dựng và chuẩn hóa phân hệ SRM (Supplier Relationship Management), tập trung vào luồng nghiệp vụ cốt lõi: Yêu cầu vật tư (PR) ➔ Báo giá ➔ Đơn đặt hàng (PO). Đồng thời, chuyển đổi module cào giá từ Frontend thành một Backend Service đạt chuẩn Enterprise, đảm bảo tính bảo mật, hiệu suất và khả năng mở rộng.

## User Review Required

> [!IMPORTANT]
> **Quyết định về Stack Kỹ thuật (Tech Stack):**
> Hiện tại hệ thống đang ở giai đoạn lập kế hoạch cho SRM Core và Price Scout Backend. Vui lòng xác nhận Stack công nghệ mong muốn:
> - **Backend:** Node.js (NestJS/Express) hay C# (.NET Core) hay Python (FastAPI/Django)? (Với crawler, Node.js + Puppeteer hoặc Python + Playwright là lựa chọn tối ưu nhất).
> - **Frontend:** React (Next.js) hay Vue/Angular?
> - **Database:** PostgreSQL / SQL Server / MongoDB?

> [!WARNING]
> **Tích hợp LLM nội bộ (Local LLM):**
> Tham vấn 2 đề xuất dùng Local LLM (Qwen, Llama local) để chuẩn hóa từ khóa tên vật tư. Việc host Local LLM đòi hỏi hạ tầng GPU (nếu tự host) hoặc chi phí API (nếu dùng API bên ngoài). Xin ý kiến phê duyệt về phương án này.

> [!CAUTION]
> **Cơ chế Cào dữ liệu (Crawling Mechanism):**
> Để thay thế `r.jina.ai`, hệ thống cần một Headless Browser Service. Cần xác nhận sẽ tự host Worker Service này (chi phí server cao hơn đôi chút) hay dùng API thương mại (Crawlbase, BrightData) để tránh bị chặn IP từ Điện Máy Xanh/Tiki?

## Proposed Architecture

Hệ thống sẽ được thiết kế theo kiến trúc **Microservices / Service-Oriented Architecture (SOA)**, với sự tách biệt rõ ràng giữa Core SRM, Crawler và hệ thống Master:

1. **Kiến trúc Công nghệ cốt lõi:**
   - **Frontend (FE):** Xây dựng giao diện tương tác nghiệp vụ.
   - **Backend (BE):** Xử lý business logic, RESTful API.
   - **Database:** Sử dụng **PostgreSQL (PGSQL)** làm cơ sở dữ liệu chính để đảm bảo tính toàn vẹn dữ liệu cho các giao dịch PO, Báo giá.

2. **Kế thừa Master Data (Từ dự án ITSM/Master):**
   - Phân hệ SRM sẽ không quản lý người dùng độc lập. Thay vào đó, hệ thống sẽ **kế thừa toàn bộ Master Data** từ hệ thống ITSM hiện tại.
   - Các dữ liệu được kế thừa & đồng bộ bao gồm: **User setting**, **User login (SSO/Xác thực)**, **Đơn vị**, **Phòng ban**, **Chức danh**, **Chức vụ**.

3. **SRM Core Service:** Xử lý các nghiệp vụ Quản lý Vendor, Yêu cầu vật tư (PR), Báo giá, sinh PO và luồng Phê duyệt (dựa trên cây phòng ban/chức vụ từ Master Data).
4. **Price Scout Service (Worker):** Chuyên trách cào dữ liệu, nhận input là từ khóa/SKU, trả về kết quả giá thị trường theo thời gian thực hoặc đọc từ Cache/PGSQL.

---

## Lộ trình Triển khai (Proposed Changes)

### Phase 1: Core SRM Foundation (Quản lý Nhà cung cấp & Luồng PR/Báo giá/PO)

Xây dựng nền tảng quản lý nghiệp vụ mua hàng tiêu chuẩn.

#### 1. Quản lý Nhà cung cấp (Vendor Management)
- Tạo bảng `Vendors`: Mã NCC, Tên công ty, MST, Người liên hệ, Thông tin Bank.
- Tạo bảng `Vendor_Categories`: Gắn thẻ nhóm hàng (IT, Điện máy, Cơ khí...).
- Phát triển API/UI: CRUD Vendor, Đánh giá/Blacklist, Active/Inactive.

#### 2. Quản lý Yêu cầu Vật tư & Báo giá (PR & Quotation)
- Tạo bảng `Purchase_Requests` (PR) và `PR_Items`.
- Tạo bảng `Quotations` và `Quotation_Items` (Báo giá của NCC).
- Phát triển tính năng: Import PR từ Excel / Nhận API từ ERP.
- Chức năng: Lập yêu cầu báo giá (RFQ) ➔ Nhận bảng giá từ NCC.
- **Workflow Phê duyệt:** Giao diện duyệt giá theo cấp bậc, so sánh giá giữa các NCC.

#### 3. Quản lý Đơn đặt hàng (PO Management)
- Tạo bảng `Purchase_Orders` (PO) và `PO_Items`.
- **Auto-Generate PO:** Logic gom nhóm các Yêu cầu vật tư đã duyệt giá, tách theo từng NCC và sinh PO tự động.
- **Data Integrity:** Kế thừa 100% Đơn giá đã duyệt và Thông tin NCC, khóa chức năng sửa giá tay tại bước sinh PO.
- Xuất bản PO: Template PDF chuẩn (Logo, điều khoản, chữ ký).

#### 4. API Integration (Đồng bộ hệ thống WMS)
Xây dựng các Port API giao tiếp hai chiều giữa SRM và WMS:
- **Tiếp nhận Yêu cầu (Inbound):** Mở API nhận "Yêu cầu Vật tư" từ WMS đổ về SRM (trở thành PR).
- **Cung cấp Dữ liệu (Outbound):** Xây dựng các Endpoint API cung cấp dữ liệu cho WMS (hoặc ERP):
  1. API lấy Danh sách Nhà cung cấp theo Mã Vật tư.
  2. API trích xuất Hồ sơ duyệt giá và Giá áp dụng cho vật tư tại một thời điểm cụ thể (phục vụ đối chiếu chi phí).
  3. API cung cấp Thông tin So sánh giá thị trường (từ Scout Service) để WMS/Kế toán tham khảo.

---

### Phase 2: Price Scout Migration & Integration (Chuyển đổi Kiến trúc Cào giá)

Chuyển đổi Tool Cào giá từ Frontend thành Backend Service và tích hợp sâu vào luồng Duyệt giá.

#### 1. Xây dựng Price Scout Backend Service
- Dựng Worker Service bằng Node.js (với Puppeteer/Cheerio) hoặc Python (Playwright/BeautifulSoup).
- Porting các hàm `fetchWebsosanh`, `fetchDmx` sang Backend. Tích hợp cơ chế Retry, Proxy Rotation hoặc mua API ngoài để chống rate-limit.
- **Quản lý Nguồn (Sources Management):** Tạo bảng `Scout_Sources` để Admin cấu hình URL, CSS Selector, Regex động thay vì fix cứng trong code.

#### 2. Tích hợp UI Duyệt giá & Auto-flag
- Bổ sung nút **[Lấy giá tham khảo]** vào UI chi tiết PR/Báo giá.
- Gọi API sang Price Scout Service ➔ Lấy Giá min/max, Link gốc.
- **Highlight/Auto-flag:** Rule cảnh báo nếu `Giá NCC > Giá thị trường (Lowest) + X%`. Yêu cầu giải trình trên UI phê duyệt.

#### 3. Lưu trữ Lịch sử giá (Price History Tracking)
- Tạo bảng `Price_History` dạng Time-series: Mã vật tư, Giá thị trường rẻ nhất, Ngày cào, Nguồn.
- Vẽ biểu đồ biến động giá trực quan trong phần chi tiết Vật tư để phục vụ đàm phán giá.

---

### Phase 3: Advanced Automation (AI Matching & Supplier Portal)

Tối ưu hóa và nâng cấp theo các tham vấn (Advanced Suggestions).

#### 1. Supplier Portal
- Xây dựng Web Portal hoặc Tokenized Link cho Nhà cung cấp.
- NCC tự đăng nhập ➔ Điền giá vào file Yêu cầu vật tư ➔ Submit hệ thống. Bỏ qua bước nhập liệu thủ công của Chuyên viên Mua hàng.

#### 2. Tích hợp AI / LLM Matching
- Khai báo model LLM nội bộ (hoặc API).
- Khi người dùng bấm tìm giá, API gọi LLM xử lý Tên vật tư nội bộ ➔ Sinh ra 3-5 Keywords thương mại ➔ Đẩy vào Crawler để tăng độ chính xác kết quả tìm kiếm.

---

## Verification Plan

### Automated Tests
- **Unit Tests:** Kiểm tra logic Auto-Generate PO, đảm bảo tính toán tổng tiền và gom nhóm NCC chuẩn xác. Kiểm tra logic Auto-flag cảnh báo giá.
- **Integration Tests:** Test API kết nối giữa SRM Core và Price Scout Service.

### Manual Verification
- Deploy môi trường Staging/Test.
- User (Chuyên viên Mua hàng) thực hiện luồng từ đầu tới cuối: Import PR ➔ Bấm cào giá ➔ Nhập giá NCC giả định ➔ Duyệt giá (Kiểm tra cảnh báo lệch giá) ➔ Sinh PDF PO.
- Kiểm tra tính ổn định của Worker Cào giá khi crawl đồng thời 10-20 mã vật tư.

### Source Code Control (Git)
> [!IMPORTANT]
> **Quy định Commit & Sync:** Bắt buộc phải thực hiện commit và push/sync lên Git repository sau khi hoàn thành mỗi Task lớn (hoặc sau mỗi Phase). Các commit message cần tuân thủ quy chuẩn (ví dụ: `feat: [Mã Task] Mô tả chức năng`) để đảm bảo dễ dàng truy vết và quản lý phiên bản.
