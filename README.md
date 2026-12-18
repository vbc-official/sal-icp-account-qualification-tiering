# Defining Ideal Customer Profiles (ICP) and Account Tiering Rules (Xác định chân dung khách hàng lý tưởng (ICP) và phân hạng tài khoản B2B)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-icp-account-qualification-tiering` | **License:** MIT

- **EN:** Defines data-backed Ideal Customer Profiles (ICP), anti-ICP disqualifiers, and weighted account tiering rules so outbound and inbound teams focus effort on high-LTV, fast-closing B2B accounts.
- **VI:** **Xác định chân dung khách hàng lý tưởng (ICP) và phân hạng tài khoản B2B** - Xây dựng chân dung ICP dựa trên dữ liệu, tiêu chí loại trừ anti-ICP và quy tắc chấm điểm phân hạng tài khoản để đội ngũ bán hàng tập trung vào khách có LTV cao và chốt nhanh.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Defining Ideal Customer Profiles (ICP) and Account Tiering Rules** (**Xác định chân dung khách hàng lý tưởng (ICP) và phân hạng tài khoản B2B**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Establishing or refreshing target market segmentation before launching outbound campaigns or territory planning.
- Diagnosing high churn, long sales cycles, or low win rates caused by unqualified pipeline entry.
- Aligning marketing, SDR, AE, and Customer Success teams on shared Tier 1, Tier 2, and Tier 3 account definitions.

**Sample Prompts (EN / VI):**
- *"Use `sal-icp-account-qualification-tiering` to execute Defining Ideal Customer Profiles (ICP) and Account Tiering Rules for my current project."*
- *"Áp dụng skill `sal-icp-account-qualification-tiering` (Xác định chân dung khách hàng lý tưởng (ICP) và phân hạng tài khoản B2B) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Defining Ideal Customer Profiles (ICP) and Account Tiering Rules."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Base ICP attributes on closed-won retention, expansion, and gross margin data rather than intuition or highest logo prestige.
- Separate firmographic fit, technographic readiness, and behavioral intent signals into distinct scoring dimensions.
- Define explicit anti-ICP disqualifiers to prevent reps from spending cycles on structurally unprofitable segments.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Historical CRM & Billing Cohort** | 12-24 months of closed-won, closed-lost, NRR, and churn data by segment. |
| **Firmographic Attributes** | Employee headcount, ARR/revenue band, industry verticals, and geographic regions. |
| **Technographic & Trigger Signals** | Required tech stack integrations, compliance mandates, and hiring or funding events. |
| **Unit Economics Targets** | Target ACV, acceptable CAC payback period, and minimum gross margin threshold. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Historical CRM & Billing Cohort": "<12-24 months of closed-won, closed-lost, NRR, an>",
  "Firmographic Attributes": "<Employee headcount, ARR/revenue band, industry v>",
  "Technographic & Trigger Signals": "<Required tech stack integrations, compliance man>",
  "Unit Economics Targets": "<Target ACV, acceptable CAC payback period, and m>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Analyze Top-Performing Customer Cohorts
  - Export closed-won accounts from the past 12-24 months and segment by Net Revenue Retention (NRR), time-to-value, and sales cycle length.
  - Identify the top quartile of accounts with fastest payback, lowest support burden, and highest expansion velocity.

### Step 2: Codify Firmographic and Technographic Criteria
  - Extract recurring attributes across the top quartile including employee count, industry sub-verticals, and core tech stack.
  - Document mandatory prerequisites such as required API integrations, data volume minimums, or security certifications.

### Step 3: Define Explicit Anti-ICP Disqualifiers
  - Analyze churned and stalled deals to isolate negative patterns such as unsupported legacy environments or sub-threshold ACV.
  - Publish hard disqualification rules in the CRM so reps cannot advance structurally bad-fit accounts.

### Step 4: Build Weighted Account Tiering Matrix
  - Assign point weights across Fit (50%), Tech Readiness (25%), and Buying Intent (25%) on a 100-point scale.
  - Set cutoffs for Tier 1 (80-100: bespoke 1:1 outbound), Tier 2 (60-79: semi-personalized sequences), and Tier 3 (<60: automated nurture).

### Step 5: Operationalize Scoring in CRM and Review Quarterly
  - Map tier fields and enrichment data sources directly into CRM account layouts and territory routing rules.
  - Audit win rate, ACV, and 90-day retention by tier every quarter to recalibrate weights.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Account Score = (0.50 * Firmographic Fit) + (0.25 * Technographic Fit) + (0.25 * Intent Signal Score).
- Tier 1 accounts must achieve >= 80 points and pass zero hard disqualifiers before receiving AE/SDR bespoke research.
- Minimum Target ACV >= (Estimated Sales + Onboarding Cost) / Target 12-Month Payback Ratio.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Defining ICP solely by top-line revenue without checking churn or support cost, leading to unprofitable logos.
- [!] Creating overly broad ICP ranges (e.g., 10 to 10,000 employees) that fail to guide messaging or rep prioritization.
- [!] Failing to update CRM routing rules after changing tier definitions, leaving reps working outdated lists.

### Verification Checklist
- [ ] One-page ICP & Anti-ICP specification sheet signed off by Sales, Marketing, and CS.
- [ ] Weighted 100-point account scoring rubric with Tier 1, Tier 2, and Tier 3 thresholds.
- [ ] CRM field mapping and automated disqualification/routing rules.
- [ ] Quarterly ICP cohort review scorecard tracking win rate and NRR by tier.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-icp-account-qualification-tiering.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-icp-account-qualification-tiering` (Windows) or `~/.gemini/config/plugins/sal-icp-account-qualification-tiering` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-icp-account-qualification-tiering/` into `.agents/skills/sal-icp-account-qualification-tiering` or `.claude/skills/sal-icp-account-qualification-tiering`.

### Repository Layout / Cấu trúc tệp
```text
sal-icp-account-qualification-tiering/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-icp-account-qualification-tiering/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
