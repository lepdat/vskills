#!/usr/bin/env bash
#
# Một wizard dẫn con người đi qua một quy trình thủ công, từng bước một.
# Được tạo bởi skill /wizard.
#
# Mọi thứ phía trên mốc "STAGES" là thư viện wizard: không sửa tay.
# Viết các stage cho từng bước ở phía dưới mốc.

set -euo pipefail

# ──────────────────────────────────────────────────────────────────────────
# Thư viện wizard: UX dễ chịu, nhất quán, giống hệt nhau ở mọi wizard.
# ──────────────────────────────────────────────────────────────────────────

if [[ -t 1 ]] && command -v tput >/dev/null 2>&1 && [[ "$(tput colors 2>/dev/null || echo 0)" -ge 8 ]]; then
  BOLD=$(tput bold || true); DIM=$(tput dim || printf '\033[2m'); RESET=$(tput sgr0 || true)
  BLUE=$(tput setaf 4 || true); GREEN=$(tput setaf 2 || true); YELLOW=$(tput setaf 3 || true)
else
  BOLD=""; DIM=""; RESET=""; BLUE=""; GREEN=""; YELLOW=""
fi

# Người viết đặt giá trị này ở đầu phần stages.
TOTAL_STAGES=0

_STAGE_INDEX=0
ENV_FILE="${ENV_FILE:-.env}"
WRITTEN_ENV=()    # các KEY đã ghi vào ENV_FILE trong lần chạy này
WRITTEN_SECRET=() # các NAME secret đã đặt trong lần chạy này
SKIPPED=()        # những việc không làm được (vd. thiếu gh)

# _clear xoá terminal để chỉ bước hiện tại hiện trên màn hình. Không làm gì khi
# đầu ra không phải terminal, để log được pipe vẫn đọc được.
_clear() {
  [[ -t 1 ]] || return 0
  if command -v tput >/dev/null 2>&1 && tput clear 2>/dev/null; then return 0; fi
  printf '\033[2J\033[3J\033[H'
}

# banner "Title" hiện khung mở đầu: wizard này làm gì.
banner() {
  _clear
  printf '\n%s%s  %s%s\n' "$BOLD" "$BLUE" "$1" "$RESET"
  printf '%s  %s giai đoạn%s\n\n' "$DIM" "$TOTAL_STAGES" "$RESET"
  printf '%s  Bạn điều khiển trình duyệt; wizard này nói chính xác bạn cần làm gì và\n' "$DIM"
  printf '  nhận lại các giá trị bạn copy về. Dừng lúc nào cũng được bằng Ctrl-C và chạy\n'
  printf '  lại sau, vì nó nhớ các giá trị đã lưu.%s\n' "$RESET"
  pause "Sẵn sàng bắt đầu?"
}

# stage "Name" xoá màn hình, rồi thông báo một stage và hiện tiến độ.
# Xoá màn hình giúp chỉ bước hiện tại nằm trên màn hình.
stage() {
  _clear
  _STAGE_INDEX=$((_STAGE_INDEX + 1))
  printf '\n%s%s▸ Giai đoạn %s/%s · %s%s\n' \
    "$BOLD" "$BLUE" "$_STAGE_INDEX" "$TOTAL_STAGES" "$1" "$RESET"
}

# say "..." in một dòng hướng dẫn thường.
say()  { printf '  %s\n' "$1"; }
# step "..." là một thao tác (kiểu có đánh số) mà con người làm trong trình duyệt.
step() { printf '  %s•%s %s\n' "$BLUE" "$RESET" "$1"; }
note() { printf '  %s%s%s\n' "$DIM" "$1" "$RESET"; }
warn() { printf '  %s⚠ %s%s\n' "$YELLOW" "$1" "$RESET"; }

# open_url URL mở nó trong trình duyệt của người dùng, đa nền tảng kể cả WSL.
open_url() {
  local url="$1"
  printf '  %s↗ đang mở%s %s\n' "$GREEN" "$RESET" "$url"
  { if   command -v wslview     >/dev/null 2>&1; then wslview "$url"
    elif command -v explorer.exe >/dev/null 2>&1; then explorer.exe "$url"
    elif command -v xdg-open    >/dev/null 2>&1; then xdg-open "$url"
    elif command -v open        >/dev/null 2>&1; then open "$url"
    else false; fi
  } >/dev/null 2>&1 || warn "không mở được trình duyệt, hãy tự truy cập: $url"
}

# pause "msg" chờ con người xác nhận đã làm xong phần thủ công.
pause() {
  printf '  %s%s%s ' "$DIM" "${1:-Nhấn Enter để tiếp tục}" "$RESET"
  read -r _ || true
}

# confirm "question" là cổng y/N; trả về thành công nếu trả lời yes.
confirm() {
  local reply=""
  printf '  %s? %s [y/N] ' "$YELLOW" "$1"
  read -r reply || true
  [[ "$reply" =~ ^[Yy] ]]
}

# _existing KEY: giá trị hiện tại của KEY trong ENV_FILE, nếu có, đã gỡ dấu nháy
# đơn của write_env hoặc dấu nháy kép của giá trị dotenv thông thường. Trả về 1
# khi KEY chưa được lưu, và 2 khi đã lưu nhưng không giải mã được, để nơi gọi hỏi lại.
# Hiểu cả dòng viết tay có tiền tố `export` hoặc ghi chú sau dấu nháy đóng.
_existing() {
  [[ -f "$ENV_FILE" ]] || return 1
  local line value sq="'\\''"; line=$(grep -E "^(export[[:space:]]+)?${1}=" "$ENV_FILE" | tail -n1) || return 1
  local single="^'([^']*)'[[:space:]]+#" double='^"([^"]*)"[[:space:]]*([[:space:]]#.*)?$'
  value="${line#*=}"
  if [[ "$value" =~ $single ]]; then value="${BASH_REMATCH[1]}"
  elif [[ "$value" == \'*\' ]]; then value="${value:1:${#value}-2}"; value="${value//"$sq"/\'}"
  elif [[ "$value" == \"* ]]; then
    [[ "$value" =~ $double ]] || return 2        # có " bên trong hoặc nháy không đóng: hỏi lại
    value="${BASH_REMATCH[1]}"
    [[ "$value" == *[\\\$]* ]] && return 2   # có escape hoặc $: không giải mã an toàn được; hỏi lại
  fi
  printf '%s' "$value"
}

# ask KEY "Prompt" đọc một giá trị vào $KEY. Khi chạy lại, đưa giá trị .env hiện có
# làm mặc định (Enter để giữ). Nhập hiển thị (không bí mật), chỉnh sửa
# bằng Readline. Thất bại khi gặp EOF mà không có gì được nhập. Giá trị đã lưu mà
# không giải mã được thì phải gõ lại: chỉ nhấn Enter sẽ bị hỏi lại.
ask() {
  local key="$1" prompt="$2" current input s=$'\001' e=$'\002' p rc=0 existing_rc=0
  current=$(_existing "$key") || existing_rc=$?
  # Readline cần mã màu được bọc trong \001..\002 để đặt đúng con trỏ.
  p="  $s$BOLD$e$prompt$s$RESET$e "
  [[ -n "$current" ]] && p+="$s$DIM$e[Enter để giữ giá trị hiện tại]$s$RESET$e "
  while :; do
    input=""
    read -e -r -p "$p" input || rc=1
    (( existing_rc == 2 && !rc )) && [[ -z "$input" ]] || break
    warn "không đọc được giá trị $key đã lưu trong $ENV_FILE, hãy nhập lại"
  done
  if (( rc )) && [[ -z "$input" ]]; then return 1; fi
  [[ -z "$input" && -n "$current" ]] && input="$current"
  printf -v "$key" '%s' "$input"
}

# ask_secret KEY "Prompt" giống ask, nhưng phần nhập bị ẩn.
ask_secret() {
  local key="$1" prompt="$2" current input rc=0 existing_rc=0
  current=$(_existing "$key") || existing_rc=$?
  while :; do
    if [[ -n "$current" ]]; then
      printf '  %s%s%s %s[Enter để giữ giá trị hiện tại]%s ' "$BOLD" "$prompt" "$RESET" "$DIM" "$RESET"
    else
      printf '  %s%s%s ' "$BOLD" "$prompt" "$RESET"
    fi
    input=""
    read -rs input || rc=1
    printf '\n'
    (( existing_rc == 2 && !rc )) && [[ -z "$input" ]] || break
    warn "không đọc được giá trị $key đã lưu trong $ENV_FILE, hãy nhập lại"
  done
  if (( rc )) && [[ -z "$input" ]]; then return 1; fi
  [[ -z "$input" && -n "$current" ]] && input="$current"
  printf -v "$key" '%s' "$input"
}

# write_env KEY VALUE upsert KEY='VALUE' vào ENV_FILE (thay mọi dòng đã có,
# giữ tiền tố `export` nếu dòng cũ có)
# và đặt $KEY. Idempotent. Tạo ENV_FILE với mode 0600; ghi xuyên qua
# symlink và giữ nguyên mode của file đã có.
write_env() {
  local key="$1" value="$2" tmp prefix="" sq="'\\''"
  [[ -e "$ENV_FILE" ]] || (umask 077 && : > "$ENV_FILE")
  grep -qE "^export[[:space:]]+${key}=" "$ENV_FILE" && prefix="export "
  tmp=$(mktemp)
  grep -vE "^(export[[:space:]]+)?${key}=" "$ENV_FILE" > "$tmp" || true
  printf "%s%s='%s'\n" "$prefix" "$key" "${value//\'/$sq}" >> "$tmp"
  cat "$tmp" > "$ENV_FILE"
  rm -f "$tmp"
  printf -v "$key" '%s' "$value"
  WRITTEN_ENV+=("$key")
  printf '  %s✓ đã ghi%s %s → %s\n' "$GREEN" "$RESET" "$key" "$ENV_FILE"
}

# set_secret NAME VALUE đặt một repo secret cho GitHub Actions qua gh. Lùi về
# cảnh báo (và ghi nhận lại) nếu gh không có hoặc chưa xác thực.
set_secret() {
  local name="$1" value="$2"
  if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    if printf '%s' "$value" | gh secret set "$name" >/dev/null 2>&1; then
      WRITTEN_SECRET+=("$name")
      printf '  %s✓ đã đặt%s GitHub secret %s\n' "$GREEN" "$RESET" "$name"
      return
    fi
  fi
  SKIPPED+=("GitHub secret $name (tự đặt bằng tay: gh secret set $name)")
  warn "đã bỏ qua GitHub secret $name: gh chưa sẵn sàng; đặt sau"
}

# set_var NAME VALUE đặt một repo variable cho GitHub Actions (không bí mật).
set_var() {
  local name="$1" value="$2"
  if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    if gh variable set "$name" --body "$value" >/dev/null 2>&1; then
      printf '  %s✓ đã đặt%s GitHub variable %s\n' "$GREEN" "$RESET" "$name"
      return
    fi
  fi
  SKIPPED+=("GitHub variable $name")
  warn "đã bỏ qua GitHub variable $name, gh chưa sẵn sàng; đặt sau"
}

# finish xoá màn hình, rồi hiện bản tóm tắt cuối mọi thứ đã cấu hình.
finish() {
  _clear
  printf '\n%s%s  ✓ Thiết lập hoàn tất%s\n' "$BOLD" "$GREEN" "$RESET"
  (( ${#WRITTEN_ENV[@]} ))    && note "đã ghi ${#WRITTEN_ENV[@]} giá trị vào $ENV_FILE: ${WRITTEN_ENV[*]}"
  (( ${#WRITTEN_SECRET[@]} )) && note "đã đặt ${#WRITTEN_SECRET[@]} GitHub secret: ${WRITTEN_SECRET[*]}"
  if (( ${#SKIPPED[@]} )); then
    printf '\n'; warn "còn phải làm bằng tay:"
    for s in "${SKIPPED[@]}"; do note "  - $s"; done
  fi
  printf '\n'
}

# ──────────────────────────────────────────────────────────────────────────
# STAGES: viết phần này. Mỗi bước con người làm là một stage().
# Thay ví dụ bên dưới. Đặt TOTAL_STAGES khớp với số stage bạn viết.
# Giữ mọi stage bên trong run_wizard và giữ nguyên dòng cuối: bash khi đó parse
# toàn bộ file trước prompt đầu tiên, nên sửa file giữa lúc chạy không làm hỏng nó.
# ──────────────────────────────────────────────────────────────────────────

run_wizard() {

TOTAL_STAGES=2

banner "Thiết lập VNPAY sandbox"

# ── Các stage ví dụ: thay bằng các bước thật của bạn ─────────────────────
stage "VNPAY: chuẩn bị URL"
say "Form đăng ký VNPAY hỏi IPN URL ngay từ đầu, nên chuẩn bị URL trước."
say "IPN là VNPAY gọi thẳng server của bạn để báo kết quả giao dịch. URL phải là HTTPS công khai."
note "Chạy local thì mở tunnel trước (vd cloudflared hoặc ngrok) để có một URL HTTPS."
ask VNP_IPN_URL "IPN URL công khai (vd https://abc.trycloudflare.com/payment/vnpay-ipn):"
write_env VNP_IPN_URL "$VNP_IPN_URL"
say "Return URL là trang VNPAY chuyển trình duyệt của khách về sau khi thanh toán."
note "Trang này chỉ kiểm checksum và hiện kết quả; cập nhật đơn hàng là việc của IPN."
ask VNP_RETURN_URL "Return URL của app (vd http://localhost:3000/payment/vnpay-return):"
write_env VNP_RETURN_URL "$VNP_RETURN_URL"
write_env VNP_URL "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html"

stage "VNPAY: đăng ký merchant test"
open_url "https://pay.vnpaytest.vn/dev-registration"
step "Tên Website / Thương hiệu: tên app của bạn."
step "Địa chỉ Website: domain của app (chưa có thì dùng domain của tunnel)."
step "Email đăng ký: email bạn đọc được ngay."
step "IPN URL: dán $VNP_IPN_URL"
step "Tick 'Tôi không phải là người máy', bấm Đăng ký."
step "Mở email VNPAY gửi về: trong đó có vnp_TmnCode và vnp_HashSecret."
ask VNP_TMN_CODE "Dán vnp_TmnCode (mã website):"
ask_secret VNP_HASH_SECRET "Dán vnp_HashSecret (chuỗi bí mật):"
write_env VNP_TMN_CODE "$VNP_TMN_CODE"
write_env VNP_HASH_SECRET "$VNP_HASH_SECRET"
set_var VNP_TMN_CODE "$VNP_TMN_CODE"
set_secret VNP_HASH_SECRET "$VNP_HASH_SECRET"   # CI cần cái này
note "Đổi IPN URL sau này: đăng nhập https://sandbox.vnpayment.vn/merchantv2/Users/Login.htm → Thông tin tài khoản → bấm sửa ở website."
note "Thẻ test: NCB 9704198526191432198, NGUYEN VAN A, phát hành 07/15, OTP 123456."
pause "Nhấn Enter để xem tóm tắt"
# ──────────────────────────────────────────────────────────────────────────

finish
}

run_wizard "$@"; exit
