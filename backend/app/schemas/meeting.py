from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# Participant Schemas
class ParticipantBase(BaseModel):
    name: str
    email: Optional[str] = None
    role: Optional[str] = None
    avatar_url: Optional[str] = None

class ParticipantCreate(ParticipantBase):
    pass

class ParticipantOut(ParticipantBase):
    id: int
    meeting_id: int

    class Config:
        from_attributes = True

# Transcript Segment Schemas
class TranscriptSegmentBase(BaseModel):
    speaker_name: str
    speaker_avatar: Optional[str] = None
    start_time: float
    end_time: float
    text: str

class TranscriptSegmentCreate(TranscriptSegmentBase):
    pass

class TranscriptSegmentUpdate(BaseModel):
    speaker_name: Optional[str] = None
    text: Optional[str] = None
    start_time: Optional[float] = None
    end_time: Optional[float] = None

class TranscriptSegmentOut(TranscriptSegmentBase):
    id: int
    meeting_id: int

    class Config:
        from_attributes = True

# Action Item Schemas
class ActionItemBase(BaseModel):
    text: str
    assignee: Optional[str] = None
    completed: bool = False
    due_date: Optional[str] = None
    priority: Optional[str] = "Medium"

class ActionItemCreate(ActionItemBase):
    pass

class ActionItemUpdate(BaseModel):
    text: Optional[str] = None
    assignee: Optional[str] = None
    completed: Optional[bool] = None
    due_date: Optional[str] = None
    priority: Optional[str] = None

class ActionItemOut(ActionItemBase):
    id: int
    meeting_id: int

    class Config:
        from_attributes = True

# Key Topic Schemas
class KeyTopicBase(BaseModel):
    topic: str
    timestamp: float
    summary: Optional[str] = None

class KeyTopicCreate(KeyTopicBase):
    pass

class KeyTopicOut(KeyTopicBase):
    id: int
    meeting_id: int

    class Config:
        from_attributes = True

# Meeting Schemas
class MeetingBase(BaseModel):
    title: str
    date: str
    duration: str
    overview_summary: Optional[str] = None
    audio_url: Optional[str] = None
    video_url: Optional[str] = None
    category: Optional[str] = "Product & Engineering"

class MeetingCreate(MeetingBase):
    participants: Optional[List[ParticipantCreate]] = []
    transcript_segments: Optional[List[TranscriptSegmentCreate]] = []
    action_items: Optional[List[ActionItemCreate]] = []
    key_topics: Optional[List[KeyTopicCreate]] = []

class MeetingUpdate(BaseModel):
    title: Optional[str] = None
    date: Optional[str] = None
    duration: Optional[str] = None
    overview_summary: Optional[str] = None
    category: Optional[str] = None
    audio_url: Optional[str] = None
    video_url: Optional[str] = None

class MeetingListOut(MeetingBase):
    id: int
    created_at: datetime
    participants: List[ParticipantOut] = []
    action_items_count: int = 0
    transcript_preview: Optional[str] = None

    class Config:
        from_attributes = True

class MeetingDetailOut(MeetingBase):
    id: int
    created_at: datetime
    participants: List[ParticipantOut] = []
    transcript_segments: List[TranscriptSegmentOut] = []
    action_items: List[ActionItemOut] = []
    key_topics: List[KeyTopicOut] = []

    class Config:
        from_attributes = True

# Ask AI Request & Response
class AskAIRequest(BaseModel):
    question: str

class AskAIResponse(BaseModel):
    answer: str
    relevant_segments: List[TranscriptSegmentOut] = []
