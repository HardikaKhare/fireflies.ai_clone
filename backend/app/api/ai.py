from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.meeting import Meeting, TranscriptSegment
from app.schemas.meeting import AskAIRequest, AskAIResponse, TranscriptSegmentOut

router = APIRouter(prefix="/api/meetings", tags=["ai"])

@router.post("/{meeting_id}/ask-ai", response_model=AskAIResponse)
def ask_ai_about_meeting(meeting_id: int, req: AskAIRequest, db: Session = Depends(get_db)):
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")

    question_lower = req.question.lower()
    segments = db.query(TranscriptSegment).filter(TranscriptSegment.meeting_id == meeting_id).all()

    # Search for matching segments in the transcript
    matching_segments = []
    for seg in segments:
        if any(word in seg.text.lower() for word in question_lower.split() if len(word) > 3):
            matching_segments.append(seg)

    if not matching_segments:
        matching_segments = segments[:2] # fallback to initial segments

    # Formulate a helpful contextual answer
    speaker_names = list(set([s.speaker_name for s in segments]))
    action_items_text = ", ".join([a.text for a in meeting.action_items]) if meeting.action_items else "No explicit action items assigned yet."
    
    if "action" in question_lower or "todo" in question_lower or "task" in question_lower:
        answer = f"Based on the meeting summary and transcript, here are the key action items discussed: {action_items_text}"
    elif "latency" in question_lower or "tech" in question_lower or "speed" in question_lower:
        answer = f"The team discussed engineering latency and optimization for '{meeting.title}'. Key focus was keeping responses fast and improving accuracy."
    elif "who" in question_lower or "participant" in question_lower or "speaker" in question_lower:
        answer = f"The active participants in this meeting were: {', '.join(speaker_names)}."
    else:
        answer = f"Regarding your question ('{req.question}'): The meeting focused on {meeting.overview_summary}. The transcript highlights discussion between {', '.join(speaker_names[:2])}."

    return AskAIResponse(
        answer=answer,
        relevant_segments=[TranscriptSegmentOut.model_validate(s) for s in matching_segments[:3]]
    )
