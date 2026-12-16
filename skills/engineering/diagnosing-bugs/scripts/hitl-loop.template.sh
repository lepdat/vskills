#!/usr/bin/env bash
# Vòng tái hiện có người trong vòng lặp (human-in-the-loop).
# Copy file này, sửa các bước bên dưới, rồi chạy.
# Agent chạy script; người dùng làm theo lời nhắc trong terminal của họ.
#
# Cách dùng:
#   bash hitl-loop.template.sh
#
# Hai helper:
#   step "<instruction>"          → hiện hướng dẫn, chờ Enter
#   capture VAR "<question>"      → hiện câu hỏi, đọc câu trả lời vào VAR
#
# Cuối cùng, các giá trị thu được được in ra dạng KEY=VALUE để agent parse.
#
# `capture` in giá trị của nó ngược ra terminal, nơi agent đọc nó,
# nên dùng capture cho các quan sát, còn việc đăng nhập để người dùng làm qua một `step`.

set -euo pipefail

step() {
  printf '\n>>> %s\n' "$1"
  read -r -p "    [Enter khi xong] " _
}

capture() {
  local var="$1" question="$2" answer
  printf '\n>>> %s\n' "$question"
  read -r -p "    > " answer
  printf -v "$var" '%s' "$answer"
}

# --- sửa bên dưới -------------------------------------------------------

step "Mở app tại http://localhost:3000 và đăng nhập."

capture ERRORED "Bấm nút 'Export'. Nó có văng lỗi không? (y/n)"

capture ERROR_MSG "Dán thông báo lỗi (hoặc 'none'):"

# --- sửa bên trên -------------------------------------------------------

printf '\n--- Captured ---\n'
printf 'ERRORED=%s\n' "$ERRORED"
printf 'ERROR_MSG=%s\n' "$ERROR_MSG"
