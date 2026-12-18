#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="342"
SKILL_SLUG="gro-affiliate-partner-program-setup"
REPO_URL="https://github.com/vbc-official/gro-affiliate-partner-program-setup.git"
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
  printf '  - %s: %s\n' "Margin & LTV Constraints" "Gross margin %, average refund/chargeback rate, and maximum allowable CPA."
  printf '  - %s: %s\n' "Affiliate Platform" "Tracking software (Impact, PartnerStack, FirstPromoter, Rewardful, CJ) and cookie window."
  printf '  - %s: %s\n' "Target Partner Mix" "Desired ratio of content/SEO bloggers, YouTube reviewers, B2B agencies, and loyalty/coupon partners."
  printf '  - %s: %s\n' "Brand-Bidding & Compliance Rules" "List of protected brand trademarks, prohibited PPC keywords, and coupon-site restrictions."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Commission tier table and net-revenue payout rules."
  printf '%s\n' "2. [ ] Affiliate Terms & Conditions addendum covering brand-bidding and coupon-extension bans."
  printf '%s\n' "3. [ ] Partner onboarding kit and initial 30-partner outreach list."
  printf '%s\n' "4. [ ] Quarterly affiliate incrementality and fraud audit checklist."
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
