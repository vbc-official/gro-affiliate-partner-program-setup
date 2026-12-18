#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "342",
  "slug": "gro-affiliate-partner-program-setup",
  "title": "Launching and Governing a Fraud-Safe Affiliate Partner Program",
  "description": "Launches and governs a high-margin affiliate partner program with tiered commissions, brand-bidding bans, and automated attribution fraud controls.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Margin & LTV Constraints",
      "detail": "Gross margin %, average refund/chargeback rate, and maximum allowable CPA."
    },
    {
      "field": "Affiliate Platform",
      "detail": "Tracking software (Impact, PartnerStack, FirstPromoter, Rewardful, CJ) and cookie window."
    },
    {
      "field": "Target Partner Mix",
      "detail": "Desired ratio of content/SEO bloggers, YouTube reviewers, B2B agencies, and loyalty/coupon partners."
    },
    {
      "field": "Brand-Bidding & Compliance Rules",
      "detail": "List of protected brand trademarks, prohibited PPC keywords, and coupon-site restrictions."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define Commission Tiers and Cookie Rules",
      "actions": [
        "Set base commission below paid CAC (e.g., 15-25% recurring for 12 months in SaaS, or 8-15% of net order in ecommerce).",
        "Set a 30-day cookie window (or 60-90 days for high-ticket B2B) with a 30-day payout lock to clear refunds/cancellations."
      ]
    },
    {
      "stepTitle": "Draft Strict Program Terms & Brand-Bidding Policy",
      "actions": [
        "Explicitly ban bidding on brand terms, misspellings, and 'brand + coupon' queries in Google/Bing Ads.",
        "Ban browser-extension coupon injectors from overwriting attribution cookies at the checkout page."
      ]
    },
    {
      "stepTitle": "Configure Fraud & Attribution Safeguards",
      "actions": [
        "Require manual approval for new affiliates and block self-referrals (matching IP, email domain, or payout account).",
        "Set up brand-search monitoring alerts to catch affiliates running unauthorized search ads."
      ]
    },
    {
      "stepTitle": "Recruit and Enable High-Intent Partners",
      "actions": [
        "Build a partner onboarding kit: product comparison sheets, high-converting landing pages, and creative banners.",
        "Recruit 20-30 niche content creators, agencies, or comparison sites already ranking for your category keywords."
      ]
    },
    {
      "stepTitle": "Audit Incrementality Quarterly",
      "actions": [
        "Review top 10 affiliates by payout against refund rates, LTV, and checkout-coupon usage.",
        "Lower commissions or remove partners whose clicks occur < 2 minutes before checkout with zero prior content engagement."
      ]
    }
  ],
  "rules": [
    "Net Commission Basis: Always calculate commissions on Net Revenue (after discounts, shipping, taxes, and refunds).",
    "Payout Hold Period >= Refund/Trial Window + 7 days.",
    "Zero-Tolerance Brand Bidding Clause: Immediate commission reversal + termination for unauthorized SEM brand bidding."
  ],
  "pitfalls": [
    "Auto-approving every affiliate applicant, letting coupon-extension sites claim credit for organic checkout traffic.",
    "Offering lifetime uncapped recurring commissions without checking long-term gross margin impact.",
    "Paying commissions on gross order value including tax and shipping."
  ],
  "checklist": [
    "Commission tier table and net-revenue payout rules.",
    "Affiliate Terms & Conditions addendum covering brand-bidding and coupon-extension bans.",
    "Partner onboarding kit and initial 30-partner outreach list.",
    "Quarterly affiliate incrementality and fraud audit checklist."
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
