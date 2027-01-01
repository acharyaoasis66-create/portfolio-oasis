import React, { useMemo, useState } from 'react';
import {
  Activity,
  Check,
  CheckCircle2,
  Dice5,
  Heart,
  MapPin,
  MessageSquare,
  Plus,
  Power,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface ProjectMiniPreviewProps {
  projectId: string;
}

const Shell: React.FC<{
  label: string;
  sublabel?: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
}> = ({ label, sublabel, rightSlot, children }) => (
  <div className="w-full h-full flex flex-col bg-[var(--bg)] text-[var(--text)] border-b border-[var(--border)] select-none">
    <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface-subtle)]/70 shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-1.5 h-1.5 bg-[var(--accent)] shrink-0" />
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--text)] truncate">
          {label}
        </span>
        {sublabel && (
          <span className="hidden sm:inline font-mono text-[10px] text-[var(--text-muted)] truncate">
            · {sublabel}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {rightSlot}
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)] px-1.5 py-0.5 border border-[var(--border)]">
          Sample Data
        </span>
      </div>
    </div>
    <div className="flex-1 overflow-y-auto p-4 sm:p-5">{children}</div>
  </div>
);

/* 1. Campusly — interactive student social feed, notes composer & quest RSVP */
const CampuslyPreview: React.FC = () => {
  const [tab, setTab] = useState<'feed' | 'quests' | 'notes'>('feed');
  const [noteInput, setNoteInput] = useState('');
  const [notes, setNotes] = useState([
    { id: 1, author: 'Aarav · CSE', text: 'OS notes uploaded in Study Room 3' },
    { id: 2, author: 'Meera · ECE', text: 'Coffee after DBMS lab?' },
  ]);
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Campus Robotics Club',
      handle: '@bmsit-bot',
      body: 'Open build night in Block B — soldering stations and ESP32 kits ready from 5 PM.',
      likes: 18,
      liked: false,
      rsvp: false,
    },
    {
      id: 2,
      author: 'Rohan K.',
      handle: '@rohan',
      body: 'Lost a black Casio fx-991EX near Seminar Hall 2. Ping via Campusly DM if spotted.',
      likes: 7,
      liked: false,
      rsvp: false,
    },
  ]);
  const [quests, setQuests] = useState([
    { id: 1, title: 'Share one clean lecture summary', pts: '+40 pts', done: true },
    { id: 2, title: 'RSVP to Friday Demo Jam', pts: '+25 pts', done: false },
    { id: 3, title: 'Reply to a freshers Q&A thread', pts: '+30 pts', done: false },
  ]);

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setNotes((prev) => [
      { id: Date.now(), author: 'You · Preview', text: noteInput.trim() },
      ...prev,
    ]);
    setNoteInput('');
  };

  return (
    <Shell
      label="Campusly Commons"
      sublabel="Interactive feed"
      rightSlot={
        <div className="flex border border-[var(--border)]">
          {(['feed', 'notes', 'quests'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider cursor-pointer transition-colors ${
                tab === t
                  ? 'bg-[var(--text)] text-[var(--bg)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      }
    >
      {tab === 'feed' && (
        <div className="space-y-3">
          {posts.map((p) => (
            <div
              key={p.id}
              className="p-3.5 border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="text-xs font-semibold text-[var(--text)]">
                  {p.author}{' '}
                  <span className="font-mono font-normal text-[10px] text-[var(--text-muted)]">
                    {p.handle}
                  </span>
                </div>
                {p.id === 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setPosts((prev) =>
                        prev.map((x) => (x.id === p.id ? { ...x, rsvp: !x.rsvp } : x))
                      )
                    }
                    className={`px-2 py-0.5 font-mono text-[9px] uppercase border cursor-pointer transition-colors ${
                      p.rsvp
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                        : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--text)]'
                    }`}
                  >
                    {p.rsvp ? 'Going ✓' : 'RSVP'}
                  </button>
                )}
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{p.body}</p>
              <div className="mt-2.5 flex items-center gap-4 text-[11px] font-mono text-[var(--text-muted)]">
                <button
                  type="button"
                  onClick={() =>
                    setPosts((prev) =>
                      prev.map((x) =>
                        x.id === p.id
                          ? { ...x, liked: !x.liked, likes: x.liked ? x.likes - 1 : x.likes + 1 }
                          : x
                      )
                    )
                  }
                  className={`inline-flex items-center gap-1 cursor-pointer transition-colors ${
                    p.liked ? 'text-[var(--accent)]' : 'hover:text-[var(--text)]'
                  }`}
                >
                  <Heart className={`w-3 h-3 ${p.liked ? 'fill-current' : ''}`} />
                  {p.likes}
                </button>
                <span className="inline-flex items-center gap-1">
                  <MessageSquare className="w-3 h-3" />
                  Reply
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'notes' && (
        <div className="space-y-3">
          <form onSubmit={addNote} className="flex gap-2">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Drop a 24h campus status note…"
              className="flex-1 px-3 py-1.5 text-xs border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-[var(--text)] text-[var(--bg)] font-mono text-[10px] uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
            >
              <Send className="w-3 h-3" />
              Post
            </button>
          </form>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {notes.map((n) => (
              <div key={n.id} className="p-3 border border-[var(--border)] bg-[var(--surface)]">
                <p className="font-mono text-[10px] text-[var(--accent)]">{n.author}</p>
                <p className="mt-1 text-xs text-[var(--text)]">{n.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'quests' && (
        <div className="space-y-2">
          {quests.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() =>
                setQuests((prev) =>
                  prev.map((x) => (x.id === q.id ? { ...x, done: !x.done } : x))
                )
              }
              className="w-full text-left flex items-center justify-between gap-3 p-3 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text)] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 text-xs">
                <span
                  className={`w-4 h-4 border flex items-center justify-center ${
                    q.done
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-strong)]'
                  }`}
                >
                  {q.done && <Check className="w-3 h-3" />}
                </span>
                <span className={q.done ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text)]'}>
                  {q.title}
                </span>
              </span>
              <span className="font-mono text-[10px] text-[var(--accent)]">{q.pts}</span>
            </button>
          ))}
        </div>
      )}
    </Shell>
  );
};

/* 2. What Did I Miss? — local chat catch-up distiller with evidence links */
const WhatDidIMissPreview: React.FC = () => {
  const threads = {
    hackathon: {
      name: 'Hackathon Squad (34 unread)',
      lines: [
        { id: 'L1', who: 'Dev', text: 'Let’s switch from slides to a live local demo for tomorrow’s pitch.' },
        { id: 'L2', who: 'Nisha', text: '@Oasis can you wire the evidence highlight links by 8 PM tonight?' },
        { id: 'L3', who: 'Arjun', text: 'Final deck PDF upload closes Friday at 9:00 AM sharp.' },
      ],
      summary: [
        { kind: 'Decision', text: 'Use a live local demo instead of slides during pitch.', cite: 'L1' },
        { kind: 'Action Item', text: 'Wire evidence highlight links before 8 PM.', cite: 'L2' },
        { kind: 'Deadline', text: 'Deck PDF submission closes Friday 9:00 AM.', cite: 'L3' },
      ],
    },
    study: {
      name: 'DBMS Lab Group (19 unread)',
      lines: [
        { id: 'L1', who: 'Kabir', text: 'Lab moved from Room 204 to Computing Lab 3 this week.' },
        { id: 'L2', who: 'Sana', text: 'Bring ER diagram printout for normalization sign-off.' },
        { id: 'L3', who: 'Dev', text: 'Viva questions will focus on 3NF and indexing.' },
      ],
      summary: [
        { kind: 'Update', text: 'Session relocated to Computing Lab 3.', cite: 'L1' },
        { kind: 'Action Item', text: 'Bring printed ER diagram for sign-off.', cite: 'L2' },
        { kind: 'Focus', text: 'Review 3NF and indexing before viva.', cite: 'L3' },
      ],
    },
  };

  const [selected, setSelected] = useState<'hackathon' | 'study'>('hackathon');
  const [distilled, setDistilled] = useState(true);
  const [activeCite, setActiveCite] = useState<string | null>('L2');
  const current = threads[selected];

  return (
    <Shell
      label="What Did I Miss?"
      sublabel="Local-first parser"
      rightSlot={
        <div className="flex border border-[var(--border)]">
          {(['hackathon', 'study'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setSelected(k);
                setActiveCite('L1');
                setDistilled(true);
              }}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase cursor-pointer ${
                selected === k
                  ? 'bg-[var(--text)] text-[var(--bg)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
              {current.name}
            </span>
            <button
              type="button"
              onClick={() => setDistilled((d) => !d)}
              className="inline-flex items-center gap-1 font-mono text-[9px] uppercase text-[var(--accent)] hover:underline cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              {distilled ? 'Re-run' : 'Distill'}
            </button>
          </div>
          {current.lines.map((l) => (
            <div
              key={l.id}
              onClick={() => setActiveCite(l.id)}
              className={`p-2.5 border text-xs cursor-pointer transition-colors ${
                activeCite === l.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border)] bg-[var(--surface)]'
              }`}
            >
              <span className="font-mono text-[10px] text-[var(--accent)] mr-1.5">[{l.id}]</span>
              <span className="font-semibold text-[var(--text)]">{l.who}:</span>{' '}
              <span className="text-[var(--text-secondary)]">{l.text}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <span className="font-mono text-[10px] uppercase text-[var(--text-muted)] block">
            Evidence-linked brief (local)
          </span>
          {distilled &&
            current.summary.map((s) => (
              <button
                key={s.cite}
                type="button"
                onClick={() => setActiveCite(s.cite)}
                className={`w-full text-left p-2.5 border transition-colors cursor-pointer ${
                  activeCite === s.cite
                    ? 'border-[var(--accent)] bg-[var(--surface)]'
                    : 'border-[var(--border)] bg-[var(--surface)]/70 hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--accent)]">
                    {s.kind}
                  </span>
                  <span className="font-mono text-[9px] text-[var(--text-muted)]">
                    cite {s.cite} ↗
                  </span>
                </div>
                <p className="text-xs text-[var(--text)]">{s.text}</p>
              </button>
            ))}
        </div>
      </div>
    </Shell>
  );
};

/* 3. Polymath OS — habit streak matrix + focus blocks */
const PolymathPreview: React.FC = () => {
  const [days, setDays] = useState<boolean[]>(() =>
    Array.from({ length: 21 }, (_, i) => i < 14 && i !== 6 && i !== 11)
  );
  const [blocks, setBlocks] = useState([
    { id: 1, time: '06:30', task: 'DSA · Graph traversal drills', done: true },
    { id: 2, time: '09:00', task: 'Build Campusly API endpoint', done: false },
    { id: 3, time: '18:30', task: 'Read 20 pages systems design', done: false },
  ]);

  const completed = days.filter(Boolean).length;
  const pct = Math.round((completed / days.length) * 100);

  return (
    <Shell label="Polymath OS" sublabel="21-day sprint & planner">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
              Consistency Grid
            </span>
            <span className="font-mono text-xs text-[var(--accent)]">{pct}%</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {days.map((on, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Toggle day ${idx + 1}`}
                onClick={() =>
                  setDays((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                }
                className={`aspect-square border font-mono text-[9px] transition-colors cursor-pointer ${
                  on
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text)]'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          <div className="mt-3 h-1.5 w-full bg-[var(--surface-subtle)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-1.5 font-mono text-[10px] text-[var(--text-muted)]">
            Click any day cell to toggle progress
          </p>
        </div>

        <div className="space-y-2">
          <span className="font-mono text-[10px] uppercase text-[var(--text-muted)] block">
            Smart Planner · Today
          </span>
          {blocks.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() =>
                setBlocks((prev) =>
                  prev.map((x) => (x.id === b.id ? { ...x, done: !x.done } : x))
                )
              }
              className="w-full text-left flex items-center gap-3 p-2.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text)] cursor-pointer transition-colors"
            >
              <span className="font-mono text-[10px] text-[var(--accent)] shrink-0">
                {b.time}
              </span>
              <span
                className={`text-xs flex-1 ${
                  b.done ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text)]'
                }`}
              >
                {b.task}
              </span>
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  b.done ? 'text-[var(--accent)]' : 'text-[var(--border-strong)]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </Shell>
  );
};

/* 4. Lincoln DCR / FieldForce — rep GPS log + manager verification */
const LincolnPreview: React.FC = () => {
  const [role, setRole] = useState<'rep' | 'manager'>('rep');
  const [clinic, setClinic] = useState('');
  const [visits, setVisits] = useState([
    {
      id: 1,
      place: 'Apex Care Pharmacy',
      coords: '13.1338° N, 77.5681° E',
      time: '10:15 AM',
      verified: true,
    },
    {
      id: 2,
      place: 'Northside Medico',
      coords: '13.1294° N, 77.5719° E',
      time: '11:42 AM',
      verified: false,
    },
  ]);

  const addVisit = (e: React.FormEvent) => {
    e.preventDefault();
    const label = clinic.trim() || 'Metro Health Clinic';
    setVisits((prev) => [
      {
        id: Date.now(),
        place: label,
        coords: `13.1${20 + Math.floor(Math.random() * 60)}° N, 77.5${50 + Math.floor(Math.random() * 40)}° E`,
        time: 'Just now',
        verified: false,
      },
      ...prev,
    ]);
    setClinic('');
  };

  return (
    <Shell
      label="Lincoln DCR / FieldForce"
      rightSlot={
        <div className="flex border border-[var(--border)]">
          {(['rep', 'manager'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase cursor-pointer ${
                role === r
                  ? 'bg-[var(--text)] text-[var(--bg)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      }
    >
      {role === 'rep' && (
        <form onSubmit={addVisit} className="flex gap-2 mb-3">
          <input
            type="text"
            value={clinic}
            onChange={(e) => setClinic(e.target.value)}
            placeholder="Clinic or pharmacy name…"
            className="flex-1 px-3 py-1.5 text-xs border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--accent)] text-[var(--accent-ink)] font-mono text-[10px] uppercase tracking-wider cursor-pointer hover:opacity-90"
          >
            <MapPin className="w-3 h-3" />
            Stamp GPS
          </button>
        </form>
      )}

      <div className="space-y-2">
        {visits.map((v) => (
          <div
            key={v.id}
            className="flex items-center justify-between gap-3 p-3 border border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[var(--text)] truncate">{v.place}</p>
              <p className="font-mono text-[10px] text-[var(--text-muted)] mt-0.5">
                {v.coords} · {v.time}
              </p>
            </div>
            {role === 'manager' ? (
              <button
                type="button"
                onClick={() =>
                  setVisits((prev) =>
                    prev.map((x) => (x.id === v.id ? { ...x, verified: !x.verified } : x))
                  )
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[9px] uppercase border cursor-pointer shrink-0 transition-colors ${
                  v.verified
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--text)]'
                }`}
              >
                <ShieldCheck className="w-3 h-3" />
                {v.verified ? 'Verified' : 'Approve'}
              </button>
            ) : (
              <span
                className={`font-mono text-[9px] uppercase shrink-0 ${
                  v.verified ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                }`}
              >
                {v.verified ? 'Verified' : 'Pending'}
              </span>
            )}
          </div>
        ))}
      </div>
    </Shell>
  );
};

/* 5. Syntax — Union Royale play-money mini table */
const SyntaxPreview: React.FC = () => {
  const [chips, setChips] = useState(1000);
  const [dice, setDice] = useState<[number, number]>([4, 6]);
  const [roulette, setRoulette] = useState<{ num: number; color: 'Pine' | 'Obsidian' | 'Crimson' } | null>({
    num: 17,
    color: 'Obsidian',
  });
  const [msg, setMsg] = useState('Play-money fest table — roll or spin.');

  const rollDice = () => {
    const a = 1 + Math.floor(Math.random() * 6);
    const b = 1 + Math.floor(Math.random() * 6);
    setDice([a, b]);
    const total = a + b;
    if (total >= 8) {
      setChips((c) => c + 100);
      setMsg(`Rolled ${a} + ${b} = ${total} · House pays +100 chips.`);
    } else {
      setChips((c) => Math.max(0, c - 50));
      setMsg(`Rolled ${a} + ${b} = ${total} · Under 8 (-50 chips).`);
    }
  };

  const spinWheel = () => {
    const n = Math.floor(Math.random() * 37);
    const color: 'Pine' | 'Obsidian' | 'Crimson' =
      n === 0 ? 'Pine' : n % 2 === 0 ? 'Obsidian' : 'Crimson';
    setRoulette({ num: n, color });
    if (n === 0 || color === 'Crimson') {
      setChips((c) => c + (n === 0 ? 300 : 75));
      setMsg(`Landed on ${n} (${color}) · Win!`);
    } else {
      setChips((c) => Math.max(0, c - 50));
      setMsg(`Landed on ${n} (${color}) · Try another spin.`);
    }
  };

  return (
    <Shell
      label="Syntax · Union Royale"
      sublabel="Play-money mini-table"
      rightSlot={
        <span className="font-mono text-[10px] text-[var(--accent)]">
          {chips.toLocaleString()} chips
        </span>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 border border-[var(--border)] bg-[var(--surface)] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
              Crimson Dice
            </span>
            <Dice5 className="w-4 h-4 text-[var(--accent)]" />
          </div>
          <div className="flex items-center gap-3">
            {dice.map((d, i) => (
              <div
                key={i}
                className="w-12 h-12 border border-[var(--border-strong)] bg-[var(--bg)] flex items-center justify-center font-display text-2xl font-bold text-[var(--text)]"
              >
                {d}
              </div>
            ))}
            <span className="font-mono text-xs text-[var(--text-muted)]">
              = {dice[0] + dice[1]}
            </span>
          </div>
          <button
            type="button"
            onClick={rollDice}
            className="w-full py-2 bg-[var(--text)] text-[var(--bg)] font-mono text-[10px] uppercase tracking-wider cursor-pointer hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
          >
            Roll Dice (8+ wins)
          </button>
        </div>

        <div className="p-4 border border-[var(--border)] bg-[var(--surface)] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
              Royale Wheel
            </span>
            <RotateCcw className="w-3.5 h-3.5 text-[var(--accent)]" />
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-[var(--text)]">
              {roulette?.num ?? 0}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
              {roulette?.color}
            </span>
          </div>
          <button
            type="button"
            onClick={spinWheel}
            className="w-full py-2 border border-[var(--border-strong)] text-[var(--text)] font-mono text-[10px] uppercase tracking-wider cursor-pointer hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            Spin Roulette
          </button>
        </div>
      </div>
      <p className="mt-3 font-mono text-[10px] text-[var(--text-muted)]">{msg}</p>
    </Shell>
  );
};

/* 6. SkillGhar — interactive PCM explorer (projectile arc + chemistry + math) */
const SkillGharPreview: React.FC = () => {
  const [subject, setSubject] = useState<'physics' | 'chemistry' | 'math'>('physics');
  const [angle, setAngle] = useState(45);
  const rad = (angle * Math.PI) / 180;
  const v0 = 20;
  const g = 9.8;
  const range = (v0 * v0 * Math.sin(2 * rad)) / g;
  const peak = (v0 * v0 * Math.pow(Math.sin(rad), 2)) / (2 * g);

  const path = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 24; i++) {
      const xNorm = (i / 24) * (range / 41);
      const t = (i / 24) * ((2 * v0 * Math.sin(rad)) / g);
      const y = v0 * Math.sin(rad) * t - 0.5 * g * t * t;
      const svgX = 16 + xNorm * 268;
      const svgY = 92 - (y / 21) * 74;
      pts.push(`${i === 0 ? 'M' : 'L'}${svgX.toFixed(1)},${svgY.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [range, rad]);

  const molecules = {
    H2O: { shape: 'Bent (104.5°)', desc: 'Two lone pairs compress the H–O–H bond angle.' },
    CO2: { shape: 'Linear (180°)', desc: 'Symmetric double bonds cancel dipole moments.' },
    CH4: { shape: 'Tetrahedral (109.5°)', desc: 'Equal repulsion across four C–H bonding pairs.' },
  };
  const [mol, setMol] = useState<'H2O' | 'CO2' | 'CH4'>('H2O');

  return (
    <Shell
      label="SkillGhar · PCM Lab"
      rightSlot={
        <div className="flex border border-[var(--border)]">
          {(['physics', 'chemistry', 'math'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase cursor-pointer ${
                subject === s
                  ? 'bg-[var(--text)] text-[var(--bg)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      }
    >
      {subject === 'physics' && (
        <div className="space-y-3">
          <div className="border border-[var(--border)] bg-[var(--surface)] p-2">
            <svg viewBox="0 0 300 105" className="w-full h-24">
              <line x1="16" y1="92" x2="288" y2="92" stroke="var(--border-strong)" strokeWidth="1" />
              <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2" />
            </svg>
          </div>
          <div className="flex items-center gap-4">
            <label className="font-mono text-[10px] uppercase text-[var(--text-muted)] shrink-0">
              Angle: <span className="text-[var(--accent)]">{angle}°</span>
            </label>
            <input
              type="range"
              min={15}
              max={80}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="flex-1 accent-[var(--accent)]"
            />
          </div>
          <div className="flex gap-6 font-mono text-[11px] text-[var(--text-secondary)]">
            <span>Range: <strong className="text-[var(--text)]">{range.toFixed(1)} m</strong></span>
            <span>Peak: <strong className="text-[var(--text)]">{peak.toFixed(1)} m</strong></span>
          </div>
        </div>
      )}

      {subject === 'chemistry' && (
        <div className="space-y-3">
          <div className="flex gap-2">
            {(['H2O', 'CO2', 'CH4'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMol(m)}
                className={`px-3 py-1.5 border font-mono text-xs cursor-pointer transition-colors ${
                  mol === m
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] text-[var(--text-secondary)]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="p-4 border border-[var(--border)] bg-[var(--surface)]">
            <p className="font-display text-lg font-semibold text-[var(--text)]">
              {mol} · {molecules[mol].shape}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{molecules[mol].desc}</p>
          </div>
        </div>
      )}

      {subject === 'math' && (
        <div className="p-4 border border-[var(--border)] bg-[var(--surface)] space-y-2">
          <p className="font-mono text-[10px] uppercase text-[var(--accent)]">
            Calculus Quick Check
          </p>
          <p className="font-display text-lg text-[var(--text)]">
            d/dx ( sin²x ) = 2 sin(x) cos(x) = sin(2x)
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            Chain rule breakdown mapped step-by-step for Grade 11/12 revision paths.
          </p>
        </div>
      )}
    </Shell>
  );
};

/* 7. Shikshya NEB — interactive Grade 11/12 revision tracker */
const ShikshyaPreview: React.FC = () => {
  const [grade, setGrade] = useState<'11' | '12'>('12');
  const [checked, setChecked] = useState<Record<string, boolean>>({
    '12-1': true,
    '12-2': true,
    '11-1': true,
  });

  const chapters = {
    '12': [
      { id: '12-1', title: 'Modern Physics · Photoelectric Effect', est: '40 min' },
      { id: '12-2', title: 'Organic Chemistry · Haloalkanes', est: '55 min' },
      { id: '12-3', title: 'Calculus · Differential Equations', est: '45 min' },
    ],
    '11': [
      { id: '11-1', title: 'Mechanics · Projectile & Kinematics', est: '35 min' },
      { id: '11-2', title: 'Physical Chemistry · Equilibrium', est: '50 min' },
      { id: '11-3', title: 'Algebra · Permutations & Combinations', est: '40 min' },
    ],
  }[grade];

  const doneCount = chapters.filter((c) => checked[c.id]).length;
  const pct = Math.round((doneCount / chapters.length) * 100);

  return (
    <Shell
      label="Shikshya NEB"
      sublabel="Curriculum checklist"
      rightSlot={
        <div className="flex border border-[var(--border)]">
          {(['11', '12'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrade(g)}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase cursor-pointer ${
                grade === g
                  ? 'bg-[var(--text)] text-[var(--bg)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Grade {g}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
          Unit Revision Progress
        </span>
        <span className="font-mono text-xs text-[var(--accent)]">
          {doneCount}/{chapters.length} ({pct}%)
        </span>
      </div>
      <div className="h-1.5 w-full bg-[var(--surface-subtle)] mb-4 overflow-hidden">
        <div
          className="h-full bg-[var(--accent)] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="space-y-2">
        {chapters.map((ch) => {
          const isDone = Boolean(checked[ch.id]);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChecked((prev) => ({ ...prev, [ch.id]: !prev[ch.id] }))}
              className="w-full text-left flex items-center justify-between gap-3 p-3 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text)] cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 text-xs">
                <span
                  className={`w-4 h-4 border flex items-center justify-center ${
                    isDone
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-strong)]'
                  }`}
                >
                  {isDone && <Check className="w-3 h-3" />}
                </span>
                <span className={isDone ? 'text-[var(--text-muted)] line-through' : 'text-[var(--text)]'}>
                  {ch.title}
                </span>
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">{ch.est}</span>
            </button>
          );
        })}
      </div>
    </Shell>
  );
};

/* 8. AI-Guided Surgical Robots — conceptual scan ROI inspector */
const SurgicalPreview: React.FC = () => {
  const [overlay, setOverlay] = useState(true);
  const [contrast, setContrast] = useState(65);

  return (
    <Shell label="Surgical Imaging Concept" sublabel="Academic demo">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-7 relative border border-[var(--border-strong)] bg-[#080d0c] p-3 overflow-hidden">
          <svg
            viewBox="0 0 240 130"
            className="w-full h-32"
            style={{ opacity: 0.45 + contrast / 180 }}
          >
            <g stroke="rgba(237,240,236,0.08)" strokeWidth="0.6">
              {[32, 64, 96].map((y) => (
                <line key={y} x1="0" y1={y} x2="240" y2={y} />
              ))}
              {[60, 120, 180].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="130" />
              ))}
            </g>
            <ellipse cx="120" cy="65" rx="58" ry="42" fill="#182320" stroke="rgba(237,240,236,0.28)" strokeWidth="1.2" />
            <ellipse cx="108" cy="58" rx="18" ry="12" fill="#23322e" />
            <circle cx="136" cy="70" r="14" fill="#2a3a35" />
            {overlay && (
              <>
                <circle
                  cx="136"
                  cy="70"
                  r="18"
                  fill="none"
                  stroke="#54c7a4"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                />
                <line x1="136" y1="42" x2="136" y2="98" stroke="#54c7a4" strokeWidth="0.8" opacity="0.7" />
                <line x1="108" y1="70" x2="164" y2="70" stroke="#54c7a4" strokeWidth="0.8" opacity="0.7" />
              </>
            )}
          </svg>
        </div>

        <div className="sm:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
              ROI Overlay
            </span>
            <button
              type="button"
              onClick={() => setOverlay((o) => !o)}
              className={`px-2.5 py-1 font-mono text-[9px] uppercase border cursor-pointer ${
                overlay
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-strong)] text-[var(--text-muted)]'
              }`}
            >
              {overlay ? 'On' : 'Off'}
            </button>
          </div>
          <div>
            <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)] mb-1">
              <span>Window Contrast</span>
              <span>{contrast}%</span>
            </div>
            <input
              type="range"
              min={20}
              max={100}
              value={contrast}
              onChange={(e) => setContrast(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>
          <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
            Conceptual illustration only — demonstrates alignment overlay concepts studied in academic coursework.
          </p>
        </div>
      </div>
    </Shell>
  );
};

/* 9. Automatic Switchboard — interactive 4-channel relay & load-shedder */
const SwitchboardPreview: React.FC = () => {
  const [autoShed, setAutoShed] = useState(true);
  const [channels, setChannels] = useState([
    { id: 1, name: 'Lab Lighting', watts: 180, on: true },
    { id: 2, name: 'Cooling Fans', watts: 260, on: true },
    { id: 3, name: 'Bench Supply', watts: 420, on: true },
    { id: 4, name: 'Auxiliary Heater', watts: 520, on: false },
  ]);

  const MAX_WATTS = 1000;
  const total = channels.reduce((sum, c) => sum + (c.on ? c.watts : 0), 0);

  const toggle = (id: number) => {
    setChannels((prev) => {
      let next = prev.map((c) => (c.id === id ? { ...c, on: !c.on } : c));
      if (autoShed) {
        let sum = next.reduce((s, c) => s + (c.on ? c.watts : 0), 0);
        if (sum > MAX_WATTS) {
          next = next.map((c) => {
            if (c.id !== id && c.on && sum > MAX_WATTS) {
              sum -= c.watts;
              return { ...c, on: false };
            }
            return c;
          });
        }
      }
      return next;
    });
  };

  return (
    <Shell
      label="Automatic Switchboard"
      rightSlot={
        <button
          type="button"
          onClick={() => setAutoShed((a) => !a)}
          className={`px-2 py-0.5 font-mono text-[9px] uppercase border cursor-pointer ${
            autoShed
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'border-[var(--border)] text-[var(--text-muted)]'
          }`}
        >
          Auto-Shed {autoShed ? 'ON' : 'OFF'}
        </button>
      }
    >
      <div className="mb-3">
        <div className="flex items-center justify-between font-mono text-[10px] mb-1">
          <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
            <Activity className="w-3 h-3" /> Simulated Load
          </span>
          <span className={total > MAX_WATTS ? 'text-red-400' : 'text-[var(--accent)]'}>
            {total} W / {MAX_WATTS} W
          </span>
        </div>
        <div className="h-2 w-full bg-[var(--surface-subtle)] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              total > MAX_WATTS ? 'bg-red-400' : 'bg-[var(--accent)]'
            }`}
            style={{ width: `${Math.min(100, (total / MAX_WATTS) * 100)}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {channels.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => toggle(ch.id)}
            className={`flex items-center justify-between p-3 border text-left transition-colors cursor-pointer ${
              ch.on
                ? 'border-[var(--accent)] bg-[var(--surface)]'
                : 'border-[var(--border)] bg-[var(--surface)]/50'
            }`}
          >
            <div>
              <p className="text-xs font-medium text-[var(--text)]">{ch.name}</p>
              <p className="font-mono text-[10px] text-[var(--text-muted)]">{ch.watts} W</p>
            </div>
            <Power
              className={`w-4 h-4 ${
                ch.on ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
              }`}
            />
          </button>
        ))}
      </div>
    </Shell>
  );
};

/* 10. Quant-A-Maze 3.0 — simulated parameter comparison curve */
const QuantPreview: React.FC = () => {
  const [windowLen, setWindowLen] = useState<5 | 10 | 20>(10);
  const series = {
    5: 'M12,92 L50,80 L90,88 L130,54 L170,64 L210,36 L250,42 L288,18',
    10: 'M12,92 L50,82 L90,70 L130,60 L170,48 L210,38 L250,30 L288,24',
    20: 'M12,92 L50,84 L90,76 L130,69 L170,60 L210,54 L250,44 L288,38',
  }[windowLen];

  const stats = {
    5: { returnPct: '+14.2%', drawdown: '-8.1%' },
    10: { returnPct: '+11.8%', drawdown: '-4.2%' },
    20: { returnPct: '+8.4%', drawdown: '-2.6%' },
  }[windowLen];

  return (
    <Shell
      label="Quant-A-Maze 3.0"
      sublabel="Conceptual model"
      rightSlot={
        <div className="flex border border-[var(--border)]">
          {([5, 10, 20] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWindowLen(w)}
              className={`px-2 py-0.5 font-mono text-[9px] cursor-pointer ${
                windowLen === w
                  ? 'bg-[var(--text)] text-[var(--bg)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              W={w}
            </button>
          ))}
        </div>
      }
    >
      <div className="border border-[var(--border)] bg-[var(--surface)] p-3">
        <svg viewBox="0 0 300 105" className="w-full h-24">
          <path
            d="M12,92 L50,88 L90,82 L130,78 L170,74 L210,68 L250,62 L288,58"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.6"
          />
          <path d={series} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px]">
        <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
          <TrendingUp className="w-3.5 h-3.5 text-[var(--accent)]" />
          Simulated: <strong className="text-[var(--text)]">{stats.returnPct}</strong>
        </span>
        <span className="text-[var(--text-secondary)]">
          Max Drawdown: <strong className="text-[var(--text)]">{stats.drawdown}</strong>
        </span>
        <span className="text-[10px] text-[var(--text-muted)]">Dashed = Baseline</span>
      </div>
    </Shell>
  );
};

export const ProjectMiniPreview: React.FC<ProjectMiniPreviewProps> = ({ projectId }) => {
  switch (projectId) {
    case 'campusly':
      return <CampuslyPreview />;
    case 'what-did-i-miss':
      return <WhatDidIMissPreview />;
    case 'polymath-os':
      return <PolymathPreview />;
    case 'lincoln-dcr':
      return <LincolnPreview />;
    case 'syntax':
      return <SyntaxPreview />;
    case 'skillghar':
      return <SkillGharPreview />;
    case 'shikshya-neb':
      return <ShikshyaPreview />;
    case 'surgical-robotics':
      return <SurgicalPreview />;
    case 'automatic-switchboard':
      return <SwitchboardPreview />;
    case 'quant-a-maze':
      return <QuantPreview />;
    default:
      return (
        <Shell label="Interactive Preview">
          <p className="text-xs text-[var(--text-muted)] flex items-center gap-2">
            <Plus className="w-3.5 h-3.5" /> Demo preview coming soon.
          </p>
        </Shell>
      );
  }
};
