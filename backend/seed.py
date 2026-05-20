import datetime
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models.hcp import HCP
from models.interaction import Interaction

# Create tables
Base.metadata.create_all(bind=engine)

def seed_data():
    db = SessionLocal()
    try:
        # 1. Seed HCPs
        hcps = [
            HCP(
                name="Dr. Sarah Smith",
                specialty="Cardiology",
                institution="Mayo Clinic",
                email="sarah.smith@mayo.edu",
                phone="555-0101",
                territory="North East",
                tier="A"
            ),
            HCP(
                name="Dr. Michael Chen",
                specialty="Oncology",
                institution="Memorial Sloan Kettering",
                email="chenm@mskcc.org",
                phone="555-0102",
                territory="North East",
                tier="A"
            ),
            HCP(
                name="Dr. Elena Rodriguez",
                specialty="Endocrinology",
                institution="Johns Hopkins Hospital",
                email="erodrig@jhu.edu",
                phone="555-0103",
                territory="Mid-Atlantic",
                tier="B"
            ),
            HCP(
                name="Dr. James Wilson",
                specialty="Cardiology",
                institution="Cleveland Clinic",
                email="wilsonj@ccf.org",
                phone="555-0104",
                territory="Mid-West",
                tier="A"
            ),
            HCP(
                name="Dr. Linda Thompson",
                specialty="Oncology",
                institution="MD Anderson Cancer Center",
                email="lthompson@mdanderson.org",
                phone="555-0105",
                territory="South",
                tier="C"
            )
        ]
        
        db.add_all(hcps)
        db.commit()
        
        # Refresh to get IDs
        for h in hcps:
            db.refresh(h)
            
        # 2. Seed Interactions
        interactions = [
            Interaction(
                hcp_id=hcps[0].id,
                type="F2F",
                duration_minutes=45,
                products_discussed=["Jardiance", "Entresto"],
                objectives="Discuss new clinical trial data for heart failure.",
                outcomes="Dr. Smith was impressed with the reduction in hospitalization risk.",
                next_steps="Provide co-pay cards for patients.",
                sentiment_score=0.8,
                ai_summary="Productive meeting focused on Jardiance's heart failure outcomes. Dr. Smith plans to increase prescriptions for NYHA Class II patients.",
                raw_notes="Met with Sarah at her office. She reviewed the EMPEROR-Preserved data. Very positive reaction to the primary endpoint results.",
                status="logged"
            ),
            Interaction(
                hcp_id=hcps[1].id,
                type="Virtual",
                duration_minutes=30,
                products_discussed=["Keytruda"],
                objectives="Review dosing schedule for first-line NSCLC.",
                outcomes="Discussed the 6-week dosing option.",
                next_steps="Email the PDF of the updated prescribing info.",
                sentiment_score=0.5,
                ai_summary="Virtual touchpoint regarding Keytruda dosing flexibility. Dr. Chen is considering the 6-week interval for stable patients.",
                raw_notes="Zoom call. Michael had questions about the safety profile of the extended dosing schedule.",
                status="logged"
            ),
            Interaction(
                hcp_id=hcps[2].id,
                type="F2F",
                duration_minutes=60,
                products_discussed=["Ozempic"],
                objectives="Address supply chain concerns.",
                outcomes="Assured her of prioritizing hospital-affiliated pharmacies.",
                next_steps="Follow up in 2 weeks regarding stock levels.",
                sentiment_score=-0.2,
                ai_summary="Challenging meeting due to Ozempic shortages. Dr. Rodriguez is frustrated with patient access issues.",
                raw_notes="Elena was quite upset about the backorders. Had to spend most of the time explaining the manufacturing scaling efforts.",
                status="logged"
            ),
            Interaction(
                hcp_id=hcps[3].id,
                type="Email",
                duration_minutes=10,
                products_discussed=["Repatha"],
                objectives="Send requested journal article.",
                outcomes="Information delivered.",
                next_steps="None.",
                sentiment_score=0.2,
                ai_summary="Routine email correspondence delivering cardiovascular outcomes data. No immediate action required.",
                raw_notes="Sent the NEJM article on PCSK9 inhibitors as promised last week.",
                status="logged"
            ),
            Interaction(
                hcp_id=hcps[4].id,
                type="F2F",
                duration_minutes=40,
                products_discussed=["Opdivo", "Yervoy"],
                objectives="Discuss combination therapy in renal cell carcinoma.",
                outcomes="Review of toxicity management.",
                next_steps="Invite to peer-to-peer dinner program.",
                sentiment_score=0.6,
                ai_summary="In-depth discussion on Opdivo+Yervoy combination. Dr. Thompson is interested in the long-term survival data.",
                raw_notes="Linda is seeing good results in her RCC patients. We spent time on managing immune-related adverse events.",
                status="logged"
            )
        ]
        
        db.add_all(interactions)
        db.commit()
        
        print("Database successfully seeded with 5 HCPs and 5 interactions.")
        
    except Exception as e:
        print(f"Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
