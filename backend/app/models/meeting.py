from sqlalchemy import Column, Integer, String, Text, Boolean, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class Meeting(Base):
    __tablename__ = "meetings"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False, index=True)
    date = Column(String(50), nullable=False) # e.g. "2026-07-26" or human string
    duration = Column(String(50), nullable=False) # e.g. "45m 12s" or "32:15"
    overview_summary = Column(Text, nullable=True)
    audio_url = Column(String(500), nullable=True)
    video_url = Column(String(500), nullable=True)
    category = Column(String(100), default="Product & Engineering")
    created_at = Column(DateTime, default=datetime.timezone.utc.now)

    participants = relationship("Participant", back_populates="meeting", cascade="all, delete-orphan")
    transcript_segments = relationship("TranscriptSegment", back_populates="meeting", cascade="all, delete-orphan", order_by="TranscriptSegment.start_time")
    action_items = relationship("ActionItem", back_populates="meeting", cascade="all, delete-orphan")
    key_topics = relationship("KeyTopic", back_populates="meeting", cascade="all, delete-orphan")


class Participant(Base):
    __tablename__ = "participants"

    id = Column(Integer, primary_key=True, index=True)
    meeting_id = Column(Integer, ForeignKey("meetings.id"), nullable=False)
    name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=True)
    role = Column(String(100), nullable=True)
    avatar_url = Column(String(500), nullable=True)

    meeting = relationship("Meeting", back_populates="participants")


class TranscriptSegment(Base):
    __tablename__ = "transcript_segments"

    id = Column(Integer, primary_key=True, index=True)
    meeting_id = Column(Integer, ForeignKey("meetings.id"), nullable=False)
    speaker_name = Column(String(100), nullable=False)
    speaker_avatar = Column(String(500), nullable=True)
    start_time = Column(Float, nullable=False) # In seconds
    end_time = Column(Float, nullable=False) # In seconds
    text = Column(Text, nullable=False)

    meeting = relationship("Meeting", back_populates="transcript_segments")


class ActionItem(Base):
    __tablename__ = "action_items"

    id = Column(Integer, primary_key=True, index=True)
    meeting_id = Column(Integer, ForeignKey("meetings.id"), nullable=False)
    text = Column(Text, nullable=False)
    assignee = Column(String(100), nullable=True)
    completed = Column(Boolean, default=False)
    due_date = Column(String(50), nullable=True)
    priority = Column(String(20), default="Medium")

    meeting = relationship("Meeting", back_populates="action_items")


class KeyTopic(Base):
    __tablename__ = "key_topics"

    id = Column(Integer, primary_key=True, index=True)
    meeting_id = Column(Integer, ForeignKey("meetings.id"), nullable=False)
    topic = Column(String(255), nullable=False)
    timestamp = Column(Float, nullable=False) # In seconds
    summary = Column(Text, nullable=True)

    meeting = relationship("Meeting", back_populates="key_topics")
