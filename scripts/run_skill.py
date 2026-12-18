#!/usr/bin/env python3
"""Python runner and input validator for gro-affiliate-partner-program-setup."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
