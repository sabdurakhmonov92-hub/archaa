#!/usr/bin/env bash
set -euo pipefail

SCENARIO="${1:-daily}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "Running k6 scenario: ${SCENARIO}"
k6 run "${SCRIPT_DIR}/scenarios/${SCENARIO}.js"
