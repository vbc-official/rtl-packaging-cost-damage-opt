#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="216"
SKILL_SLUG="rtl-packaging-cost-damage-opt"
REPO_URL="https://github.com/vbc-official/rtl-packaging-cost-damage-opt.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Cơ cấu đơn hàng theo kích thước" "Phân bổ % số lượng sản phẩm/đơn hàng theo kích thước nhỏ, vừa, lớn và tính chất (dễ vỡ, chất lỏng, quần áo, đồ điện tử)."
  printf '  - %s: %s\n' "Danh mục & Giá vật tư hiện tại" "Các size hộp carton (3 lớp/5 lớp), túi gói hàng PE, cuộn xốp nổ, mút xốp, băng keo, túi khí và đơn giá nhập."
  printf '  - %s: %s\n' "Dữ liệu đơn hư hỏng & Cước vượt cân" "Danh sách đơn bị hoàn/khiếu nại do vỡ hỏng khi vận chuyển và các đơn bị phạt vượt cân/kích thước quy đổi."
  printf '  - %s: %s\n' "Quy chuẩn ĐVVC" "Hệ số chia DIM Weight của các hãng vận chuyển đang dùng (thường là 5000 hoặc 6000)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Ma trận quy cách đóng gói chuẩn (Packaging Standard Matrix) cho 3 cấp độ hàng hóa kèm hình ảnh minh họa."
  printf '%s\n' "2. [ ] Danh mục bộ 4-6 kích thước hộp/túi chuẩn tối ưu theo cước DIM Weight."
  printf '%s\n' "3. [ ] Bảng định mức tiêu hao vật tư (BOM) và chi phí đóng gói mục tiêu trên mỗi đơn hàng."
  printf '%s\n' "4. [ ] Checklist kiểm tra Drop Test và tiêu chuẩn đóng gói đạt điều kiện bảo hiểm của ĐVVC."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
