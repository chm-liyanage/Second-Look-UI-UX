import { useState } from 'react'
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Pencil,
  Check,
  Copy,
  Globe,
  Users,
} from 'lucide-react'
import { SHIELD_GUARDS, VERIFIED_DIRECTORY } from '../data/scenarios'

const DIR_FILTERS = ['All', 'Banks', 'Gov', 'Helplines']

export default function ShieldVaultScreen({
  guards,
  onToggleGuard,
  safeWord,
  onUpdateSafeWord,
}) {
  const [wordVisible, setWordVisible] = useState(false)
  const [editingWord, setEditingWord] = useState(false)
  const [draftWord, setDraftWord] = useState(safeWord)
  const [dirFilter, setDirFilter] = useState('All')
  const [copiedId, setCopiedId] = useState(null)

  const enabledCount = SHIELD_GUARDS.filter((item) => guards[item.id]).length

  const handleSaveWord = (event) => {
    event.preventDefault()
    if (!draftWord.trim()) return
    onUpdateSafeWord(draftWord.trim().toUpperCase())
    setEditingWord(false)
    setWordVisible(true)
  }

  const handleCopyDomain = async (item) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(`https://${item.domain}`)
      }
    } catch {
    }
    setCopiedId(item.id)
    setTimeout(() => setCopiedId(null), 1800)
  }

  const visibleDirectory =
    dirFilter === 'All'
      ? VERIFIED_DIRECTORY
      : VERIFIED_DIRECTORY.filter((item) => item.category === dirFilter)

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div className="silver-card-sheen flex items-center justify-between rounded-2xl border border-[#262630] p-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#E4E4E7]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Proactive Defense
            </span>
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-[#FAFAFA]">
            Shield &amp; Safe Vault
          </h1>
          <p className="text-[11px] text-[#8E8E98]">
            {enabledCount} of {SHIELD_GUARDS.length} pause guards armed
          </p>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span className="font-mono text-lg font-semibold text-[#FAFAFA]">
            {Math.round((enabledCount / SHIELD_GUARDS.length) * 100)}%
          </span>
          <div className="flex gap-1">
            {SHIELD_GUARDS.map((item) => (
              <span
                key={item.id}
                className={`h-1.5 w-3.5 rounded-full transition ${
                  guards[item.id] ? 'bg-[#E4E4E7]' : 'bg-[#262630]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Pause Guard Switches
          </h2>
          <span className="font-mono text-[9.5px] text-[#71717A]">Saved locally</span>
        </div>

        <div className="divide-y divide-[#1D1D24] overflow-hidden rounded-2xl border border-[#22222B] bg-[#0F0F13]">
          {SHIELD_GUARDS.map((item) => {
            const isOn = Boolean(guards[item.id])
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 px-3.5 py-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#F4F4F5]">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-[11px] leading-snug text-[#8E8E98]">
                    {item.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  onClick={() => onToggleGuard(item.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition ${
                    isOn
                      ? 'border-[#FAFAFA] bg-[#E4E4E7]'
                      : 'border-[#32323E] bg-[#191920]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full transition ${
                      isOn
                        ? 'translate-x-5.5 bg-[#09090B]'
                        : 'translate-x-1 bg-[#71717A]'
                    }`}
                  />
                </button>
              </div>
            )
          })}
        </div>
      </section>

      <section className="space-y-2.5 rounded-2xl border border-[#282834] bg-[#111116] p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#E4E4E7]" />
            <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E4E4E7]">
              Family Code-Word
            </h2>
          </div>
          <span className="rounded-md border border-[#2B2B36] bg-[#17171F] px-1.5 py-0.5 font-mono text-[9px] text-[#A1A1AA]">
            ANTI-IMPERSONATION
          </span>
        </div>

        <p className="text-[11px] leading-relaxed text-[#A1A1AA]">
          If a friend or relative texts urgently asking for cash, ask for this shared word
          first to defeat hijacked WhatsApp accounts.
        </p>

        {editingWord ? (
          <form onSubmit={handleSaveWord} className="flex items-center gap-2">
            <input
              type="text"
              value={draftWord}
              onChange={(e) => setDraftWord(e.target.value)}
              maxLength={24}
              className="min-w-0 flex-1 rounded-xl border border-[#3E3E4B] bg-[#09090C] px-3 py-2 font-mono text-xs uppercase tracking-wider text-[#FAFAFA] focus:outline-none"
            />
            <button
              type="submit"
              className="silver-button inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Save</span>
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#23232D] bg-[#09090C] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 text-[#A1A1AA]" />
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FAFAFA]">
                {wordVisible ? safeWord : '••••••••••••'}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setWordVisible((prev) => !prev)}
                className="rounded-lg border border-[#262630] bg-[#14141A] p-1.5 text-[#A1A1AA] transition hover:text-white"
                aria-label="Toggle safe word visibility"
              >
                {wordVisible ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftWord(safeWord)
                  setEditingWord(true)
                }}
                className="rounded-lg border border-[#262630] bg-[#14141A] p-1.5 text-[#A1A1AA] transition hover:text-white"
                aria-label="Edit safe word"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-[#A1A1AA]" />
            <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Verified Official Portals
            </h2>
          </div>
          <span className="font-mono text-[9.5px] text-[#71717A]">Tap to copy</span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {DIR_FILTERS.map((cat) => {
            const active = dirFilter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setDirFilter(cat)}
                className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] transition ${
                  active
                    ? 'border-[#E4E4E7] bg-[#FAFAFA] font-semibold text-[#09090B]'
                    : 'border-[#24242D] bg-[#111116] text-[#A1A1AA] hover:text-white'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="space-y-1.5">
          {visibleDirectory.map((item) => {
            const isCopied = copiedId === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCopyDomain(item)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#202028] bg-[#0F0F13] px-3 py-2.5 text-left transition hover:border-[#363644] hover:bg-[#15151C]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#F4F4F5]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10.5px] text-[#34D399]">
                      {item.domain}
                    </span>
                  </div>
                  <p className="truncate text-[10.5px] text-[#8E8E98]">{item.note}</p>
                </div>

                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[9.5px] ${
                    isCopied
                      ? 'border-[#1E4D3B] bg-[#0F261D] text-[#34D399]'
                      : 'border-[#272731] bg-[#16161D] text-[#A1A1AA]'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>URL</span>
                    </>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
