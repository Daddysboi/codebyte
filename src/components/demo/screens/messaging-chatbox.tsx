'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Baby,
  Building2,
  HeartPulse,
  Hospital,
  MessageSquare,
  Microscope,
  Paperclip,
  Pill,
  Search,
  Send,
  User,
  X,
  type LucideIcon,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  MESSAGING_DATE,
  MESSAGING_HELD,
  messagingMessages,
  messagingReply,
  messagingRooms,
  type MessagingMessage,
  type MessagingRoom,
} from '@/lib/data/demo-messaging'

type View = 'rooms' | 'search' | 'departments' | 'direct'

function roomIcon(room: MessagingRoom): LucideIcon {
  if (room.kind === 'GENERAL') return Hospital
  if (room.kind === 'DIRECT') return User
  if (room.id === 'pharmacy') return Pill
  if (room.id === 'laboratory') return Microscope
  if (room.id === 'maternity') return Baby
  if (room.id === 'triage') return HeartPulse
  return Building2
}

function MessageBubble({ message }: { message: MessagingMessage }) {
  return (
    <div className={cn('flex max-w-[80%] flex-col', message.mine ? 'ml-auto items-end' : 'items-start')}>
      {!message.mine ? (
        <span className="ml-1 mb-0.5 text-[9px] font-semibold text-gray-500">
          {message.author} ({message.role})
        </span>
      ) : null}
      <div
        className={cn(
          'rounded-xl px-2.5 py-1.5 text-xs shadow-sm',
          message.mine ? 'rounded-tr-none bg-[#243062] text-white' : 'rounded-tl-none bg-gray-100 text-gray-800',
        )}
      >
        <p className="leading-relaxed whitespace-pre-wrap break-words">{message.body}</p>
        {message.attachment ? (
          <div
            className={cn(
              'mt-2 flex items-center gap-1.5 rounded-lg border p-1.5 text-[10px] font-medium',
              message.mine ? 'border-white/20 bg-white/10' : 'border-gray-200 bg-white',
            )}
          >
            <Paperclip className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            <span className="truncate">{message.attachment}</span>
          </div>
        ) : null}
      </div>
      <span className="mt-0.5 text-[9px] text-gray-400">{message.at}</span>
    </div>
  )
}

export function MessagingChatbox({
  readRooms,
  onReadRoom,
  onClose,
}: {
  readRooms: string[]
  onReadRoom: (roomId: string) => void
  onClose: () => void
}) {
  const [activeRoomId, setActiveRoomId] = useState('general')
  const [view, setView] = useState<View>('rooms')
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState('')
  const [held, setHeld] = useState('')
  const [sentCount, setSentCount] = useState(0)
  const [messages, setMessages] = useState<MessagingMessage[]>(messagingMessages)
  const scrollRef = useRef<HTMLDivElement>(null)

  const activeRoom = messagingRooms.find((room) => room.id === activeRoomId) ?? messagingRooms[0]
  const roomMessages = messages.filter((message) => message.roomId === activeRoomId)
  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return []
    return messages.filter((message) => message.body.toLowerCase().includes(query)).slice(0, 12)
  }, [messages, search])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [roomMessages.length, activeRoomId, view])

  const chooseRoom = (roomId: string) => {
    setActiveRoomId(roomId)
    setView('rooms')
    setSearch('')
    onReadRoom(roomId)
  }

  const sendPreview = () => {
    const body = draft.trim()
    if (!body) return
    const next = sentCount + 1
    const reply = messagingReply(activeRoomId, body)
    setMessages((current) => [
      ...current,
      {
        id: `msg-preview-${next}`,
        roomId: activeRoomId,
        author: 'Dr. T. Adeyemi',
        initials: 'TA',
        role: 'Consultant Physician',
        at: `10:${String(20 + next).padStart(2, '0')}`,
        body,
        mine: true,
      },
      {
        id: `msg-reply-${next}`,
        roomId: activeRoomId,
        author: reply.author,
        initials: reply.initials,
        role: reply.role,
        at: `10:${String(21 + next).padStart(2, '0')}`,
        body: reply.body,
      },
    ])
    setSentCount(next)
    setDraft('')
    setHeld(MESSAGING_HELD)
  }

  const headerAction = (icon: LucideIcon, title: string, next: View) => {
    const Icon = icon
    return (
      <button
        type="button"
        onClick={() => setView((current) => (current === next ? 'rooms' : next))}
        title={title}
        aria-label={title}
        aria-pressed={view === next}
        className={cn(
          'rounded-lg p-1.5 transition-colors hover:bg-white/10',
          view === next ? 'bg-white/15 text-white' : 'text-white/80',
        )}
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </button>
    )
  }

  return (
    <div
      className={cn(
        prod.font,
        'fixed right-4 bottom-[72px] z-[600] flex h-[min(500px,calc(100dvh-6rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl md:right-6 md:bottom-6 md:h-[min(500px,calc(100dvh-3rem))] md:w-[380px]',
      )}
      role="dialog"
      aria-label="Messaging preview"
    >
      <div className="flex items-center justify-between gap-2 bg-[#243062] px-3 py-2 text-white">
        <div className="flex min-w-0 items-center gap-2">
          <MessageSquare className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs leading-tight font-semibold">In-chat</p>
            <p className="mt-0.5 flex items-center gap-1 text-[9px] leading-tight text-white/60">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span className="truncate">Preview only · nothing is sent</span>
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          {headerAction(Search, 'Search messages', 'search')}
          {headerAction(Building2, 'All departments', 'departments')}
          {headerAction(User, 'Direct rooms', 'direct')}
          <button
            type="button"
            onClick={onClose}
            title="Close messaging preview"
            aria-label="Close messaging preview"
            className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <div className="w-[60px] shrink-0 overflow-x-hidden overflow-y-auto border-r border-gray-100 bg-gray-50 sm:w-[124px]">
          <div className="space-y-1 p-1">
            {messagingRooms.map((room) => {
              const Icon = roomIcon(room)
              const active = activeRoom.id === room.id
              const unread = room.unread > 0 && !readRooms.includes(room.id)
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => chooseRoom(room.id)}
                  title={room.name}
                  aria-label={`${room.name} room`}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'relative flex min-h-[44px] w-full flex-col items-center gap-0.5 rounded-lg px-0.5 py-2 text-left transition-colors sm:min-h-0 sm:flex-row sm:items-center sm:gap-1.5 sm:p-2',
                    active ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-100' : 'text-gray-600 hover:bg-gray-100',
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span className="block max-w-full truncate text-[8px] font-bold leading-tight sm:hidden">
                    {room.short}
                  </span>
                  <span className="hidden truncate text-[11px] font-medium sm:block">{room.name}</span>
                  {unread ? (
                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
                  ) : null}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 px-3 py-2">
            <h3 className={cn('truncate text-xs font-bold', prod.ink)}>{activeRoom.name}</h3>
            <span className="shrink-0 rounded-lg bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-amber-700 uppercase">
              Fixture
            </span>
          </div>

          {view === 'search' ? (
            <div className="absolute inset-0 z-20 flex flex-col bg-white">
              <div className="flex items-center gap-1.5 border-b border-gray-100 p-2">
                <Search className="h-3.5 w-3.5 shrink-0 text-gray-400" strokeWidth={2} aria-hidden="true" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search messages..."
                  aria-label="Search messages"
                  className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setView('rooms')}
                  title="Close search"
                  aria-label="Close search"
                  className="rounded-lg p-1 text-gray-400 hover:bg-gray-100"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto p-2">
                {search.trim().length === 0 ? (
                  <p className="mt-4 text-center text-[11px] text-gray-400">Type at least one character</p>
                ) : searchResults.length === 0 ? (
                  <p className="mt-4 text-center text-[11px] text-gray-400">No results found</p>
                ) : (
                  <div className="space-y-1">
                    {searchResults.map((message) => (
                      <button
                        key={message.id}
                        type="button"
                        onClick={() => chooseRoom(message.roomId)}
                        className="w-full rounded-lg bg-gray-50 p-2 text-left hover:bg-gray-100"
                      >
                        <p className="text-[10px] text-gray-400">
                          {message.author} · {message.at}
                        </p>
                        <p className="line-clamp-2 text-xs text-gray-700">{message.body}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : null}

          {view === 'departments' || view === 'direct' ? (
            <div className="absolute inset-0 z-20 flex flex-col bg-white">
              <div className="flex items-center justify-between border-b border-gray-100 p-2">
                <h3 className="text-xs font-semibold text-gray-700">
                  {view === 'departments' ? 'Departments' : 'Direct rooms'}
                </h3>
                <button
                  type="button"
                  onClick={() => setView('rooms')}
                  title="Close room list"
                  aria-label="Close room list"
                  className="rounded-lg p-1 text-gray-400 hover:bg-gray-100"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto p-2">
                <div className="space-y-0.5">
                  {messagingRooms
                    .filter((room) => (view === 'departments' ? room.kind === 'DEPARTMENT' : room.kind === 'DIRECT'))
                    .map((room) => (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => chooseRoom(room.id)}
                        className="flex w-full items-center gap-2 rounded-lg p-2 text-left hover:bg-gray-50"
                      >
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-blue-50 text-[10px] font-bold text-blue-600">
                          {room.initials}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-xs text-gray-700">{room.name}</span>
                        <span className="shrink-0 text-[9px] text-gray-400">{room.role}</span>
                      </button>
                    ))}
                </div>
              </div>
            </div>
          ) : null}

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-2 overflow-y-auto overflow-x-hidden p-3">
            <div className="flex items-center justify-center py-1">
              <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[9px] font-semibold text-gray-500">
                {MESSAGING_DATE}
              </span>
            </div>
            {roomMessages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              sendPreview()
            }}
            className="border-t border-gray-100 p-2"
          >
            <div className="flex items-center gap-1.5 rounded-lg bg-gray-50 px-2.5 py-1.5 focus-within:ring-1 focus-within:ring-blue-200">
              <button
                type="button"
                onClick={() => setHeld('Attachments are not included in the static preview.')}
                title="Attachments are outside the preview"
                aria-label="Attachments are outside the preview"
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <Paperclip className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </button>
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type a preview message..."
                aria-label="Preview message"
                className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                title="Hold preview message. Nothing is sent"
                aria-label="Hold preview message. Nothing is sent"
                className="rounded-lg bg-[#243062] p-1.5 text-white transition-opacity disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            <p aria-live="polite" className={cn('mt-1 min-h-[14px] text-[9px] text-amber-700', !held && 'invisible')}>
              {held || MESSAGING_HELD}
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
