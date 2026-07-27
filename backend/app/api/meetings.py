from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.database import get_db
from app.models.meeting import Meeting, Participant, TranscriptSegment, ActionItem, KeyTopic
from app.schemas.meeting import (
    MeetingCreate, MeetingUpdate, MeetingListOut, MeetingDetailOut,
    TranscriptSegmentCreate, TranscriptSegmentUpdate, TranscriptSegmentOut,
    ActionItemCreate, ActionItemUpdate, ActionItemOut,
    ParticipantCreate, ParticipantOut
)

router = APIRouter(prefix="/api/meetings", tags=["meetings"])

# GET all meetings with search & filters
@router.get("", response_model=List[MeetingListOut])
def get_meetings(
    q: Optional[str] = Query(None, description="Search query"),
    category: Optional[str] = Query(None, description="Category filter"),
    db: Session = Depends(get_db)
):
    query = db.query(Meeting)
    if q:
        query = query.outerjoin(Meeting.participants).filter(
            (Meeting.title.ilike(f"%{q}%")) | 
            (Meeting.overview_summary.ilike(f"%{q}%")) |
            (Participant.name.ilike(f"%{q}%")) |
            (Participant.email.ilike(f"%{q}%"))
        ).distinct()
    if category and category != "All":
        query = query.filter(Meeting.category == category)
    
    meetings = query.order_by(Meeting.id.desc()).all()
    
    # Format list response with summary preview and counts
    results = []
    for m in meetings:
        first_segment = db.query(TranscriptSegment).filter(TranscriptSegment.meeting_id == m.id).first()
        results.append(MeetingListOut(
            id=m.id,
            title=m.title,
            date=m.date,
            duration=m.duration,
            overview_summary=m.overview_summary,
            audio_url=m.audio_url,
            video_url=m.video_url,
            category=m.category,
            created_at=m.created_at,
            participants=[ParticipantOut.model_validate(p) for p in m.participants],
            action_items_count=len(m.action_items),
            transcript_preview=first_segment.text if first_segment else None
        ))
    return results

# GET single meeting detail
@router.get("/{meeting_id}", response_model=MeetingDetailOut)
def get_meeting_detail(meeting_id: int, db: Session = Depends(get_db)):
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return meeting

# POST create new meeting
@router.post("", response_model=MeetingDetailOut, status_code=status.HTTP_201_CREATED)
def create_meeting(meeting_in: MeetingCreate, db: Session = Depends(get_db)):
    participants_data = meeting_in.participants or []
    transcript_data = meeting_in.transcript_segments or []
    action_items_data = meeting_in.action_items or []
    key_topics_data = meeting_in.key_topics or []

    meeting = Meeting(
        title=meeting_in.title,
        date=meeting_in.date,
        duration=meeting_in.duration,
        overview_summary=meeting_in.overview_summary or "Meeting summary generated.",
        audio_url=meeting_in.audio_url or "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        video_url=meeting_in.video_url,
        category=meeting_in.category or "Product & Engineering"
    )
    db.add(meeting)
    db.flush()

    for p in participants_data:
        db.add(Participant(meeting_id=meeting.id, **p.model_dump()))

    for ts in transcript_data:
        db.add(TranscriptSegment(meeting_id=meeting.id, **ts.model_dump()))

    for ai in action_items_data:
        db.add(ActionItem(meeting_id=meeting.id, **ai.model_dump()))

    for kt in key_topics_data:
        db.add(KeyTopic(meeting_id=meeting.id, **kt.model_dump()))

    db.commit()
    db.refresh(meeting)
    return meeting

# PUT update meeting
@router.put("/{meeting_id}", response_model=MeetingDetailOut)
def update_meeting(meeting_id: int, meeting_in: MeetingUpdate, db: Session = Depends(get_db)):
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")

    update_data = meeting_in.model_dump(exclude_unset=True)
    for field, val in update_data.items():
        setattr(meeting, field, val)

    db.commit()
    db.refresh(meeting)
    return meeting

# DELETE meeting
@router.delete("/{meeting_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_meeting(meeting_id: int, db: Session = Depends(get_db)):
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    db.delete(meeting)
    db.commit()
    return None

# --- TRANSCRIPT CRUD ---

# POST add segment to transcript
@router.post("/{meeting_id}/transcript", response_model=TranscriptSegmentOut)
def add_transcript_segment(meeting_id: int, segment_in: TranscriptSegmentCreate, db: Session = Depends(get_db)):
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")

    segment = TranscriptSegment(meeting_id=meeting_id, **segment_in.model_dump())
    db.add(segment)
    db.commit()
    db.refresh(segment)
    return segment

# PUT update transcript segment
@router.put("/transcript/{segment_id}", response_model=TranscriptSegmentOut)
def update_transcript_segment(segment_id: int, segment_in: TranscriptSegmentUpdate, db: Session = Depends(get_db)):
    segment = db.query(TranscriptSegment).filter(TranscriptSegment.id == segment_id).first()
    if not segment:
        raise HTTPException(status_code=404, detail="Transcript segment not found")

    update_data = segment_in.model_dump(exclude_unset=True)
    for field, val in update_data.items():
        setattr(segment, field, val)

    db.commit()
    db.refresh(segment)
    return segment

# DELETE transcript segment
@router.delete("/transcript/{segment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_transcript_segment(segment_id: int, db: Session = Depends(get_db)):
    segment = db.query(TranscriptSegment).filter(TranscriptSegment.id == segment_id).first()
    if not segment:
        raise HTTPException(status_code=404, detail="Transcript segment not found")
    db.delete(segment)
    db.commit()
    return None

# --- ACTION ITEM CRUD ---

# POST add action item
@router.post("/{meeting_id}/action-items", response_model=ActionItemOut)
def add_action_item(meeting_id: int, item_in: ActionItemCreate, db: Session = Depends(get_db)):
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")

    item = ActionItem(meeting_id=meeting_id, **item_in.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

# PUT update action item (or toggle complete)
@router.put("/action-items/{item_id}", response_model=ActionItemOut)
def update_action_item(item_id: int, item_in: ActionItemUpdate, db: Session = Depends(get_db)):
    item = db.query(ActionItem).filter(ActionItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Action item not found")

    update_data = item_in.model_dump(exclude_unset=True)
    for field, val in update_data.items():
        setattr(item, field, val)

    db.commit()
    db.refresh(item)
    return item

# DELETE action item
@router.delete("/action-items/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_action_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(ActionItem).filter(ActionItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Action item not found")
    db.delete(item)
    db.commit()
    return None
