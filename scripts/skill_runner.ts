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
