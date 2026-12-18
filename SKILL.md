---
name: sal-icp-account-qualification-tiering
description: >-
  Use when: Establishing or refreshing target market segmentation before launching outbound campaigns or territory planning. Defines data-backed Ideal Customer Profiles (ICP), anti-ICP disqualifiers, and weighted account tiering rules so outbound and inbound teams focus effort on high-LTV, fast-closing B2B accounts. Produces: One-page ICP & Anti-ICP specification sheet signed off by Sales, Marketing, and CS. | Kích hoạt khi cần: Xác định chân dung khách hàng lý tưởng (ICP) và phân hạng tài khoản B2B - Xây dựng chân dung ICP dựa trên dữ liệu, tiêu chí loại trừ anti-ICP và quy tắc chấm điểm phân hạng tài khoản để đội ngũ bán hàng tập trung vào khách có LTV cao và chốt nhanh..
---

# Defining Ideal Customer Profiles (ICP) and Account Tiering Rules (Xác định chân dung khách hàng lý tưởng (ICP) và phân hạng tài khoản B2B)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-icp-account-qualification-tiering`
> **VI Summary:** Xây dựng chân dung ICP dựa trên dữ liệu, tiêu chí loại trừ anti-ICP và quy tắc chấm điểm phân hạng tài khoản để đội ngũ bán hàng tập trung vào khách có LTV cao và chốt nhanh.

## 1. When to Use / Khi nào kích hoạt
- Establishing or refreshing target market segmentation before launching outbound campaigns or territory planning.
- Diagnosing high churn, long sales cycles, or low win rates caused by unqualified pipeline entry.
- Aligning marketing, SDR, AE, and Customer Success teams on shared Tier 1, Tier 2, and Tier 3 account definitions.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Base ICP attributes on closed-won retention, expansion, and gross margin data rather than intuition or highest logo prestige.
- Separate firmographic fit, technographic readiness, and behavioral intent signals into distinct scoring dimensions.
- Define explicit anti-ICP disqualifiers to prevent reps from spending cycles on structurally unprofitable segments.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Historical CRM & Billing Cohort** | 12-24 months of closed-won, closed-lost, NRR, and churn data by segment. |
| **Firmographic Attributes** | Employee headcount, ARR/revenue band, industry verticals, and geographic regions. |
| **Technographic & Trigger Signals** | Required tech stack integrations, compliance mandates, and hiring or funding events. |
| **Unit Economics Targets** | Target ACV, acceptable CAC payback period, and minimum gross margin threshold. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Account Score = (0.50 * Firmographic Fit) + (0.25 * Technographic Fit) + (0.25 * Intent Signal Score).
- Tier 1 accounts must achieve >= 80 points and pass zero hard disqualifiers before receiving AE/SDR bespoke research.
- Minimum Target ACV >= (Estimated Sales + Onboarding Cost) / Target 12-Month Payback Ratio.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Defining ICP solely by top-line revenue without checking churn or support cost, leading to unprofitable logos.
- [!] Creating overly broad ICP ranges (e.g., 10 to 10,000 employees) that fail to guide messaging or rep prioritization.
- [!] Failing to update CRM routing rules after changing tier definitions, leaving reps working outdated lists.

### Verification Checklist
- [ ] One-page ICP & Anti-ICP specification sheet signed off by Sales, Marketing, and CS.
- [ ] Weighted 100-point account scoring rubric with Tier 1, Tier 2, and Tier 3 thresholds.
- [ ] CRM field mapping and automated disqualification/routing rules.
- [ ] Quarterly ICP cohort review scorecard tracking win rate and NRR by tier.
