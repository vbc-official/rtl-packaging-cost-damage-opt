# Tối ưu chi phí vật tư đóng gói và giảm tỷ lệ hư hỏng khi vận chuyển

> **Nhóm chuyên môn:** Bán lẻ, POS, Kho vận & Chuỗi cung ứng | **Kho độc lập:** `vbc-official/rtl-packaging-cost-damage-opt` | **Giấy phép:** MIT

Chuẩn hóa quy cách hộp carton, vật liệu chống sốc theo đặc tính sản phẩm, kiểm soát định mức tiêu hao vật tư đóng gói (BOM) và tối ưu trọng lượng quy đổi (DIM Weight) để giảm chi phí logistics và tỷ lệ vỡ hỏng.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Tối ưu chi phí vật tư đóng gói và giảm tỷ lệ hư hỏng khi vận chuyển** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Chi phí thùng carton, băng keo, xốp nổ, túi niêm phong chiếm tỷ trọng quá cao trên mỗi đơn hàng nhưng hàng vẫn bị móp méo, vỡ hỏng khi giao đến khách.
- Thường xuyên bị các hãng vận chuyển tính cước theo trọng lượng quy đổi thể tích (DIM Weight) cao hơn nhiều so với cân nặng thực tế do dùng hộp quá khổ.
- Không kiểm soát được lượng vật tư đóng gói tiêu hao thực tế tại kho dẫn đến thất thoát hoặc hết đột ngột.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `rtl-packaging-cost-damage-opt` để thực hiện: Tối ưu chi phí vật tư đóng gói và giảm tỷ lệ hư hỏng khi vận chuyển."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Tối ưu chi phí vật tư đóng gói và giảm tỷ lệ hư hỏng khi vận chuyển."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Tối ưu chi phí vật tư đóng gói và giảm tỷ lệ hư hỏng khi vận chuyển."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Quy chuẩn đóng gói hàng hóa vận chuyển của các hãng chuyển phát nhanh (GHN, GHTK, VTP, SPX) và quy định miễn trừ trách nhiệm bồi thường nếu đóng gói không đạt chuẩn.
- Công thức tính trọng lượng quy đổi thể tích (Dimensional Weight - DIM) trong ngành Logistics và Hàng không.
- Nguyên tắc Thiết kế bao bì tối ưu (Right-sizing Packaging) và Định mức nguyên vật liệu (BOM - Bill of Materials).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Cơ cấu đơn hàng theo kích thước** | Phân bổ % số lượng sản phẩm/đơn hàng theo kích thước nhỏ, vừa, lớn và tính chất (dễ vỡ, chất lỏng, quần áo, đồ điện tử). |
| **Danh mục & Giá vật tư hiện tại** | Các size hộp carton (3 lớp/5 lớp), túi gói hàng PE, cuộn xốp nổ, mút xốp, băng keo, túi khí và đơn giá nhập. |
| **Dữ liệu đơn hư hỏng & Cước vượt cân** | Danh sách đơn bị hoàn/khiếu nại do vỡ hỏng khi vận chuyển và các đơn bị phạt vượt cân/kích thước quy đổi. |
| **Quy chuẩn ĐVVC** | Hệ số chia DIM Weight của các hãng vận chuyển đang dùng (thường là 5000 hoặc 6000). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Cơ cấu đơn hàng theo kích thước": "<Phân bổ % số lượng sản phẩm/đơn hàng theo kích t>",
  "Danh mục & Giá vật tư hiện tại": "<Các size hộp carton (3 lớp/5 lớp), túi gói hàng >",
  "Dữ liệu đơn hư hỏng & Cước vượt cân": "<Danh sách đơn bị hoàn/khiếu nại do vỡ hỏng khi v>",
  "Quy chuẩn ĐVVC": "<Hệ số chia DIM Weight của các hãng vận chuyển đa>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân tích kích thước đơn hàng và chuẩn hóa bộ size hộp (Right-sizing)
  - Thống kê kích thước phổ biến của 80% đơn hàng để chọn ra 4-6 kích thước hộp carton hoặc túi gói hàng chuẩn, loại bỏ các size lỡ cỡ gây lãng phí khoảng trống.
  - Đảm bảo hộp vừa vặn sản phẩm (chừa khoảng trống 2-3cm mỗi chiều cho lớp chống sốc đối với hàng dễ vỡ) để tối thiểu hóa trọng lượng quy đổi DIM.

### Bước 2: Phân loại cấp độ bảo vệ và chuẩn hóa quy cách đóng gói (Packing Matrix)
  - Chia hàng hóa thành 3 cấp độ: Cấp 1 (Không vỡ: quần áo, phụ kiện vải -> dùng túi PE niêm phong), Cấp 2 (Dễ móp vỏ: mỹ phẩm hộp giấy, đồ gia dụng nhựa -> hộp carton 3 lớp + 1-2 lớp xốp nổ), Cấp 3 (Dễ vỡ/Chất lỏng: thủy tinh, gốm, chai lọ -> bịt kín nắp + 3 lớp xốp nổ/túi khí + vách ngăn + hộp carton 5 lớp + tem 'Hàng dễ vỡ').
  - Thực hiện bài kiểm tra thả rơi (Drop Test từ độ cao 80cm - 1m ở 6 mặt và góc) với các mẫu hàng dễ vỡ trước khi áp dụng đại trà.

### Bước 3: Thiết lập định mức vật tư (Packaging BOM) cho từng nhóm đơn
  - Tính toán định mức chuẩn (ví dụ: 1 hộp size M + 0.5m xốp nổ + 1.2m băng keo + 1 tem vận đơn) cho từng loại đơn hàng.
  - Cập nhật định mức vật tư vào giá thành vận hành đơn hàng (Cost per Order) để tính chính xác lợi nhuận ròng.

### Bước 4: Tối ưu hóa chi phí mua sắm và tồn kho vật tư
  - Đàm phán đặt hàng theo lô lớn (EOQ) với xưởng sản xuất bao bì trực tiếp để giảm giá thành 15-25%; cân nhắc dùng băng keo/hộp in logo cho đơn giá trị cao và vật tư trơn cho hàng phổ thông.
  - Quản lý nhập xuất tồn vật tư đóng gói như một mã hàng thực thụ để phát hiện tiêu hao bất thường.

### Bước 5: Giám sát tỷ lệ hư hỏng và hiệu chỉnh liên tục
  - Theo dõi chỉ số Tỷ lệ hư hỏng vận chuyển (Transit Damage Rate) hàng tháng theo từng nhóm sản phẩm và từng hãng VC.
  - Nếu một SKU có tỷ lệ vỡ > 1%, nâng cấp ngay quy cách đóng gói (ví dụ chuyển sang hộp 5 lớp hoặc dùng khuôn xốp định hình).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Trọng lượng quy đổi thể tích (DIM Weight - kg) = (Dài (cm) * Rộng (cm) * Cao (cm)) / Hệ số quy đổi (thường 6000 cho đường bộ nội địa hoặc 5000 cho hàng không/chuyển phát nhanh).
- Trọng lượng tính cước (Chargeable Weight) = MAX(Trọng lượng thực tế, Trọng lượng quy đổi DIM).
- Chi phí đóng gói trên mỗi đơn (Packaging Cost per Order) = Tổng chi phí vật tư đóng gói xuất dùng trong kỳ / Tổng số đơn hàng đã đóng gói.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chỉ có 1-2 size hộp quá to nên nhét sản phẩm nhỏ vào hộp lớn, vừa tốn tiền hộp vừa bị tính cước DIM gấp đôi, lại còn khiến hàng lắc lư dễ vỡ bên trong.
- [!] Tiết kiệm quá mức (bọc hàng dễ vỡ bằng túi ni lông hoặc không chèn kín khoảng trống) dẫn đến vỡ hàng khi bưu tá quăng quật và bị ĐVVC từ chối đền bù.
- [!] Không kiểm soát vật tư đóng gói (để nhân viên dùng băng keo, xốp nổ vô tội vạ hoặc làm đồ cá nhân) gây đội chi phí âm thầm.

### Checklist đầu ra bắt buộc
- [ ] Ma trận quy cách đóng gói chuẩn (Packaging Standard Matrix) cho 3 cấp độ hàng hóa kèm hình ảnh minh họa.
- [ ] Danh mục bộ 4-6 kích thước hộp/túi chuẩn tối ưu theo cước DIM Weight.
- [ ] Bảng định mức tiêu hao vật tư (BOM) và chi phí đóng gói mục tiêu trên mỗi đơn hàng.
- [ ] Checklist kiểm tra Drop Test và tiêu chuẩn đóng gói đạt điều kiện bảo hiểm của ĐVVC.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/rtl-packaging-cost-damage-opt.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\rtl-packaging-cost-damage-opt` (Windows) hoặc `~/.gemini/config/plugins/rtl-packaging-cost-damage-opt` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/rtl-packaging-cost-damage-opt/` vào `.agents/skills/rtl-packaging-cost-damage-opt` hoặc `.claude/skills/rtl-packaging-cost-damage-opt`.

### Cấu trúc tệp trong Repository
```text
rtl-packaging-cost-damage-opt/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/rtl-packaging-cost-damage-opt/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
