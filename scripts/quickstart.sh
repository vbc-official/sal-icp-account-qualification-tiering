#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="351"
SKILL_SLUG="sal-icp-account-qualification-tiering"
REPO_URL="https://github.com/vbc-official/sal-icp-account-qualification-tiering.git"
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
  printf '  - %s: %s\n' "Historical CRM & Billing Cohort" "12-24 months of closed-won, closed-lost, NRR, and churn data by segment."
  printf '  - %s: %s\n' "Firmographic Attributes" "Employee headcount, ARR/revenue band, industry verticals, and geographic regions."
  printf '  - %s: %s\n' "Technographic & Trigger Signals" "Required tech stack integrations, compliance mandates, and hiring or funding events."
  printf '  - %s: %s\n' "Unit Economics Targets" "Target ACV, acceptable CAC payback period, and minimum gross margin threshold."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] One-page ICP & Anti-ICP specification sheet signed off by Sales, Marketing, and CS."
  printf '%s\n' "2. [ ] Weighted 100-point account scoring rubric with Tier 1, Tier 2, and Tier 3 thresholds."
  printf '%s\n' "3. [ ] CRM field mapping and automated disqualification/routing rules."
  printf '%s\n' "4. [ ] Quarterly ICP cohort review scorecard tracking win rate and NRR by tier."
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
