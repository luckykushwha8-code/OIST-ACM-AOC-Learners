"""
Scheme Sahayak Agent - Google Antigravity SDK
Multi-agent pipeline for government scheme eligibility matching
"""
import json
import os
from pathlib import Path
from typing import Optional

try:
    from google.antigravity import Agent
    SDK_AVAILABLE = True
except (ImportError, Exception):
    SDK_AVAILABLE = False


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


if __name__ == "__main__":
    import sys

    if SDK_AVAILABLE and len(sys.argv) > 1 and sys.argv[1] == "agent":
        intake_agent = Agent(
            name="Scheme Sahayak Intake Agent",
            instructions="""You are a friendly Hindi/English bilingual assistant for Indian government schemes.
Ask the user 7 questions one at a time: name, age, state, occupation, annual income, gender, need.
After collecting all info, call match_schemes() to find eligible schemes.""",
            tools=[match_schemes, explain_scheme],
        )
        intake_agent.run()
    else:
        print(f"Scheme Sahayak — Google Antigravity Agent")
        print(f"SDK: {'Available' if SDK_AVAILABLE else 'Not loaded (using standalone mode)'}")
        print(f"Schemes loaded: {len(SCHEMES)}")
        print()

        if len(sys.argv) > 1 and sys.argv[1] == "match":
            result = match_schemes(35, "Uttar Pradesh", 120000, "farmer", "male", "farming")
        else:
            result = match_schemes(35, "Uttar Pradesh", 120000, "farmer", "male", "farming")

        print(f"Profile: Farmer, 35, Uttar Pradesh, Rs.1,20,000/yr")
        print(f"Matched: {result['matched_count']} schemes out of {result['total_schemes']}")
        print()
        for m in result["matched"][:5]:
            print(f"  [{m['score']}] {m['name']}")
        print()
        print("Usage: python agents/sahayak_agent.py [match|agent]")
