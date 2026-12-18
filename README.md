# Launching and Governing a Fraud-Safe Affiliate Partner Program (Triển khai và quản trị chương trình đối tác Affiliate chống gian lận)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-affiliate-partner-program-setup` | **License:** MIT

- **EN:** Launches and governs a high-margin affiliate partner program with tiered commissions, brand-bidding bans, and automated attribution fraud controls.
- **VI:** **Triển khai và quản trị chương trình đối tác Affiliate chống gian lận** - Xây dựng và vận hành chương trình tiếp thị liên kết biên lợi nhuận cao với hoa hồng phân tầng, quy định cấm đấu giá từ khóa thương hiệu và kiểm soát gian lận phân bổ tự động.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Launching and Governing a Fraud-Safe Affiliate Partner Program** (**Triển khai và quản trị chương trình đối tác Affiliate chống gian lận**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Launching a new affiliate program for SaaS, ecommerce, or digital products.
- Existing affiliate partners are cannibalizing branded search traffic or leaking margins via coupon-extension hijacking.
- Moving from ad-hoc partner payouts to a structured, scalable partner recruitment and governance model.

**Sample Prompts (EN / VI):**
- *"Use `gro-affiliate-partner-program-setup` to execute Launching and Governing a Fraud-Safe Affiliate Partner Program for my current project."*
- *"Áp dụng skill `gro-affiliate-partner-program-setup` (Triển khai và quản trị chương trình đối tác Affiliate chống gian lận) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Launching and Governing a Fraud-Safe Affiliate Partner Program."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Pay affiliates for incremental new customers, not for intercepting high-intent buyers already at checkout.
- Prohibit brand-keyword bidding and cookie-stuffing browser extensions in writing and enforce via monitoring.
- Tier commissions to reward content/review publishers higher than last-click coupon sites.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Margin & LTV Constraints** | Gross margin %, average refund/chargeback rate, and maximum allowable CPA. |
| **Affiliate Platform** | Tracking software (Impact, PartnerStack, FirstPromoter, Rewardful, CJ) and cookie window. |
| **Target Partner Mix** | Desired ratio of content/SEO bloggers, YouTube reviewers, B2B agencies, and loyalty/coupon partners. |
| **Brand-Bidding & Compliance Rules** | List of protected brand trademarks, prohibited PPC keywords, and coupon-site restrictions. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Margin & LTV Constraints": "<Gross margin %, average refund/chargeback rate, >",
  "Affiliate Platform": "<Tracking software (Impact, PartnerStack, FirstPr>",
  "Target Partner Mix": "<Desired ratio of content/SEO bloggers, YouTube r>",
  "Brand-Bidding & Compliance Rules": "<List of protected brand trademarks, prohibited P>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define Commission Tiers and Cookie Rules
  - Set base commission below paid CAC (e.g., 15-25% recurring for 12 months in SaaS, or 8-15% of net order in ecommerce).
  - Set a 30-day cookie window (or 60-90 days for high-ticket B2B) with a 30-day payout lock to clear refunds/cancellations.

### Step 2: Draft Strict Program Terms & Brand-Bidding Policy
  - Explicitly ban bidding on brand terms, misspellings, and 'brand + coupon' queries in Google/Bing Ads.
  - Ban browser-extension coupon injectors from overwriting attribution cookies at the checkout page.

### Step 3: Configure Fraud & Attribution Safeguards
  - Require manual approval for new affiliates and block self-referrals (matching IP, email domain, or payout account).
  - Set up brand-search monitoring alerts to catch affiliates running unauthorized search ads.

### Step 4: Recruit and Enable High-Intent Partners
  - Build a partner onboarding kit: product comparison sheets, high-converting landing pages, and creative banners.
  - Recruit 20-30 niche content creators, agencies, or comparison sites already ranking for your category keywords.

### Step 5: Audit Incrementality Quarterly
  - Review top 10 affiliates by payout against refund rates, LTV, and checkout-coupon usage.
  - Lower commissions or remove partners whose clicks occur < 2 minutes before checkout with zero prior content engagement.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Net Commission Basis: Always calculate commissions on Net Revenue (after discounts, shipping, taxes, and refunds).
- Payout Hold Period >= Refund/Trial Window + 7 days.
- Zero-Tolerance Brand Bidding Clause: Immediate commission reversal + termination for unauthorized SEM brand bidding.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Auto-approving every affiliate applicant, letting coupon-extension sites claim credit for organic checkout traffic.
- [!] Offering lifetime uncapped recurring commissions without checking long-term gross margin impact.
- [!] Paying commissions on gross order value including tax and shipping.

### Verification Checklist
- [ ] Commission tier table and net-revenue payout rules.
- [ ] Affiliate Terms & Conditions addendum covering brand-bidding and coupon-extension bans.
- [ ] Partner onboarding kit and initial 30-partner outreach list.
- [ ] Quarterly affiliate incrementality and fraud audit checklist.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-affiliate-partner-program-setup.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-affiliate-partner-program-setup` (Windows) or `~/.gemini/config/plugins/gro-affiliate-partner-program-setup` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-affiliate-partner-program-setup/` into `.agents/skills/gro-affiliate-partner-program-setup` or `.claude/skills/gro-affiliate-partner-program-setup`.

### Repository Layout / Cấu trúc tệp
```text
gro-affiliate-partner-program-setup/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-affiliate-partner-program-setup/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
