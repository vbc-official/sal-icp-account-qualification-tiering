#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
