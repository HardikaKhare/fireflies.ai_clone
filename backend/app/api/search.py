from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from app.core.database import get_db
from app.models.meeting import Meeting, TranscriptSegment, ActionItem

router = APIRouter(prefix="/api/search", tags=["search"])

@router.get("")
def global_search(q: str = Query(..., min_length=1), db: Session = Depends(get_db)):
    q_lower = f"%{q.lower()}%"
    
    # 1. Search Meetings
    meetings = db.query(Meeting).filter(
        (Meeting.title.ilike(q_lower)) | (Meeting.overview_summary.ilike(q_lower))
    ).limit(5).all()

    # 2. Search Transcripts
    segments = db.query(TranscriptSegment).filter(
        TranscriptSegment.text.ilike(q_lower)
    ).limit(10).all()

    # 3. Search Action Items
    action_items = db.query(ActionItem).filter(
        ActionItem.text.ilike(q_lower)
    ).limit(5).all()

    return {
        "query": q,
        "meetings": [{"id": m.id, "title": m.title, "date": m.date, "overview_summary": m.overview_summary} for m in meetings],
        "transcripts": [{"id": s.id, "meeting_id": s.meeting_id, "speaker_name": s.speaker_name, "text": s.text, "start_time": s.start_time} for s in segments],
        "action_items": [{"id": a.id, "meeting_id": a.meeting_id, "text": a.text, "completed": a.completed} for a in action_items]
    }
