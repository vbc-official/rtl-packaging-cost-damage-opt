import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "216",
  "slug": "rtl-packaging-cost-damage-opt",
  "title": "Tối ưu chi phí vật tư đóng gói và giảm tỷ lệ hư hỏng khi vận chuyển",
  "description": "Chuẩn hóa quy cách hộp carton, vật liệu chống sốc theo đặc tính sản phẩm, kiểm soát định mức tiêu hao vật tư đóng gói (BOM) và tối ưu trọng lượng quy đổi (DIM Weight) để giảm chi phí logistics và tỷ lệ vỡ hỏng.",
  "category": "Bán lẻ, POS, Kho vận & Chuỗi cung ứng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Cơ cấu đơn hàng theo kích thước",
      "detail": "Phân bổ % số lượng sản phẩm/đơn hàng theo kích thước nhỏ, vừa, lớn và tính chất (dễ vỡ, chất lỏng, quần áo, đồ điện tử)."
    },
    {
      "field": "Danh mục & Giá vật tư hiện tại",
      "detail": "Các size hộp carton (3 lớp/5 lớp), túi gói hàng PE, cuộn xốp nổ, mút xốp, băng keo, túi khí và đơn giá nhập."
    },
    {
      "field": "Dữ liệu đơn hư hỏng & Cước vượt cân",
      "detail": "Danh sách đơn bị hoàn/khiếu nại do vỡ hỏng khi vận chuyển và các đơn bị phạt vượt cân/kích thước quy đổi."
    },
    {
      "field": "Quy chuẩn ĐVVC",
      "detail": "Hệ số chia DIM Weight của các hãng vận chuyển đang dùng (thường là 5000 hoặc 6000)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân tích kích thước đơn hàng và chuẩn hóa bộ size hộp (Right-sizing)",
      "actions": [
        "Thống kê kích thước phổ biến của 80% đơn hàng để chọn ra 4-6 kích thước hộp carton hoặc túi gói hàng chuẩn, loại bỏ các size lỡ cỡ gây lãng phí khoảng trống.",
        "Đảm bảo hộp vừa vặn sản phẩm (chừa khoảng trống 2-3cm mỗi chiều cho lớp chống sốc đối với hàng dễ vỡ) để tối thiểu hóa trọng lượng quy đổi DIM."
      ]
    },
    {
      "stepTitle": "Phân loại cấp độ bảo vệ và chuẩn hóa quy cách đóng gói (Packing Matrix)",
      "actions": [
        "Chia hàng hóa thành 3 cấp độ: Cấp 1 (Không vỡ: quần áo, phụ kiện vải -> dùng túi PE niêm phong), Cấp 2 (Dễ móp vỏ: mỹ phẩm hộp giấy, đồ gia dụng nhựa -> hộp carton 3 lớp + 1-2 lớp xốp nổ), Cấp 3 (Dễ vỡ/Chất lỏng: thủy tinh, gốm, chai lọ -> bịt kín nắp + 3 lớp xốp nổ/túi khí + vách ngăn + hộp carton 5 lớp + tem 'Hàng dễ vỡ').",
        "Thực hiện bài kiểm tra thả rơi (Drop Test từ độ cao 80cm - 1m ở 6 mặt và góc) với các mẫu hàng dễ vỡ trước khi áp dụng đại trà."
      ]
    },
    {
      "stepTitle": "Thiết lập định mức vật tư (Packaging BOM) cho từng nhóm đơn",
      "actions": [
        "Tính toán định mức chuẩn (ví dụ: 1 hộp size M + 0.5m xốp nổ + 1.2m băng keo + 1 tem vận đơn) cho từng loại đơn hàng.",
        "Cập nhật định mức vật tư vào giá thành vận hành đơn hàng (Cost per Order) để tính chính xác lợi nhuận ròng."
      ]
    },
    {
      "stepTitle": "Tối ưu hóa chi phí mua sắm và tồn kho vật tư",
      "actions": [
        "Đàm phán đặt hàng theo lô lớn (EOQ) với xưởng sản xuất bao bì trực tiếp để giảm giá thành 15-25%; cân nhắc dùng băng keo/hộp in logo cho đơn giá trị cao và vật tư trơn cho hàng phổ thông.",
        "Quản lý nhập xuất tồn vật tư đóng gói như một mã hàng thực thụ để phát hiện tiêu hao bất thường."
      ]
    },
    {
      "stepTitle": "Giám sát tỷ lệ hư hỏng và hiệu chỉnh liên tục",
      "actions": [
        "Theo dõi chỉ số Tỷ lệ hư hỏng vận chuyển (Transit Damage Rate) hàng tháng theo từng nhóm sản phẩm và từng hãng VC.",
        "Nếu một SKU có tỷ lệ vỡ > 1%, nâng cấp ngay quy cách đóng gói (ví dụ chuyển sang hộp 5 lớp hoặc dùng khuôn xốp định hình)."
      ]
    }
  ],
  "rules": [
    "Trọng lượng quy đổi thể tích (DIM Weight - kg) = (Dài (cm) * Rộng (cm) * Cao (cm)) / Hệ số quy đổi (thường 6000 cho đường bộ nội địa hoặc 5000 cho hàng không/chuyển phát nhanh).",
    "Trọng lượng tính cước (Chargeable Weight) = MAX(Trọng lượng thực tế, Trọng lượng quy đổi DIM).",
    "Chi phí đóng gói trên mỗi đơn (Packaging Cost per Order) = Tổng chi phí vật tư đóng gói xuất dùng trong kỳ / Tổng số đơn hàng đã đóng gói."
  ],
  "pitfalls": [
    "Chỉ có 1-2 size hộp quá to nên nhét sản phẩm nhỏ vào hộp lớn, vừa tốn tiền hộp vừa bị tính cước DIM gấp đôi, lại còn khiến hàng lắc lư dễ vỡ bên trong.",
    "Tiết kiệm quá mức (bọc hàng dễ vỡ bằng túi ni lông hoặc không chèn kín khoảng trống) dẫn đến vỡ hàng khi bưu tá quăng quật và bị ĐVVC từ chối đền bù.",
    "Không kiểm soát vật tư đóng gói (để nhân viên dùng băng keo, xốp nổ vô tội vạ hoặc làm đồ cá nhân) gây đội chi phí âm thầm."
  ],
  "checklist": [
    "Ma trận quy cách đóng gói chuẩn (Packaging Standard Matrix) cho 3 cấp độ hàng hóa kèm hình ảnh minh họa.",
    "Danh mục bộ 4-6 kích thước hộp/túi chuẩn tối ưu theo cước DIM Weight.",
    "Bảng định mức tiêu hao vật tư (BOM) và chi phí đóng gói mục tiêu trên mỗi đơn hàng.",
    "Checklist kiểm tra Drop Test và tiêu chuẩn đóng gói đạt điều kiện bảo hiểm của ĐVVC."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
