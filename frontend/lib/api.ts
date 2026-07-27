import { MeetingSummary, MeetingDetail, TranscriptSegment, ActionItem, AskAIResponse, SearchResults } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export async function fetchMeetings(q?: string, category?: string): Promise<MeetingSummary[]> {
  const params = new URLSearchParams();
  if (q) params.append('q', q);
  if (category && category !== 'All') params.append('category', category);

  const res = await fetch(`${API_BASE}/meetings?${params.toString()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch meetings');
  return res.json();
}

export async function fetchMeetingDetail(id: number): Promise<MeetingDetail> {
  const res = await fetch(`${API_BASE}/meetings/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch meeting detail');
  return res.json();
}

export async function createMeeting(data: Partial<MeetingDetail>): Promise<MeetingDetail> {
  const res = await fetch(`${API_BASE}/meetings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create meeting');
  return res.json();
}

export async function updateMeeting(id: number, data: Partial<MeetingDetail>): Promise<MeetingDetail> {
  const res = await fetch(`${API_BASE}/meetings/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update meeting');
  return res.json();
}

export async function deleteMeeting(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/meetings/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete meeting');
}

// --- TRANSCRIPT ---
export async function addTranscriptSegment(meetingId: number, segment: Partial<TranscriptSegment>): Promise<TranscriptSegment> {
  const res = await fetch(`${API_BASE}/meetings/${meetingId}/transcript`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(segment),
  });
  if (!res.ok) throw new Error('Failed to add transcript segment');
  return res.json();
}

export async function updateTranscriptSegment(segmentId: number, data: Partial<TranscriptSegment>): Promise<TranscriptSegment> {
  const res = await fetch(`${API_BASE}/meetings/transcript/${segmentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update transcript segment');
  return res.json();
}

export async function deleteTranscriptSegment(segmentId: number): Promise<void> {
  const res = await fetch(`${API_BASE}/meetings/transcript/${segmentId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete transcript segment');
}

// --- ACTION ITEMS ---
export async function addActionItem(meetingId: number, item: Partial<ActionItem>): Promise<ActionItem> {
  const res = await fetch(`${API_BASE}/meetings/${meetingId}/action-items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error('Failed to add action item');
  return res.json();
}

export async function updateActionItem(itemId: number, data: Partial<ActionItem>): Promise<ActionItem> {
  const res = await fetch(`${API_BASE}/meetings/action-items/${itemId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update action item');
  return res.json();
}

export async function deleteActionItem(itemId: number): Promise<void> {
  const res = await fetch(`${API_BASE}/meetings/action-items/${itemId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete action item');
}

// --- ASK AI ---
export async function askAI(meetingId: number, question: string): Promise<AskAIResponse> {
  const res = await fetch(`${API_BASE}/meetings/${meetingId}/ask-ai`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  });
  if (!res.ok) throw new Error('Failed to ask AI');
  return res.json();
}

// --- GLOBAL SEARCH ---
export async function globalSearch(q: string): Promise<SearchResults> {
  const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(q)}`);
  if (!res.ok) throw new Error('Search failed');
  return res.json();
}
