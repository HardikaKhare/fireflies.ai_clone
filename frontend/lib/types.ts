export interface Participant {
  id?: number;
  meeting_id?: number;
  name: string;
  email?: string;
  role?: string;
  avatar_url?: string;
}

export interface TranscriptSegment {
  id?: number;
  meeting_id?: number;
  speaker_name: string;
  speaker_avatar?: string;
  start_time: number; // in seconds
  end_time: number; // in seconds
  text: string;
}

export interface ActionItem {
  id?: number;
  meeting_id?: number;
  text: string;
  assignee?: string;
  completed: boolean;
  due_date?: string;
  priority?: "High" | "Medium" | "Low";
}

export interface KeyTopic {
  id?: number;
  meeting_id?: number;
  topic: string;
  timestamp: number; // in seconds
  summary?: string;
}

export interface MeetingSummary {
  id: number;
  title: string;
  date: string;
  duration: string;
  overview_summary?: string;
  audio_url?: string;
  video_url?: string;
  category: string;
  created_at: string;
  participants: Participant[];
  action_items_count: number;
  transcript_preview?: string;
  raw_transcript?: string;
}

export interface MeetingDetail extends MeetingSummary {
  transcript_segments: TranscriptSegment[];
  action_items: ActionItem[];
  key_topics: KeyTopic[];
}

export interface AskAIResponse {
  answer: string;
  relevant_segments: TranscriptSegment[];
}

export interface SearchResults {
  query: string;
  meetings: Array<{ id: number; title: string; date: string; overview_summary?: string }>;
  transcripts: Array<{ id: number; meeting_id: number; speaker_name: string; text: string; start_time: number }>;
  action_items: Array<{ id: number; meeting_id: number; text: string; completed: boolean }>;
}
