import { useState } from 'react'
import {
  Check,
  X,
  ArrowRight,
  RotateCcw,
  FileWarning,
  Link2,
  Radio,
  Smartphone,
  MessageCircle,
  AtSign,
} from 'lucide-react'
import { DRILL_ROUNDS } from '../data/scenarios'

function ChannelBadge({ appType }) {
  if (appType === 'WhatsApp') {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-[#1E3B2F] bg-[#0D1E17] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#6EE7B7]">
        <MessageCircle className="h-2.5 w-2.5" />
        <span>WhatsApp</span>
      </span>
    )
  }
  if (appType === 'Instagram DM') {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-[#2E2E3A] bg-[#16161E] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#D4D4D8]">
        <AtSign className="h-2.5 w-2.5" />
        <span>Instagram DM</span>
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-[#2B2B36] bg-[#14141B] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#A1A1AA]">
      <Smartphone className="h-2.5 w-2.5" />
      <span>SMS</span>
    </span>
  )
}

export default function DrillScreen({
  bestScore,
  onCompleteDrill,
  onOpenAlerts,
}) {
  const [roundIndex, setRoundIndex] = useState(0)
  const [pickedByRound, setPickedByRound] = useState({})
  const [completed, setCompleted] = useState(false)

  const round = DRILL_ROUNDS[roundIndex]
  const pickedId = pickedByRound[round.id] || null
  const pickedBubble = round.bubbles.find((b) => b.id === pickedId) || null
  const isAnswered = Boolean(pickedBubble)

  const totalCorrect = DRILL_ROUNDS.reduce((count, r) => {
    const pick = pickedByRound[r.id]
    const match = r.bubbles.find((b) => b.id === pick && b.isHook)
    return count + (match ? 1 : 0)
  }, 0)

  const handleSelectBubble = (bubbleId) => {
    if (isAnswered) return
    setPickedByRound((prev) => ({ ...prev, [round.id]: bubbleId }))
  }

  const handleNext = () => {
    if (roundIndex < DRILL_ROUNDS.length - 1) {
      setRoundIndex((prev) => prev + 1)
    } else {
      setCompleted(true)
      if (onCompleteDrill) {
        onCompleteDrill(totalCorrect)
      }
    }
  }

  const handleRestart = () => {
    setRoundIndex(0)
    setPickedByRound({})
    setCompleted(false)
  }

  if (completed) {
    const verdictCopy =
      totalCorrect === DRILL_ROUNDS.length
        ? 'You spotted every trap on the first look — lookalike URLs, malicious .apk files, and card CVV theft.'
        : totalCorrect >= 2
          ? 'Strong instincts. Review the missed thread below so the subtle tell sticks next time.'
          : 'Scams hide behind routine wording. Run the 3 threads once more to lock in the visual tells.'

    return (
      <div className="space-y-4 px-4 py-4 pb-6">
        <div className="silver-card-sheen space-y-3 rounded-2xl border border-[#2A2A35] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
              Drill Debrief
            </span>
            <span className="rounded-full border border-[#2E2E3A] bg-[#14141A] px-2.5 py-0.5 font-mono text-[10px] text-[#E4E4E7]">
              Best: {Math.max(bestScore, totalCorrect)}/{DRILL_ROUNDS.length}
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-mono text-4xl font-semibold tracking-tight text-[#FAFAFA]">
              {totalCorrect}
            </span>
            <span className="font-mono text-sm text-[#71717A]">
              / {DRILL_ROUNDS.length} hooks caught
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#A1A1AA]">{verdictCopy}</p>
        </div>

        <section className="space-y-2">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Thread Breakdown
          </h2>

          <div className="space-y-2">
            {DRILL_ROUNDS.map((item) => {
              const userPickId = pickedByRound[item.id]
              const hookBubble = item.bubbles.find((b) => b.isHook)
              const gotRight = userPickId === hookBubble?.id
              const hookLabel =
                hookBubble?.kind === 'link'
                  ? hookBubble.url
                  : hookBubble?.kind === 'attachment'
                    ? hookBubble.fileName
                    : 'Card CVV & expiry request'

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#22222B] bg-[#0F0F13] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          gotRight
                            ? 'border-[#1E4D3B] bg-[#0F261D] text-[#34D399]'
                            : 'border-[#522129] bg-[#241114] text-[#F87171]'
                        }`}
                      >
                        {gotRight ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <X className="h-3 w-3" />
                        )}
                      </span>
                      <span className="text-xs font-semibold text-[#FAFAFA]">
                        {item.contactName}
                      </span>
                    </div>
                    <ChannelBadge appType={item.appType} />
                  </div>

                  <div className="mt-2 rounded-lg border border-[#1E1E26] bg-[#09090C] px-2.5 py-1.5 font-mono text-[10.5px] text-[#D4D4D8]">
                    Trap: {hookLabel}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={handleRestart}
            className="silver-button flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition active:scale-[0.98]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Run Drill Again</span>
          </button>

          <button
            type="button"
            onClick={onOpenAlerts}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#26262E] bg-[#121216] px-4 py-2.5 text-xs font-medium text-[#D4D4D8] transition hover:border-[#3F3F4A] hover:text-white"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>Check Active Threats on Radar</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div className="flex items-end justify-between gap-2">
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
            Thread Simulator
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
            Spot the Hook
          </h1>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="rounded-lg border border-[#24242D] bg-[#111116] px-2 py-1 font-mono text-[10px] text-[#E4E4E7]">
            0{round.roundNumber}/0{DRILL_ROUNDS.length}
          </span>
          <span className="rounded-lg border border-[#24242D] bg-[#111116] px-2 py-1 font-mono text-[10px] text-[#A1A1AA]">
            {bestScore > 0 ? `Best ${bestScore}/${DRILL_ROUNDS.length}` : `Score ${totalCorrect}`}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {DRILL_ROUNDS.map((item, idx) => {
          const pastPick = pickedByRound[item.id]
          const hook = item.bubbles.find((b) => b.isHook)
          let barClass = 'bg-[#1D1D24]'
          if (pastPick) {
            barClass = pastPick === hook?.id ? 'bg-[#34D399]' : 'bg-[#F87171]'
          } else if (idx === roundIndex) {
            barClass = 'bg-[#E4E4E7]'
          }
          return (
            <div
              key={item.id}
              className={`h-1 rounded-full transition-all ${barClass}`}
            />
          )
        })}
      </div>

      <p className="text-xs leading-relaxed text-[#A1A1AA]">{round.prompt}</p>

      <section className="overflow-hidden rounded-2xl border border-[#262630] bg-[#0B0B0F] shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between border-b border-[#1D1D25] bg-[#121218] px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#32323E] bg-[#1A1A23] font-mono text-[11px] font-semibold text-[#E4E4E7]">
              {round.avatarInitials}
            </div>
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-[#FAFAFA]">
                {round.contactName}
              </div>
              <div className="truncate font-mono text-[9.5px] text-[#71717A]">
                {round.contactSubtitle}
              </div>
            </div>
          </div>
          <ChannelBadge appType={round.appType} />
        </div>

        <div className="space-y-2.5 p-3">
          {round.bubbles.map((bubble) => {
            const isPicked = pickedId === bubble.id
            const showCorrectReveal = isAnswered && bubble.isHook
            const showWrongPick = isAnswered && isPicked && !bubble.isHook

            let cardStyle =
              'border-[#23232D] bg-[#14141B] text-[#E4E4E7] hover:border-[#4A4A5A] hover:bg-[#191922]'
            if (showCorrectReveal) {
              cardStyle = 'border-[#34D399] bg-[#0E241C] text-[#ECFDF5]'
            } else if (showWrongPick) {
              cardStyle = 'border-[#F87171] bg-[#261115] text-[#FEE2E2]'
            } else if (isAnswered) {
              cardStyle = 'border-[#1B1B22] bg-[#101015] text-[#71717A] opacity-65'
            }

            return (
              <button
                key={bubble.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectBubble(bubble.id)}
                className={`block w-full max-w-[94%] rounded-2xl rounded-tl-sm border p-3 text-left transition ${cardStyle}`}
              >
                {bubble.kind === 'link' ? (
                  <div className="space-y-1.5">
                    <div className="text-[12px] font-medium leading-snug">
                      {bubble.title}
                    </div>
                    <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 font-mono text-[11px] text-[#D4D4D8]">
                      <Link2 className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]" />
                      <span className="truncate">{bubble.url}</span>
                    </div>
                  </div>
                ) : bubble.kind === 'attachment' ? (
                  <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-black/30 p-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#343440] bg-[#1A1A23]">
                      <FileWarning className="h-4 w-4 text-[#E4E4E7]" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-mono text-[11.5px] font-semibold">
                        {bubble.fileName}
                      </div>
                      <div className="font-mono text-[9.5px] text-[#A1A1AA]">
                        {bubble.fileMeta}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-[12.5px] leading-relaxed">{bubble.text}</p>
                )}

                {showCorrectReveal && (
                  <div className="mt-2 inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-wider text-[#34D399]">
                    <Check className="h-3 w-3" />
                    <span>{isPicked ? 'Hook Caught' : 'Actual Trap'}</span>
                  </div>
                )}

                {showWrongPick && (
                  <div className="mt-2 inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-wider text-[#F87171]">
                    <X className="h-3 w-3" />
                    <span>Decoy Line</span>
                  </div>
                )}
              </button>
            )
          })}
        </div>

        <div className="border-t border-[#1B1B22] bg-[#0E0E13] px-3.5 py-2 font-mono text-[9.5px] text-[#71717A]">
          {isAnswered
            ? 'Thread locked · Review the tell below'
            : 'Tap any bubble, link, or file inside the chat above'}
        </div>
      </section>

      {isAnswered && pickedBubble && (
        <div
          className={`screen-enter space-y-3 rounded-2xl border p-3.5 ${
            pickedBubble.isHook
              ? 'border-[#1E4D3B] bg-[#0B1914]'
              : 'border-[#4A1D24] bg-[#170D0F]'
          }`}
        >
          <div className="flex items-center gap-2">
            {pickedBubble.isHook ? (
              <Check className="h-4 w-4 text-[#34D399]" />
            ) : (
              <X className="h-4 w-4 text-[#F87171]" />
            )}
            <span
              className={`font-mono text-[10.5px] font-semibold uppercase tracking-wider ${
                pickedBubble.isHook ? 'text-[#34D399]' : 'text-[#F87171]'
              }`}
            >
              {pickedBubble.isHook ? 'Trap Identified' : 'Not the Main Hook'}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#E4E4E7]">
            {pickedBubble.feedback}
          </p>

          <button
            type="button"
            onClick={handleNext}
            className="silver-button flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition active:scale-[0.98]"
          >
            <span>
              {roundIndex < DRILL_ROUNDS.length - 1
                ? 'Next Thread'
                : 'View Drill Debrief'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}
