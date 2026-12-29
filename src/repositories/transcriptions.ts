import { nanoid } from 'nanoid'

export interface Transcription {
  id: string
  created_at: Date
  updated_at: Date
  content: string
  youtube_url: string
  youtube_id: string
  created_by: string
}

const transcriptions: Transcription[] = []

export function createTranscription(
  youtubeUrl: string,
  youtubeId: string,
  createdBy: string,
): Transcription {
  const now = new Date()

  const transcription: Transcription = {
    id: nanoid(),
    created_at: now,
    updated_at: now,
    content: 'Fake transcription content',
    youtube_url: youtubeUrl,
    youtube_id: youtubeId,
    created_by: createdBy,
  }

  transcriptions.push(transcription)

  return transcription
}

export function listTranscriptions(): Transcription[] {
  return transcriptions
}
