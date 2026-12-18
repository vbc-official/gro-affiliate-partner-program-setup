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

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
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
