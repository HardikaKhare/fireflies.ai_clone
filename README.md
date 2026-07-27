# ⚡ Fireflies.ai Clone - AI Meeting Assistant & Transcription Platform
> **SDE Fullstack Assignment Submission**  
> *Developed for Fireflies.ai SDE Evaluation*

---

## 🌐 Live Deployed Application & Repository Links

- 🚀 **Live Frontend Application**: [https://fireflies-ai-clone-sand.vercel.app](https://fireflies-ai-clone-sand.vercel.app)
- ⚡ **Live Backend REST API**: [https://fireflies-ai-backend-pwbo.onrender.com](https://fireflies-ai-backend-pwbo.onrender.com)
- 💻 **GitHub Repository**: [https://github.com/HardikaKhare/fireflies.ai_clone](https://github.com/HardikaKhare/fireflies.ai_clone)

---

## 📖 Overview

A full-stack, production-ready clone of the **Fireflies.ai** meeting-assistant platform built with **Next.js 15 (TypeScript)**, **FastAPI (Python)**, **SQLAlchemy**, and **SQLite**. Recreates Fireflies's modern workspace experience, interactive audio-synced transcripts, AI meeting summaries, action item management, and AskFred AI chat.

---

## 🛠️ 1. Tech Stack Used

### **Frontend**
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (with `@custom-variant dark` class-based theme toggling)
- **Icons**: Lucide React Icons
- **State Management**: Global React Contexts (`ThemeContext` for Light/Dark mode, `ToastContext` for in-app alerts)

### **Backend**
- **Framework**: FastAPI (Python 3.10+)
- **ORM**: SQLAlchemy (Relational SQLite mapping)
- **Database**: SQLite (`backend/fireflies.db`)
- **Data Validation**: Pydantic v2 schemas
- **Server**: Uvicorn ASGI Web Server

---

## 🚀 2. Quick Setup & Running Instructions

### **Prerequisites**
- **Node.js**: v18.0.0 or higher
- **Python**: v3.10 or higher

---

### **A. Backend Setup (FastAPI)**

Open a terminal tab:

```bash
# 1. Navigate to backend directory
cd backend

# 2. (Optional) Create Python virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# 3. Install required Python packages
pip install -r requirements.txt

# 4. Seed the SQLite database with rich sample meeting data
python seed.py

# 5. Start the FastAPI development server
uvicorn app.main:app --reload --port 8000
```
Backend API will be running live at **http://localhost:8000** (Swagger documentation available at **http://localhost:8000/docs**).

---

### **B. Frontend Setup (Next.js 15)**

Open a **second terminal tab**:

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install Node dependencies
npm install

# 3. Start Next.js development server
npm run dev
```

Open your browser and navigate to **http://localhost:3000**.

---

## 🏛️ 3. Architecture Overview

```
fireflies-clone/
├── backend/
│   ├── app/
│   │   ├── api/             # FastAPI REST Route Handlers
│   │   │   ├── meetings.py  # Meeting & Transcript CRUD
│   │   │   ├── ai.py        # AskFred AI Assistant Endpoint
│   │   │   └── search.py    # Global Full-Text Search Endpoint
│   │   ├── core/            # Database Engine & Session Factory (`database.py`)
│   │   ├── models/          # SQLAlchemy Database Models (`meeting.py`)
│   │   ├── schemas/         # Pydantic Request/Response Types (`meeting.py`)
│   │   └── services/        # DB Seeding Utilities (`seed_data.py`)
│   ├── fireflies.db         # Persistent SQLite Database
│   ├── main.py              # FastAPI Application Entrypoint & CORS Config
│   ├── seed.py              # Standalone Seeder Script
│   └── requirements.txt     # Python Dependencies Manifest
│
├── frontend/
│   ├── app/                 # Next.js 15 App Router Pages
│   │   ├── page.tsx         # Home Dashboard (Welcome Banner, Metrics, Feed & Notetaker)
│   │   ├── meetings/        # Meetings Library Page (`/meetings`)
│   │   ├── meetings/[id]/   # 3-Column Interactive Meeting Workspace
│   │   ├── search/          # Global Workspace Search (`/search`)
│   │   ├── uploads/         # File Dropzone & Raw Transcript Paste (`/uploads`)
│   │   ├── integrations/    # App Integrations Placeholder (`/integrations`)
│   │   └── team/            # Team Workspace Placeholder (`/team`)
│   ├── components/
│   │   ├── common/          # Fireflies SVG Logo Mark (`FirefliesLogo.tsx`)
│   │   ├── layout/          # Minimised Sidebar (`Sidebar.tsx`), Navbar (`Navbar.tsx`)
│   │   └── meeting-detail/  # Audio Player, Transcript, Summary Panel, AI Filters
│   └── lib/
│       ├── api.ts           # Centralized Frontend API Client
│       ├── types.ts         # TypeScript Definitions
│       ├── ThemeContext.tsx # Light Mode (Default) / Dark Mode Provider
│       └── ToastContext.tsx # In-App Delete Confirmation & Toast Alerts
└── README.md
```

---

## 🗄️ 4. Database Schema Design

The SQLite database (`fireflies.db`) is structured across **5 normalized entities** connected via relational foreign keys:

```mermaid
erDiagram
    MEETING ||--o{ PARTICIPANT : "has"
    MEETING ||--o{ TRANSCRIPT_SEGMENT : "contains"
    MEETING ||--o{ ACTION_ITEM : "extracts"
    MEETING ||--o{ KEY_TOPIC : "chapters"

    MEETING {
        int id PK
        string title
        string date
        string duration
        string overview_summary
        string category
        string audio_url
    }

    PARTICIPANT {
        int id PK
        int meeting_id FK
        string name
        string email
        string role
        string avatar_url
    }

    TRANSCRIPT_SEGMENT {
        int id PK
        int meeting_id FK
        string speaker_name
        string speaker_avatar
        float start_time
        float end_time
        string text
    }

    ACTION_ITEM {
        int id PK
        int meeting_id FK
        string text
        string assignee
        boolean completed
        string priority
    }

    KEY_TOPIC {
        int id PK
        int meeting_id FK
        string topic
        float timestamp
        string summary
    }
```

### **Table Descriptions**
1. **`meetings`**: Master records storing title, date, duration, category, executive overview summary, and audio file URL.
2. **`participants`**: Meeting attendees with name, email, role, and avatar thumbnail.
3. **`transcript_segments`**: Spoken line entries storing speaker name, start time, end time, and transcribed text.
4. **`action_items`**: Extracted tasks with text, assignee name, priority level, and completion boolean.
5. **`key_topics`**: Timestamped meeting chapters with topic title and summary preview.

---

## 🔌 5. API Overview

All API endpoints are prefixed with `/api` and return standardized JSON payloads:

### **Meetings API (`/api/meetings`)**
- `GET /api/meetings`: Fetch all meetings (supports optional query params `?q=...` and `?category=...`).
- `GET /api/meetings/{id}`: Fetch detailed meeting view with full transcripts, participants, action items, and key topics.
- `POST /api/meetings`: Create a new meeting (via form, audio file drop, or raw transcript paste).
- `PUT /api/meetings/{id}`: Update meeting metadata (title, category, summary).
- `DELETE /api/meetings/{id}`: Permanently delete a meeting and all associated segments/tasks.

### **Transcript API (`/api/meetings/...`)**
- `POST /api/meetings/{id}/transcript`: Add a new transcript line to a meeting.
- `PUT /api/meetings/transcript/{segment_id}`: Edit speaker name or text of a transcript line.
- `DELETE /api/meetings/transcript/{segment_id}`: Delete a specific transcript line.

### **Action Items API (`/api/meetings/...`)**
- `POST /api/meetings/{id}/action-items`: Add a new action item task.
- `PUT /api/meetings/action-items/{item_id}`: Toggle completion status or edit task text/assignee.
- `DELETE /api/meetings/action-items/{item_id}`: Remove an action item.

### **AI Assistant API (`/api/meetings/{id}/ask-ai`)**
- `POST /api/meetings/{id}/ask-ai`: Submit a natural language question (e.g. *"What were the key decisions?"*) and receive an AI-generated answer based on the meeting's transcript text.

### **Search API (`/api/search`)**
- `GET /api/search?q=...`: Perform a full-text workspace search across meeting titles, transcript lines, and action items.

---

## 📌 6. Key Assumptions Made

1. **Logged-in User Context**: As permitted by the assignment specifications, authentication is mocked with a default logged-in user: **Hardika Khare** (`hardika@fireflies.ai`).
2. **Audio Transcription**: Real speech-to-text processing is out of scope. Audio playback uses sample web audio files synced via HTML5 Audio APIs, and transcripts are seeded or parsed from user input text.
3. **AskFred AI Logic**: AI answers are contextually generated from meeting transcripts using lightweight NLP matching to ensure instant responses without requiring external API keys.
4. **Theme Preference**: **Light Mode** is enforced as the default theme on first load, with a top navbar Sun/Moon toggle available for dark mode.
