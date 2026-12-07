import { previewUser } from '@/lib/data/encounter-preview'

export type MessagingRoomKind = 'GENERAL' | 'DEPARTMENT' | 'DIRECT'

export type MessagingRoom = {
  id: string
  name: string
  short: string
  kind: MessagingRoomKind
  role: string
  initials: string
  unread: number
}

export type MessagingMessage = {
  id: string
  roomId: string
  author: string
  initials: string
  role: string
  at: string
  body: string
  mine?: boolean
  attachment?: string
}

export type MessagingReply = {
  author: string
  initials: string
  role: string
  body: string
}

export const MESSAGING_DATE = 'Wednesday 12 March 2026'
export const MESSAGING_HELD = 'Preview message held, nothing is sent, and no record is written.'

export const messagingRooms: MessagingRoom[] = [
  { id: 'general', name: 'General', short: 'GEN', kind: 'GENERAL', role: 'All departments', initials: 'GN', unread: 0 },
  { id: 'pharmacy', name: 'Pharmacy', short: 'PHA', kind: 'DEPARTMENT', role: 'Pharmacy', initials: 'PH', unread: 1 },
  { id: 'laboratory', name: 'Laboratory', short: 'LAB', kind: 'DEPARTMENT', role: 'Laboratory', initials: 'LB', unread: 1 },
  { id: 'maternity', name: 'Maternity', short: 'MAT', kind: 'DEPARTMENT', role: 'Maternity', initials: 'MT', unread: 0 },
  { id: 'triage', name: 'Triage', short: 'TRG', kind: 'DEPARTMENT', role: 'Triage', initials: 'TR', unread: 0 },
  { id: 'direct-balogun', name: 'Dr. A. Balogun', short: 'AB', kind: 'DIRECT', role: 'General Practitioner', initials: 'AB', unread: 0 },
  { id: 'direct-ojo', name: 'Sister M. Ojo', short: 'MO', kind: 'DIRECT', role: 'ICU Nurse', initials: 'MO', unread: 1 },
]

export const messagingMessages: MessagingMessage[] = [
  {
    id: 'msg-general-1',
    roomId: 'general',
    author: 'Sister M. Ojo',
    initials: 'MO',
    role: 'ICU Nurse',
    at: '08:02',
    body: 'Handover note for the 08:00 round is posted on the fixture board.',
  },
  {
    id: 'msg-general-2',
    roomId: 'general',
    author: previewUser.name,
    initials: previewUser.initials,
    role: previewUser.role,
    at: '08:04',
    body: 'Copy, I will review before rounds.',
    mine: true,
  },
  {
    id: 'msg-pharmacy-1',
    roomId: 'pharmacy',
    author: 'Pharm. H. Bello',
    initials: 'HB',
    role: 'Pharmacist',
    at: '08:41',
    body: 'The requested infusion is ready for collection against REQ-2026-0148.',
    attachment: 'REQ-2026-0148 · fixture attachment',
  },
  {
    id: 'msg-laboratory-1',
    roomId: 'laboratory',
    author: 'Lab Tech A. Danjuma',
    initials: 'AD',
    role: 'Lab Technician',
    at: '09:12',
    body: 'Result for MRN-2026-0412 is verified and ready for review.',
  },
  {
    id: 'msg-maternity-1',
    roomId: 'maternity',
    author: 'Sister M. Ojo',
    initials: 'MO',
    role: 'ICU Nurse',
    at: '09:35',
    body: 'Two antenatal reviews are waiting this afternoon.',
  },
  {
    id: 'msg-triage-1',
    roomId: 'triage',
    author: 'Nurse O. Bello',
    initials: 'OB',
    role: 'Ward Nurse',
    at: '10:06',
    body: 'Triage register is up to date for the morning shift.',
  },
  {
    id: 'msg-direct-balogun-1',
    roomId: 'direct-balogun',
    author: 'Dr. A. Balogun',
    initials: 'AB',
    role: 'General Practitioner',
    at: '10:05',
    body: 'Can you review the consent note when you have a moment?',
  },
  {
    id: 'msg-direct-ojo-1',
    roomId: 'direct-ojo',
    author: 'Sister M. Ojo',
    initials: 'MO',
    role: 'ICU Nurse',
    at: '10:18',
    body: 'Bed 12 is ready for review.',
  },
]

const replies: Record<string, MessagingReply> = {
  general: { author: 'Sister M. Ojo', initials: 'MO', role: 'ICU Nurse', body: 'Preview reply posted in this static room only.' },
  pharmacy: { author: 'Pharm. H. Bello', initials: 'HB', role: 'Pharmacist', body: 'Preview reply noted against the fixture requisition.' },
  laboratory: { author: 'Lab Tech A. Danjuma', initials: 'AD', role: 'Lab Technician', body: 'Preview reply noted against the fixture result.' },
  maternity: { author: 'Sister M. Ojo', initials: 'MO', role: 'ICU Nurse', body: 'Preview reply noted for the fixture antenatal list.' },
  triage: { author: 'Nurse O. Bello', initials: 'OB', role: 'Ward Nurse', body: 'Preview reply noted in the fixture triage register.' },
  'direct-balogun': { author: 'Dr. A. Balogun', initials: 'AB', role: 'General Practitioner', body: 'Preview reply received in this static direct room.' },
  'direct-ojo': { author: 'Sister M. Ojo', initials: 'MO', role: 'ICU Nurse', body: 'Preview reply received in this static direct room.' },
}

export function messagingReply(roomId: string, body: string): MessagingReply {
  const text = body.toLowerCase()
  const room = replies[roomId] ?? replies.general
  if (text.includes('result') || text.includes('lab')) {
    return { ...room, body: 'Preview reply: result notes stay in the fixture only.' }
  }
  if (text.includes('drug') || text.includes('stock') || text.includes('requisition')) {
    return { ...room, body: 'Preview reply: stock notes stay in the fixture only.' }
  }
  if (text.includes('review')) {
    return { ...room, body: 'Preview reply: added to the fixture review list only.' }
  }
  return room
}

export function messagingUnread(readRooms: string[]): number {
  return messagingRooms
    .filter((room) => !readRooms.includes(room.id))
    .reduce((total, room) => total + room.unread, 0)
}
