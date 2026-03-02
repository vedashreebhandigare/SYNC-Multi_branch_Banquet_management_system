import json
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Lead, CallRecord
import uuid

def gen():
    return str(uuid.uuid4())

def add_demo_call():
    db: Session = SessionLocal()
    
    # Sanjay Kapoor wedding demo
    sanjay = db.query(Lead).filter(Lead.name == "Sanjay Kapoor").first()
    if not sanjay:
        print("Sanjay Kapoor lead not found.")
        db.close()
        return

    # Check if demo call already exists
    existing = db.query(CallRecord).filter(CallRecord.lead_id == sanjay.id).first()
    if existing:
        print("Demo call already exists for Sanjay. Skipping.")
        db.close()
        return

    transcript = [
        {"speaker": "staff", "text": "Hello, this is Rajiv from Aurora Banquets. How can I help you today?"},
        {"speaker": "client", "text": "Hi, I'm calling to inquire about booking a wedding in July. Do you have availability for the 15th?"},
        {"speaker": "staff", "text": "Let me check our calendar for July 15th... Yes, our Grand Ballroom is available that day!"},
        {"speaker": "client", "text": "That's great. What is the capacity for the Grand Ballroom?"},
        {"speaker": "staff", "text": "It can comfortably accommodate up to 500 guests with room for a large stage and dance floor."},
        {"speaker": "client", "text": "Perfect. We are expecting around 350-400 guests. What about the pricing?"},
        {"speaker": "staff", "text": "For weddings, our package starts at ₹1200 per plate, which includes a premium multi-cuisine buffet and basic decor."},
        {"speaker": "client", "text": "Okay, that sounds reasonable. Can we come by this weekend to see the hall?"},
        {"speaker": "staff", "text": "Absolutely! Would Saturday at 11:00 AM work for you?"},
        {"speaker": "client", "text": "Saturday at 11:00 AM works perfectly. See you then!"}
    ]
    analysis = {
        "sentiment": "positive",
        "summary": "Customer inquired about a wedding booking for July 15th. Confirmed availability of Grand Ballroom and scheduled a visit for Saturday at 11 AM.",
        "key_points": ["July 15th availability confirmed", "350-400 guest capacity fits", "Scheduled visit for Saturday 11 AM"],
        "suggested_stage": "visit",
        "action_items": ["Prepare hall for Saturday viewing", "Send menu brochure via email"]
    }
    demo_call = CallRecord(
        id=gen(),
        lead_id=sanjay.id,
        start_time=datetime.utcnow() - timedelta(hours=2),
        end_time=datetime.utcnow() - timedelta(hours=1, minutes=50),
        duration_seconds=600,
        transcript=json.dumps(transcript),
        analysis=json.dumps(analysis),
        status="completed",
        remarks="Highly interested client. Needs premium decor options."
    )
    db.add(demo_call)
    db.commit()
    print(f"Added demo call for {sanjay.name}")
    db.close()

if __name__ == "__main__":
    add_demo_call()
