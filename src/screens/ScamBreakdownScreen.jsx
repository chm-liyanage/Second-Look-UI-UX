import { useEffect, useState } from 'react'
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  LifeBuoy,
  RotateCcw,
  ArrowRight,
  Check,
  X,
  Microscope,
  Fingerprint,
} from 'lucide-react'

export default function ScamBreakdownScreen({
  analysis,
  onOpenSos,
  onCheckAnother,
}) {
  const [selectedPartId, setSelectedPartId] = useState(
    analysis?.urlParts?.[1]?.id || analysis?.urlParts?.[0]?.id || null
  )
  const [selectedFlagId, setSelectedFlagId] = useState(
    analysis?.flags?.[0]?.id || null
  )

  useEffect(() => {
    const defaultDangerPart =
      analysis?.urlParts?.find((part) => part.status === 'danger') ||
      analysis?.urlParts?.[1] ||
      analysis?.urlParts?.[0] ||
      null
    setSelectedPartId(defaultDangerPart?.id || null)
    setSelectedFlagId(analysis?.flags?.[0]?.id || null)
  }, [analysis])

  if (!analysis) return null

  const isSafe = Boolean(analysis.isSafe || analysis.verdict?.tone === 'safe')
  const isDanger = !isSafe && analysis.verdict?.tone === 'danger'

  const activePart =
    analysis.urlParts?.find((part) => part.id === selectedPartId) ||
    analysis.urlParts?.[0] ||
    null

  const activeFlag =
    analysis.flags?.find((flag) => flag.id === selectedFlagId) ||
    analysis.flags?.[0] ||
    null

  const gaugeColor = isSafe
    ? 'bg-[#34D399]'
    : isDanger
      ? 'bg-[#F87171]'
      : 'bg-[#FBBF24]'

  const textTone = isSafe
    ? 'text-[#34D399]'
    : isDanger
      ? 'text-[#F87171]'
      : 'text-[#FBBF24]'

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div className="silver-card-sheen rounded-2xl border border-[#24242D] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {isSafe ? (
              <ShieldCheck className="h-4 w-4 text-[#34D399]" />
            ) : isDanger ? (
              <ShieldAlert className="h-4 w-4 text-[#F87171]" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-[#FBBF24]" />
            )}
            <span
              className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${textTone}`}
            >
              {analysis.verdict.level}
            </span>
          </div>

          <span className="font-mono text-xs text-[#A1A1AA]">
            Threat Index <strong className={textTone}>{analysis.verdict.score}</strong>/100
          </span>
        </div>

        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1A1A22]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${gaugeColor}`}
            style={{ width: `${Math.max(8, analysis.verdict.score)}%` }}
          />
        </div>

        <h1 className="mt-3 text-[17px] font-semibold leading-snug text-[#FAFAFA]">
          {analysis.verdict.category}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
          {analysis.verdict.summary}
        </p>
      </div>

      {analysis.urlParts && analysis.urlParts.length > 0 && (
        <section className="space-y-2.5 rounded-2xl border border-[#24242D] bg-[#0E0E12] p-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Microscope className="h-3.5 w-3.5 text-[#D4D4D8]" />
              <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D4D8]">
                URL Anatomy X-Ray
              </h2>
            </div>
            <span className="font-mono text-[9.5px] text-[#71717A]">Tap any block</span>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#1E1E26] bg-[#08080A] p-2.5">
            {analysis.urlParts.map((part) => {
              const isSelected = activePart?.id === part.id
              const partClasses =
                part.status === 'danger'
                  ? isSelected
                    ? 'border-[#F87171] bg-[#361419] text-[#FEE2E2]'
                    : 'border-[#522129] bg-[#211013] text-[#FCA5A5]'
                  : part.status === 'warn'
                    ? isSelected
                      ? 'border-[#FBBF24] bg-[#33250D] text-[#FEF3C7]'
                      : 'border-[#4D3814] bg-[#21190B] text-[#FCD34D]'
                    : part.status === 'safe'
                      ? isSelected
                        ? 'border-[#34D399] bg-[#103226] text-[#D1FAE5]'
                        : 'border-[#1E4B3A] bg-[#0D211A] text-[#6EE7B7]'
                      : isSelected
                        ? 'border-[#71717A] bg-[#202028] text-[#FAFAFA]'
                        : 'border-[#272730] bg-[#131318] text-[#A1A1AA]'

              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  className={`rounded-lg border px-2 py-1 font-mono text-[11.5px] transition ${partClasses}`}
                >
                  {part.value}
                </button>
              )
            })}
          </div>

          {activePart && (
            <div className="rounded-xl border border-[#23232C] bg-[#131319] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  {activePart.label}
                </span>
                <span className="truncate font-mono text-[11px] text-[#FAFAFA]">
                  {activePart.value}
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#D4D4D8]">
                {activePart.note}
              </p>
            </div>
          )}

          {analysis.domainComparison && (
            <div className="space-y-1.5 pt-1">
              <div className="font-mono text-[9.5px] uppercase tracking-widest text-[#71717A]">
                {isSafe ? 'Domain Registry Match' : 'Real vs. Spoofed Domain'}
              </div>

              {isSafe ? (
                <div className="flex items-center justify-between rounded-xl border border-[#1B4535] bg-[#0C2018] px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#34D399]" />
                    <span className="font-mono text-xs font-medium text-[#D1FAE5]">
                      {analysis.domainComparison.official}
                    </span>
                  </div>
                  <span className="font-mono text-[9.5px] uppercase text-[#34D399]">
                    Authentic
                  </span>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-[#4A1E24] bg-[#1D0F12] p-2.5">
                    <div className="flex items-center gap-1 font-mono text-[9.5px] uppercase text-[#F87171]">
                      <X className="h-3 w-3 shrink-0" />
                      <span>This Link</span>
                    </div>
                    <div className="mt-1 truncate font-mono text-[11px] text-[#FECACA]">
                      {analysis.domainComparison.received}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#1E4737] bg-[#0D2119] p-2.5">
                    <div className="flex items-center gap-1 font-mono text-[9.5px] uppercase text-[#34D399]">
                      <Check className="h-3 w-3 shrink-0" />
                      <span>Official</span>
                    </div>
                    <div className="mt-1 truncate font-mono text-[11px] text-[#D1FAE5]">
                      {analysis.domainComparison.official}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {!isSafe && analysis.flags && analysis.flags.length > 0 && (
        <section className="space-y-2.5 rounded-2xl border border-[#24242D] bg-[#0E0E12] p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D4D8]">
              Detected Hooks ({analysis.flags.length})
            </span>
            <span className="font-mono text-[10px] text-[#71717A]">
              {analysis.channel}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {analysis.flags.map((flag) => {
              const selected = activeFlag?.id === flag.id
              return (
                <button
                  key={flag.id}
                  type="button"
                  onClick={() => setSelectedFlagId(flag.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                    selected
                      ? 'border-[#E4E4E7] bg-[#22222B] text-[#FAFAFA]'
                      : 'border-[#262630] bg-[#14141A] text-[#A1A1AA] hover:text-[#E4E4E7]'
                  }`}
                >
                  {flag.label}
                </button>
              )
            })}
          </div>

          {activeFlag && (
            <div className="rounded-xl border border-[#23232D] bg-[#14141A] p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Fingerprint className="h-3.5 w-3.5 text-[#F87171]" />
                  <span className="text-xs font-semibold text-[#FAFAFA]">
                    {activeFlag.label}
                  </span>
                </div>
                <span className="max-w-[155px] truncate rounded bg-[#0A0A0E] px-1.5 py-0.5 font-mono text-[10px] text-[#FCA5A5]">
                  &ldquo;{activeFlag.phrase}&rdquo;
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#A1A1AA]">
                {activeFlag.explanation}
              </p>
            </div>
          )}
        </section>
      )}

      {isSafe ? (
        <section className="space-y-2 rounded-2xl border border-[#1C3D30] bg-[#0B1713] p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#34D399]">
            Why This Checked Out Clean
          </div>
          <div className="space-y-2">
            {analysis.safeSignals?.map((signal) => (
              <div key={signal.label} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                <div>
                  <div className="text-xs font-medium text-[#ECFDF5]">{signal.label}</div>
                  <p className="text-[11px] leading-snug text-[#A7F3D0]/75">
                    {signal.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="rounded-2xl border border-[#24242D] bg-[#101015] p-3.5">
          <div className="mb-1 flex items-center gap-1.5">
            <ArrowRight className="h-3.5 w-3.5 text-[#E4E4E7]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E4E4E7]">
              Safe Next Step
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[#D4D4D8]">{analysis.safeAction}</p>
        </div>
      )}

      <div className="space-y-2 pt-0.5">
        {!isSafe && (
          <button
            type="button"
            onClick={onOpenSos}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#5C232C] bg-[#261115] px-4 py-3 text-xs font-semibold text-[#FECACA] transition hover:border-[#F87171] hover:bg-[#311419]"
          >
            <LifeBuoy className="h-4 w-4 text-[#F87171]" />
            <span>I Already Clicked This — Open SOS</span>
          </button>
        )}

        <button
          type="button"
          onClick={onCheckAnother}
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
            isSafe
              ? 'silver-button'
              : 'border border-[#26262E] bg-[#121216] font-medium text-[#D4D4D8] hover:border-[#3F3F4A] hover:text-white'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Inspect Another Link or Message</span>
        </button>
      </div>
    </div>
  )
}
