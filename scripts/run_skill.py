#!/usr/bin/env python3
"""Python runner and input validator for sal-icp-account-qualification-tiering."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "351",
  "slug": "sal-icp-account-qualification-tiering",
  "title": "Defining Ideal Customer Profiles (ICP) and Account Tiering Rules",
  "description": "Defines data-backed Ideal Customer Profiles (ICP), anti-ICP disqualifiers, and weighted account tiering rules so outbound and inbound teams focus effort on high-LTV, fast-closing B2B accounts.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Historical CRM & Billing Cohort",
      "detail": "12-24 months of closed-won, closed-lost, NRR, and churn data by segment."
    },
    {
      "field": "Firmographic Attributes",
      "detail": "Employee headcount, ARR/revenue band, industry verticals, and geographic regions."
    },
    {
      "field": "Technographic & Trigger Signals",
      "detail": "Required tech stack integrations, compliance mandates, and hiring or funding events."
    },
    {
      "field": "Unit Economics Targets",
      "detail": "Target ACV, acceptable CAC payback period, and minimum gross margin threshold."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Analyze Top-Performing Customer Cohorts",
      "actions": [
        "Export closed-won accounts from the past 12-24 months and segment by Net Revenue Retention (NRR), time-to-value, and sales cycle length.",
        "Identify the top quartile of accounts with fastest payback, lowest support burden, and highest expansion velocity."
      ]
    },
    {
      "stepTitle": "Codify Firmographic and Technographic Criteria",
      "actions": [
        "Extract recurring attributes across the top quartile including employee count, industry sub-verticals, and core tech stack.",
        "Document mandatory prerequisites such as required API integrations, data volume minimums, or security certifications."
      ]
    },
    {
      "stepTitle": "Define Explicit Anti-ICP Disqualifiers",
      "actions": [
        "Analyze churned and stalled deals to isolate negative patterns such as unsupported legacy environments or sub-threshold ACV.",
        "Publish hard disqualification rules in the CRM so reps cannot advance structurally bad-fit accounts."
      ]
    },
    {
      "stepTitle": "Build Weighted Account Tiering Matrix",
      "actions": [
        "Assign point weights across Fit (50%), Tech Readiness (25%), and Buying Intent (25%) on a 100-point scale.",
        "Set cutoffs for Tier 1 (80-100: bespoke 1:1 outbound), Tier 2 (60-79: semi-personalized sequences), and Tier 3 (<60: automated nurture)."
      ]
    },
    {
      "stepTitle": "Operationalize Scoring in CRM and Review Quarterly",
      "actions": [
        "Map tier fields and enrichment data sources directly into CRM account layouts and territory routing rules.",
        "Audit win rate, ACV, and 90-day retention by tier every quarter to recalibrate weights."
      ]
    }
  ],
  "rules": [
    "Account Score = (0.50 * Firmographic Fit) + (0.25 * Technographic Fit) + (0.25 * Intent Signal Score).",
    "Tier 1 accounts must achieve >= 80 points and pass zero hard disqualifiers before receiving AE/SDR bespoke research.",
    "Minimum Target ACV >= (Estimated Sales + Onboarding Cost) / Target 12-Month Payback Ratio."
  ],
  "pitfalls": [
    "Defining ICP solely by top-line revenue without checking churn or support cost, leading to unprofitable logos.",
    "Creating overly broad ICP ranges (e.g., 10 to 10,000 employees) that fail to guide messaging or rep prioritization.",
    "Failing to update CRM routing rules after changing tier definitions, leaving reps working outdated lists."
  ],
  "checklist": [
    "One-page ICP & Anti-ICP specification sheet signed off by Sales, Marketing, and CS.",
    "Weighted 100-point account scoring rubric with Tier 1, Tier 2, and Tier 3 thresholds.",
    "CRM field mapping and automated disqualification/routing rules.",
    "Quarterly ICP cohort review scorecard tracking win rate and NRR by tier."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
