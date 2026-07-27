from sqlalchemy.orm import Session
from app.models.meeting import Meeting, Participant, TranscriptSegment, ActionItem, KeyTopic

SEED_MEETINGS = [
    {
        "title": "Q3 Product Strategy & AI Integration Kickoff",
        "date": "2026-07-24",
        "duration": "14m 32s",
        "category": "Product & Engineering",
        "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        "overview_summary": "The team aligned on Q3 goals focusing on integrating real-time transcription models, fine-tuning Fireflies AI assistant for custom domain jargon, and shipping the interactive transcript player with lower latency.",
        "participants": [
            {"name": "Sarah Chen", "email": "sarah@fireflies.ai", "role": "VP of Product", "avatar_url": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"},
            {"name": "Alex Rivera", "email": "alex@fireflies.ai", "role": "Lead Architect", "avatar_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"},
            {"name": "Marcus Vance", "email": "marcus@fireflies.ai", "role": "Senior Frontend Engineer", "avatar_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"},
            {"name": "Elena Rostova", "email": "elena@fireflies.ai", "role": "AI Research Scientist", "avatar_url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"}
        ],
        "key_topics": [
            {"topic": "Real-time Transcription Engine Latency", "timestamp": 12.0, "summary": "Discussed reducing WebSockets latency from 800ms to <300ms using streaming chunking."},
            {"topic": "AI Assistant Custom Prompting & Context Window", "timestamp": 185.0, "summary": "Elena proposed indexing key action items into vector stores for instant retrieval."},
            {"topic": "Frontend UI Polish & Audio Sync", "timestamp": 420.0, "summary": "Marcus presented the new 3-column workspace design and timestamp seeking feature."}
        ],
        "action_items": [
            {"text": "Benchmark Whispers streaming endpoint latency under 50 concurrent streams", "assignee": "Alex Rivera", "completed": True, "due_date": "2026-07-28", "priority": "High"},
            {"text": "Finalize Next.js 15 transcript highlighting component and autoscroll physics", "assignee": "Marcus Vance", "completed": False, "due_date": "2026-07-30", "priority": "High"},
            {"text": "Prepare test dataset for medical and legal terminology accuracy evaluation", "assignee": "Elena Rostova", "completed": False, "due_date": "2026-08-02", "priority": "Medium"}
        ],
        "transcript_segments": [
            {"speaker_name": "Sarah Chen", "speaker_avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", "start_time": 0.0, "end_time": 11.5, "text": "Welcome everyone! Today we're reviewing our Q3 product roadmap with a focus on real-time transcription speeds and our AI summary engine."},
            {"speaker_name": "Alex Rivera", "speaker_avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", "start_time": 12.0, "end_time": 35.2, "text": "Thanks Sarah. From an engineering standpoint, our main priority is reducing the WebSocket latency. Currently users get segments in about 800 milliseconds, but we want that under 300ms."},
            {"speaker_name": "Elena Rostova", "speaker_avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150", "start_time": 36.0, "end_time": 72.8, "text": "We are also fine-tuning our domain-specific models. For engineering, medical, and financial meetings, accuracy jumps by 14% when we inject context vocabulary before transcription."},
            {"speaker_name": "Marcus Vance", "speaker_avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", "start_time": 73.5, "end_time": 110.0, "text": "On the UI side, we built the 3-column Fireflies workspace layout. Users can click any line in the transcript to jump audio, search keywords with instant highlighting, and manage action items inline."},
            {"speaker_name": "Sarah Chen", "speaker_avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", "start_time": 111.0, "end_time": 145.4, "text": "That's fantastic. Let's make sure action item status syncing works across the web app without requiring page reloads."}
        ]
    },
    {
        "title": "Design System Sync - Fireflies UI Modernization",
        "date": "2026-07-22",
        "duration": "18m 45s",
        "category": "Design & UX",
        "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        "overview_summary": "Design sync focused on refining dark mode typography, card component elevation, speaker pill badges, and smooth audio playback animations.",
        "participants": [
            {"name": "Maya Lin", "email": "maya@fireflies.ai", "role": "Lead Product Designer", "avatar_url": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150"},
            {"name": "Marcus Vance", "email": "marcus@fireflies.ai", "role": "Senior Frontend Engineer", "avatar_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"}
        ],
        "key_topics": [
            {"topic": "Muted Dark Mode Palette & Glow Accents", "timestamp": 5.0, "summary": "Established indigo/purple primary theme and slate neutral backgrounds."},
            {"topic": "Transcript Search Highlight UX", "timestamp": 210.0, "summary": "Designed active search match yellow/indigo pill highlights and count badge."}
        ],
        "action_items": [
            {"text": "Export Figma tokens for Tailwind CSS config", "assignee": "Maya Lin", "completed": True, "due_date": "2026-07-23", "priority": "High"},
            {"text": "Update meeting card hover micro-animations in frontend UI", "assignee": "Marcus Vance", "completed": False, "due_date": "2026-07-27", "priority": "Medium"}
        ],
        "transcript_segments": [
            {"speaker_name": "Maya Lin", "speaker_avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150", "start_time": 0.0, "end_time": 40.0, "text": "Hi Marcus! I've updated the Figma design tokens. We're using slate-900 for the main canvas, zinc for subtle borders, and vivid indigo for active audio states."},
            {"speaker_name": "Marcus Vance", "speaker_avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", "start_time": 41.0, "end_time": 85.0, "text": "The dark mode styling looks incredible. The contrast ratio between speaker labels and body text is super crisp."}
        ]
    },
    {
        "title": "Customer Success & Enterprise Feedback Review",
        "date": "2026-07-20",
        "duration": "25m 10s",
        "category": "Customer Success",
        "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        "overview_summary": "Reviewed quarterly customer feedback. Key highlights include request for automated Action Item exports to Jira/Slack, and multi-language transcription support.",
        "participants": [
            {"name": "David Miller", "email": "david@fireflies.ai", "role": "Head of Customer Success", "avatar_url": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"},
            {"name": "Sarah Chen", "email": "sarah@fireflies.ai", "role": "VP of Product", "avatar_url": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"}
        ],
        "key_topics": [
            {"topic": "Enterprise Jira Integration Request", "timestamp": 15.0, "summary": "80% of enterprise accounts want 1-click action item export to Jira tasks."},
            {"topic": "Export Transcript PDF / TXT options", "timestamp": 310.0, "summary": "Added immediate requirement for downloading structured summaries as PDF/TXT files."}
        ],
        "action_items": [
            {"text": "Draft Jira/Slack integration specification", "assignee": "Sarah Chen", "completed": False, "due_date": "2026-08-05", "priority": "High"},
            {"text": "Implement Export Transcript dropdown (TXT, JSON, PDF)", "assignee": "Marcus Vance", "completed": True, "due_date": "2026-07-25", "priority": "Medium"}
        ],
        "transcript_segments": [
            {"speaker_name": "David Miller", "speaker_avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150", "start_time": 0.0, "end_time": 50.0, "text": "Our enterprise customer retention is up 22%. However, customers are frequently asking for direct export options for meeting summary notes."},
            {"speaker_name": "Sarah Chen", "speaker_avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", "start_time": 51.0, "end_time": 105.0, "text": "We can add client-side export options for text, markdown, and JSON immediately, and add Jira webhooks in our next sprint."}
        ]
    },
    {
        "title": "Engineering Architecture & Tech Debt Sprint",
        "date": "2026-07-18",
        "duration": "31m 05s",
        "category": "Product & Engineering",
        "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        "overview_summary": "Architecture review focused on FastAPI backend performance, SQLite indexing optimization, and Next.js 15 App Router server rendering strategies.",
        "participants": [
            {"name": "Alex Rivera", "email": "alex@fireflies.ai", "role": "Lead Architect", "avatar_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"},
            {"name": "Marcus Vance", "email": "marcus@fireflies.ai", "role": "Senior Frontend Engineer", "avatar_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"}
        ],
        "key_topics": [
            {"topic": "SQLite Full Text Search (FTS5)", "timestamp": 10.0, "summary": "Evaluated SQLite index options for instant global meeting & transcript searches."},
            {"topic": "CORS & REST Endpoint Standardization", "timestamp": 240.0, "summary": "Cleaned up Pydantic models for smooth Next.js API consumption."}
        ],
        "action_items": [
            {"text": "Add indices to meeting_id and title columns in SQLite schema", "assignee": "Alex Rivera", "completed": True, "due_date": "2026-07-19", "priority": "High"}
        ],
        "transcript_segments": [
            {"speaker_name": "Alex Rivera", "speaker_avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", "start_time": 0.0, "end_time": 45.0, "text": "We need to ensure that querying meeting details with all relational child tables remains lightning fast as the database grows."},
            {"speaker_name": "Marcus Vance", "speaker_avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", "start_time": 46.0, "end_time": 90.0, "text": "Using SQLAlchemy eager loading with Pydantic response models guarantees under 20ms response times for the detail page payload."}
        ]
    },
    {
        "title": "Q4 Sales Strategy & Revenue Growth Targets",
        "date": "2026-07-15",
        "duration": "22m 15s",
        "category": "Sales & Business",
        "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        "overview_summary": "Quarterly sales target sync focused on expanding SMB self-serve tiers, enterprise custom security compliance, and inbound demo conversion optimization.",
        "participants": [
            {"name": "Rachel Adams", "email": "rachel@fireflies.ai", "role": "VP of Sales", "avatar_url": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"},
            {"name": "Sarah Chen", "email": "sarah@fireflies.ai", "role": "VP of Product", "avatar_url": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"}
        ],
        "key_topics": [
            {"topic": "Self-Serve Upgrade Funnel", "timestamp": 12.0, "summary": "Discussed friction-free trial onboarding for automated Zoom & Meet bot joining."},
            {"topic": "Enterprise Security & SOC2 Compliance", "timestamp": 180.0, "summary": "Highlighting encryption features in sales collateral."}
        ],
        "action_items": [
            {"text": "Update enterprise pricing tier comparison sheet", "assignee": "Rachel Adams", "completed": False, "due_date": "2026-07-31", "priority": "Medium"}
        ],
        "transcript_segments": [
            {"speaker_name": "Rachel Adams", "speaker_avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150", "start_time": 0.0, "end_time": 40.0, "text": "Our Q3 revenue exceeded projections by 18%. For Q4, our main expansion vector will be mid-market teams adopting Fireflies across all department meetings."},
            {"speaker_name": "Sarah Chen", "speaker_avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", "start_time": 41.0, "end_time": 82.0, "text": "We will deliver the team workspace analytics dashboard to help admins see time saved and meeting efficiency metrics."}
        ]
    }
]

def seed_database(db: Session):
    existing_count = db.query(Meeting).count()
    if existing_count > 0:
        return

    for m_data in SEED_MEETINGS:
        participants_data = m_data.pop("participants", [])
        key_topics_data = m_data.pop("key_topics", [])
        action_items_data = m_data.pop("action_items", [])
        transcript_data = m_data.pop("transcript_segments", [])

        meeting = Meeting(**m_data)
        db.add(meeting)
        db.flush()

        for p in participants_data:
            db.add(Participant(meeting_id=meeting.id, **p))

        for kt in key_topics_data:
            db.add(KeyTopic(meeting_id=meeting.id, **kt))

        for ai in action_items_data:
            db.add(ActionItem(meeting_id=meeting.id, **ai))

        for ts in transcript_data:
            db.add(TranscriptSegment(meeting_id=meeting.id, **ts))

    db.commit()
