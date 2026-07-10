"""
Scheme Sahayak Agent - Google Antigravity SDK
Multi-agent pipeline for government scheme eligibility matching
"""
import json
import os
from pathlib import Path
from typing import Optional

from antigravity import Agent
from antigravity.tools import ToolContext


# Load schemes data
DATA_DIR = Path(__file__).resolve().parent.parent / "data"
SCHEMES_PATH = DATA_DIR / "schemes.json"

with open(SCHEMES_PATH) as f:
    SCHEMES = json.load(f)


def match_schemes(age: int, state: str, income: int, occupation: str, gender: str, need: str) -> dict:
    """Match user profile against all schemes and return scored results."""
    need_map = {
        "education": ["Education"],
        "health": ["Health", "Insurance"],
        "business": ["Business"],
        "farming": ["Agriculture"],
        "housing": ["Housing"],
        "pension": ["Pension", "Social Welfare"],
        "employment": ["Employment"],
    }

    scored = []
    for scheme in SCHEMES:
        el = scheme["eligibility"]
        score = 0
        reasons = []
        mismatches = []

        # Age
        if el["minAge"] is not None:
            if age >= el["minAge"]:
                score += 10; reasons.append("meets minimum age")
            else:
                mismatches.append(f"age {age} < min {el['minAge']}")
        if el["maxAge"] is not None:
            if age <= el["maxAge"]:
                score += 10; reasons.append("under maximum age")
            else:
                mismatches.append(f"age {age} > max {el['maxAge']}")

        # State
        is_all_india = "All" in el["states"]
        state_match = is_all_india or any(
            state.lower() in s.lower() or s.lower() in state.lower()
            for s in el["states"]
        )
        if state_match:
            score += 15; reasons.append("state matches")
        else:
            mismatches.append(f"state {state} not covered")

        # Income
        if el["maxAnnualIncome"] is not None:
            if income <= el["maxAnnualIncome"]:
                score += 15; reasons.append("within income limit")
            else:
                mismatches.append(f"income {income} > limit {el['maxAnnualIncome']}")
        else:
            score += 5

        # Occupation
        if el["occupations"]:
            occ_match = any(
                occupation.lower() in o.lower() or o.lower() in occupation.lower()
                for o in el["occupations"]
            )
            if occ_match:
                score += 20; reasons.append("occupation matches")
            else:
                mismatches.append(f"occupation {occupation} not eligible")
        else:
            score += 10

        # Gender
        if gender in el["genders"]:
            score += 5; reasons.append("gender matches")
        else:
            mismatches.append(f"gender {gender} not eligible")

        # Special categories
        if el.get("isWomen") and gender == "female":
            score += 10; reasons.append("women-specific")
        if el.get("isBPL") and income < 60000:
            score += 10; reasons.append("BPL category")
        if el.get("isSenior") and age >= 60:
            score += 10; reasons.append("senior citizen")
        if el.get("isStudent") and occupation == "student":
            score += 15; reasons.append("student scheme")
        if el.get("isFarmer") and occupation == "farmer":
            score += 15; reasons.append("farmer scheme")

        # Need-based boost
        relevant_cats = need_map.get(need, [])
        if any(cat in scheme["category"] for cat in relevant_cats):
            score += 10; reasons.append("matches your need")

        scored.append({
            "id": scheme["id"],
            "name": scheme["name"],
            "description": scheme["description"],
            "benefit": scheme["benefit"],
            "category": scheme["category"],
            "score": score,
            "eligible": len(mismatches) == 0,
            "reasons": reasons,
            "mismatches": mismatches,
        })

    scored.sort(key=lambda x: (not x["eligible"], -x["score"]))
    matched = [s for s in scored if s["eligible"]]
    maybe = [s for s in scored if not s["eligible"]][:5]

    return {
        "matched": matched[:10],
        "maybe": maybe,
        "total_schemes": len(SCHEMES),
        "matched_count": len(matched),
    }


def explain_scheme(scheme_id: str) -> Optional[dict]:
    """Get plain-language explanation for a scheme by ID."""
    for s in SCHEMES:
        if s["id"] == scheme_id:
            el = s["eligibility"]
            eligibility_parts = []
            if el["minAge"] is not None:
                eligibility_parts.append(f"Minimum age: {el['minAge']}")
            if el["maxAge"] is not None:
                eligibility_parts.append(f"Maximum age: {el['maxAge']}")
            if el["maxAnnualIncome"] is not None:
                eligibility_parts.append(f"Income limit: ₹{el['maxAnnualIncome']:,}")
            if el["occupations"]:
                eligibility_parts.append(f"Target: {', '.join(el['occupations'])}")

            return {
                "id": s["id"],
                "name": s["name"],
                "description": s["description"],
                "benefit": s["benefit"],
                "documents": s.get("documents", []),
                "application_process": s.get("applicationProcess", ""),
                "official_link": s.get("officialLink", ""),
                "eligibility_summary": " | ".join(eligibility_parts),
            }
    return None


# === Agent: Intake Specialist ===
intake_agent = Agent(
    name="Intake Specialist",
    instructions="""You are a friendly Hindi/English bilingual assistant for Indian government schemes.
Your job is to ask the user 7 questions one at a time to build their profile:
1. Name
2. Age
3. State
4. Occupation
5. Annual income
6. Gender (male/female/other)
7. What they need help with (education/health/farming/housing/business/pension/employment)

Ask one question at a time. Be conversational. After collecting all info, call match_schemes().""",
    tools=[match_schemes, explain_scheme],
)


# === Agent: Explainer ===
explainer_agent = Agent(
    name="Scheme Explainer",
    instructions="""You explain government schemes in simple Hindi/English.
Take a scheme's details and present them in an easy-to-understand format:
- What the scheme is
- Who it's for
- Benefits
- Documents needed
- How to apply
Call explain_scheme() to get details, then present them clearly.""",
    tools=[explain_scheme],
)


if __name__ == "__main__":
    import sys

    if len(sys.argv) > 1 and sys.argv[1] == "intake":
        intake_agent.run()
    elif len(sys.argv) > 1 and sys.argv[1] == "explain":
        explainer_agent.run()
    else:
        print("Scheme Sahayak Antigravity Agents")
        print("Usage: python agents/sahayak_agent.py [intake|explain]")
        print("\nExample - quick match:")
        result = match_schemes(35, "Uttar Pradesh", 120000, "farmer", "male", "farming")
        print(f"Found {result['matched_count']} matching schemes out of {result['total_schemes']}")
        for m in result["matched"][:3]:
            print(f"  - {m['name']} (score: {m['score']})")
