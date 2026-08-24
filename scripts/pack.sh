#!/usr/bin/env bash
# Rebuild skills/mobile-screen-eval.skill from skills/mobile-screen-eval/.
# The folder is the source of truth. The .skill zip is the artifact npx installs.
# Run this after editing anything under skills/mobile-screen-eval/.
set -euo pipefail

cd "$(dirname "$0")/.."

rm -f skills/mobile-screen-eval.skill
cd skills
zip -qrD mobile-screen-eval.skill mobile-screen-eval -x '.*' -x '*/.*'

echo "packed skills/mobile-screen-eval.skill"
unzip -Z1 mobile-screen-eval.skill | sed 's/^/  /'
