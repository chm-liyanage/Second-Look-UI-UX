import { useEffect, useRef, useState } from 'react'
import {
  ScanSearch,
  Link2,
  Newspaper,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  X,
  Loader2,
  ArrowUpRight,
  Clock,
  Sparkles,
  Microscope,
  Check,
  CheckCheck,
  Copy,
  Fingerprint,
  LifeBuoy,
  RotateCcw,
  FileWarning,
  ArrowRight,
  Share2,
} from 'lucide-react'
import { SAMPLE_SCENARIOS } from '../data/scenarios'

const INPUT_MODES = [
  {
    id: 'auto',
    label: 'Auto',
    icon: Sparkles,
    placeholder: 'Paste any suspicious link, bank SMS, or viral WhatsApp forward...',
  },
  {
    id: 'link',
    label: 'Link X-Ray',
    icon: Link2,
    placeholder: 'Paste a URL like https://boc-verify-update.info/kyc-login...',
  },
  {
    id: 'rumor',
    label: 'Rumor Check',
    icon: Newspaper,
    placeholder: 'Paste a viral circular, headline, or forwarded group claim...',
  },
]

function InlineResultPanel({ analysis, onReset, onOpenSos }) {
  const [selectedPartId, setSelectedPartId] = useState(null)
  const [selectedFlagId, setSelectedFlagId] = useState(null)
  const [selectedMetricId, setSelectedMetricId] = useState(null)
  const [contextTab, setContextTab] = useState('reality')
  const [copied, setCopied] = useState(false)
  const [copiedWarning, setCopiedWarning] = useState(false)

  useEffect(() => {
    const defaultPart =
      analysis?.urlParts?.find((p) => p.status === 'danger') ||
      analysis?.urlParts?.[1] ||
      analysis?.urlParts?.[0] ||
      null
    setSelectedPartId(defaultPart?.id || null)
    setSelectedFlagId(analysis?.flags?.[0]?.id || null)
    setSelectedMetricId(analysis?.evidenceMatrix?.[0]?.id || null)
    setContextTab('reality')
    setCopied(false)
    setCopiedWarning(false)
  }, [analysis])

  if (!analysis) return null

  const isRumor = analysis.routeTo === 'rumor'
  const isSafe = Boolean(analysis.isSafe || analysis.verdict?.tone === 'safe')
  const isDanger = !isSafe && !isRumor && analysis.verdict?.tone === 'danger'

  const handleCopyReply = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(analysis.politeReply)
      }
    } catch {
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const handleCopyWarning = async () => {
    const warningText = `Heads up — I checked this message on SecondLook (${analysis.verdict.level}: ${analysis.verdict.category}). ${analysis.safeAction}`
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(warningText)
      }
    } catch {
    }
    setCopiedWarning(true)
    setTimeout(() => setCopiedWarning(false), 2000)
  }

  if (isRumor) {
    const matrix = analysis.evidenceMatrix || []
    const credibility = analysis.verdict.credibilityScore ?? 20
    const activeMetric =
      matrix.find((m) => m.id === selectedMetricId) || matrix[0] || null

    return (
      <div className="screen-enter space-y-3.5 rounded-2xl border border-[#322818] bg-[#0D0D11] p-3.5">
        <div className="flex items-start justify-between gap-2 border-b border-[#1E1E26] pb-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#4D3915] bg-[#1F180B] px-2 py-0.5">
              <FileWarning className="h-3 w-3 text-[#FBBF24]" />
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#FBBF24]">
                {analysis.verdict.level}
              </span>
            </div>
            <h2 className="text-[16px] font-semibold leading-snug text-[#FAFAFA]">
              {analysis.verdict.category}
            </h2>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#262630] bg-[#14141A] px-2 py-1 text-[10.5px] font-medium text-[#D4D4D8] transition hover:border-[#40404C] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            <span>New</span>
          </button>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#8E8E98]">
            <span>Credibility Index</span>
            <span className="text-[#FBBF24]">{credibility}% / 100%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1C1C23]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#F87171] to-[#FBBF24]"
              style={{ width: `${Math.max(8, credibility)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {matrix.map((tile) => {
            const isSelected = activeMetric?.id === tile.id
            const dotColor =
              tile.status === 'fail'
                ? 'bg-[#F87171]'
                : tile.status === 'warn'
                  ? 'bg-[#FBBF24]'
                  : 'bg-[#34D399]'
            const valueColor =
              tile.status === 'fail'
                ? 'text-[#F87171]'
                : tile.status === 'warn'
                  ? 'text-[#FBBF24]'
                  : 'text-[#34D399]'

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => setSelectedMetricId(tile.id)}
                className={`rounded-xl border p-2.5 text-left transition ${
                  isSelected
                    ? 'border-[#4D4D5A] bg-[#16161D]'
                    : 'border-[#202028] bg-[#101015] hover:border-[#32323D]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-[#A1A1AA]">{tile.label}</span>
                  <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                </div>
                <div className={`mt-1 font-mono text-xs font-semibold ${valueColor}`}>
                  {tile.value}
                </div>
              </button>
            )
          })}
        </div>

        {activeMetric && (
          <div className="flex items-start gap-2 rounded-xl border border-[#22222B] bg-[#121217] px-3 py-2">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
            <p className="text-[11px] leading-snug text-[#D4D4D8]">
              <strong className="text-[#FAFAFA]">{activeMetric.label}:</strong>{' '}
              {activeMetric.detail}
            </p>
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-[#22222B] bg-[#0F0F14]">
          <div className="grid grid-cols-2 border-b border-[#1E1E26] bg-[#0B0B0F] p-1">
            <button
              type="button"
              onClick={() => setContextTab('reality')}
              className={`rounded-lg py-1.5 text-[10.5px] font-medium transition ${
                contextTab === 'reality'
                  ? 'bg-[#1A1A22] text-[#FAFAFA]'
                  : 'text-[#71717A] hover:text-[#D4D4D8]'
              }`}
            >
              Verified Context
            </button>
            <button
              type="button"
              onClick={() => setContextTab('claim')}
              className={`rounded-lg py-1.5 text-[10.5px] font-medium transition ${
                contextTab === 'claim'
                  ? 'bg-[#1A1A22] text-[#FAFAFA]'
                  : 'text-[#71717A] hover:text-[#D4D4D8]'
              }`}
            >
              Forwarded Claim
            </button>
          </div>
          <div className="p-3">
            <p className="text-[12px] leading-relaxed text-[#E4E4E7]">
              {contextTab === 'reality'
                ? analysis.claimVsReality.reality
                : `"${analysis.claimVsReality.claim}"`}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 rounded-xl border border-[#24242E] bg-[#0A0A0D] p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9.5px] uppercase tracking-widest text-[#A1A1AA]">
              Polite Group-Chat Reply
            </span>
            <span className="font-mono text-[9px] text-[#71717A]">
              {analysis.chatPreviewMeta?.groupName || 'Family Group'}
            </span>
          </div>

          <div className="ml-auto max-w-[95%] rounded-2xl rounded-tr-sm border border-[#1E3B2F] bg-[#11241C] px-3 py-2">
            <p className="text-[11.5px] leading-relaxed text-[#E6F7F0]">
              {analysis.politeReply}
            </p>
            <div className="mt-1 flex items-center justify-end gap-1">
              <span className="font-mono text-[9px] text-[#7FA898]">
                {analysis.chatPreviewMeta?.time || '09:42'}
              </span>
              <CheckCheck className="h-3 w-3 text-[#34D399]" />
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyReply}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
              copied
                ? 'border border-[#1E4D3B] bg-[#0F291F] text-[#34D399]'
                : 'silver-button active:scale-[0.98]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied — Paste Into Group Chat</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Polite Reply</span>
              </>
            )}
          </button>
        </div>
      </div>
    )
  }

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
    <div
      className={`screen-enter space-y-3.5 rounded-2xl border p-3.5 ${
        isSafe
          ? 'border-[#1C3E30] bg-[#0B1410]'
          : isDanger
            ? 'border-[#3E1D23] bg-[#0F0B0C]'
            : 'border-[#3D2E16] bg-[#100E0A]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            {isSafe ? (
              <ShieldCheck className="h-4 w-4 text-[#34D399]" />
            ) : isDanger ? (
              <ShieldAlert className="h-4 w-4 text-[#F87171]" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-[#FBBF24]" />
            )}
            <span
              className={`font-mono text-[10.5px] font-semibold uppercase tracking-wider ${textTone}`}
            >
              {analysis.verdict.level} · {analysis.verdict.score}/100
            </span>
          </div>
          <h2 className="text-[16px] font-semibold leading-snug text-[#FAFAFA]">
            {analysis.verdict.category}
          </h2>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#262630] bg-[#14141A] px-2 py-1 text-[10.5px] font-medium text-[#D4D4D8] transition hover:border-[#40404C] hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
          <span>New</span>
        </button>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1A1A22]">
        <div
          className={`h-full rounded-full transition-all duration-500 ${gaugeColor}`}
          style={{ width: `${Math.max(8, analysis.verdict.score)}%` }}
        />
      </div>

      <p className="text-xs leading-relaxed text-[#C4C4CC]">
        {analysis.verdict.summary}
      </p>

      {analysis.urlParts && analysis.urlParts.length > 0 && (
        <div className="space-y-2.5 rounded-xl border border-[#23232C] bg-[#09090C] p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Microscope className="h-3.5 w-3.5 text-[#D4D4D8]" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#D4D4D8]">
                URL Anatomy X-Ray
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#71717A]">Tap blocks</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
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
                  className={`rounded-lg border px-2 py-1 font-mono text-[11px] transition ${partClasses}`}
                >
                  {part.value}
                </button>
              )
            })}
          </div>

          {activePart && (
            <div className="rounded-lg border border-[#22222B] bg-[#121218] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#A1A1AA]">
                  {activePart.label}
                </span>
                <span className="truncate font-mono text-[10.5px] text-[#FAFAFA]">
                  {activePart.value}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#D4D4D8]">
                {activePart.note}
              </p>
            </div>
          )}

          {analysis.domainComparison &&
            (isSafe ? (
              <div className="flex items-center justify-between rounded-lg border border-[#1B4535] bg-[#0C2018] px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#34D399]" />
                  <span className="font-mono text-[11px] font-medium text-[#D1FAE5]">
                    {analysis.domainComparison.official}
                  </span>
                </div>
                <span className="font-mono text-[9px] uppercase text-[#34D399]">
                  Verified Match
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-1.5">
                <div className="rounded-lg border border-[#4A1E24] bg-[#1D0F12] p-2">
                  <div className="flex items-center gap-1 font-mono text-[9px] uppercase text-[#F87171]">
                    <X className="h-2.5 w-2.5 shrink-0" />
                    <span>Received</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[10.5px] text-[#FECACA]">
                    {analysis.domainComparison.received}
                  </div>
                </div>
                <div className="rounded-lg border border-[#1E4737] bg-[#0D2119] p-2">
                  <div className="flex items-center gap-1 font-mono text-[9px] uppercase text-[#34D399]">
                    <Check className="h-2.5 w-2.5 shrink-0" />
                    <span>Official</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[10.5px] text-[#D1FAE5]">
                    {analysis.domainComparison.official}
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}

      {!isSafe && analysis.flags && analysis.flags.length > 0 && (
        <div className="space-y-2 rounded-xl border border-[#23232C] bg-[#0A0A0E] p-3">
          <div className="flex flex-wrap gap-1.5">
            {analysis.flags.map((flag) => {
              const selected = activeFlag?.id === flag.id
              return (
                <button
                  key={flag.id}
                  type="button"
                  onClick={() => setSelectedFlagId(flag.id)}
                  className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition ${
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
            <div className="rounded-lg border border-[#22222B] bg-[#131319] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Fingerprint className="h-3.5 w-3.5 text-[#F87171]" />
                  <span className="text-[11.5px] font-semibold text-[#FAFAFA]">
                    {activeFlag.label}
                  </span>
                </div>
                <span className="max-w-[140px] truncate rounded bg-[#09090D] px-1.5 py-0.5 font-mono text-[9.5px] text-[#FCA5A5]">
                  &ldquo;{activeFlag.phrase}&rdquo;
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#A1A1AA]">
                {activeFlag.explanation}
              </p>
            </div>
          )}
        </div>
      )}

      {isSafe ? (
        <div className="space-y-1.5 rounded-xl border border-[#1B3C2E] bg-[#0D1E17] p-3">
          {analysis.safeSignals?.map((signal) => (
            <div key={signal.label} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]" />
              <div>
                <div className="text-[11.5px] font-medium text-[#ECFDF5]">
                  {signal.label}
                </div>
                <p className="text-[10.5px] leading-snug text-[#A7F3D0]/75">
                  {signal.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-start gap-2 rounded-xl border border-[#24242D] bg-[#121217] p-3">
          <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E4E4E7]" />
          <p className="text-[11.5px] leading-relaxed text-[#D4D4D8]">
            {analysis.safeAction}
          </p>
        </div>
      )}

      {!isSafe && (
        <div className="space-y-2">
          <button
            type="button"
            onClick={handleCopyWarning}
            className={`flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium transition ${
              copiedWarning
                ? 'border-[#1E4D3B] bg-[#0F261D] text-[#34D399]'
                : 'border-[#2A2A35] bg-[#14141B] text-[#E4E4E7] hover:border-[#444454] hover:text-white'
            }`}
          >
            {copiedWarning ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Warning Copied — Share With Family</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>Copy Quick Warning For Friends</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSos}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#5C232C] bg-[#261115] px-4 py-2.5 text-xs font-semibold text-[#FECACA] transition hover:border-[#F87171] hover:bg-[#311419]"
          >
            <LifeBuoy className="h-3.5 w-3.5 text-[#F87171]" />
            <span>Already Clicked This? Open SOS Recovery</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default function HomeScreen({
  activeAnalysis,
  recentChecks,
  enabledGuardsCount,
  totalGuardsCount,
  onAnalyzeText,
  onSelectScenario,
  onClearAnalysis,
  onOpenRecent,
  onOpenSos,
  onOpenShield,
}) {
  const [inputMode, setInputMode] = useState(activeAnalysis?.mode || 'auto')
  const [inputText, setInputText] = useState(activeAnalysis?.rawText || '')
  const [isScanning, setIsScanning] = useState(false)
  const resultRef = useRef(null)

  useEffect(() => {
    if (activeAnalysis) {
      setInputText(activeAnalysis.rawText || '')
      if (activeAnalysis.mode) {
        setInputMode(activeAnalysis.mode)
      }
      const timer = setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => clearTimeout(timer)
    }
  }, [activeAnalysis])

  const currentMode = INPUT_MODES.find((m) => m.id === inputMode) || INPUT_MODES[0]

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!inputText.trim() || isScanning) return
    setIsScanning(true)
    setTimeout(() => {
      setIsScanning(false)
      onAnalyzeText(inputText, inputMode)
    }, 260)
  }

  const handlePresetTap = (scenario) => {
    if (isScanning) return
    setInputMode(scenario.mode || 'auto')
    setInputText(scenario.rawText)
    setIsScanning(true)
    setTimeout(() => {
      setIsScanning(false)
      onSelectScenario(scenario)
    }, 220)
  }

  const handleReset = () => {
    setInputText('')
    onClearAnalysis()
  }

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div className="flex items-end justify-between gap-2">
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
            All-in-One Inspector
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
            Verify before you react
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenShield}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#24242E] bg-[#111116] px-2.5 py-1 font-mono text-[9.5px] text-[#A1A1AA] transition hover:border-[#3E3E4C] hover:text-[#FAFAFA]"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              enabledGuardsCount > 0 ? 'bg-[#34D399]' : 'bg-[#71717A]'
            }`}
          />
          <span>
            {enabledGuardsCount}/{totalGuardsCount} Guards
          </span>
        </button>
      </div>

      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#22222A] bg-[#0E0E12] p-1">
          {INPUT_MODES.map((mode) => {
            const Icon = mode.icon
            const active = inputMode === mode.id
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setInputMode(mode.id)}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-medium transition ${
                  active
                    ? 'border border-[#343440] bg-[#1A1A22] text-[#FAFAFA]'
                    : 'border border-transparent text-[#8E8E98] hover:text-[#D4D4D8]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{mode.label}</span>
              </button>
            )
          })}
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#24242C] bg-[#111115] p-3 shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition focus-within:border-[#4A4A57]"
        >
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#71717A]">
              {currentMode.label} Input
            </span>
            {inputText.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setInputText('')
                  onClearAnalysis()
                }}
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10.5px] text-[#A1A1AA] transition hover:bg-[#1C1C22] hover:text-white"
              >
                <X className="h-3 w-3" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <textarea
            rows={activeAnalysis ? 2 : 3}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={currentMode.placeholder}
            className="w-full resize-none bg-transparent text-[12.5px] leading-relaxed text-[#F4F4F5] placeholder-[#52525B] focus:outline-none"
          />

          <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#1D1D24] pt-2">
            <span className="font-mono text-[9.5px] text-[#71717A]">
              {inputText.trim().length > 0
                ? `${inputText.trim().length} chars`
                : 'Private · On-device rules'}
            </span>

            <button
              type="submit"
              disabled={!inputText.trim() || isScanning}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                inputText.trim() && !isScanning
                  ? 'silver-button active:scale-[0.98]'
                  : 'cursor-not-allowed border border-[#23232A] bg-[#18181E] text-[#52525B]'
              }`}
            >
              {isScanning ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Inspecting...</span>
                </>
              ) : (
                <>
                  <ScanSearch className="h-3.5 w-3.5" />
                  <span>Inspect</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            1-Tap Test Cases
          </h2>
          <span className="font-mono text-[9.5px] text-[#71717A]">
            Scam · Rumor · Safe
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {SAMPLE_SCENARIOS.map((scenario) => {
            const isSafe = Boolean(scenario.isSafe)
            const isRumor = scenario.routeTo === 'rumor'
            const isSelected = activeAnalysis?.id === scenario.id

            const badgeStyle = isSafe
              ? 'border-[#1E4D3B] bg-[#0F261D] text-[#34D399]'
              : isRumor
                ? 'border-[#493616] bg-[#211A0D] text-[#FBBF24]'
                : 'border-[#4A1D24] bg-[#231114] text-[#F87171]'

            const Icon = isSafe
              ? ShieldCheck
              : isRumor
                ? AlertTriangle
                : ShieldAlert

            const iconColor = isSafe
              ? 'text-[#34D399]'
              : isRumor
                ? 'text-[#FBBF24]'
                : 'text-[#F87171]'

            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => handlePresetTap(scenario)}
                className={`silver-card-sheen group flex flex-col justify-between gap-2.5 rounded-2xl border p-2.5 text-left transition ${
                  isSelected
                    ? 'border-[#E4E4E7] bg-[#181820]'
                    : 'border-[#23232B] hover:border-[#3E3E4B] hover:bg-[#16161D]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`h-4 w-4 ${iconColor}`} />
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] transition group-hover:text-[#FAFAFA]" />
                </div>

                <div className="space-y-1">
                  <div className="text-[11.5px] font-semibold leading-tight text-[#FAFAFA]">
                    {scenario.chipLabel}
                  </div>
                  <span
                    className={`inline-block rounded-full border px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider ${badgeStyle}`}
                  >
                    {scenario.badgeLabel}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {activeAnalysis ? (
        <div ref={resultRef} className="scroll-mt-3">
          <InlineResultPanel
            analysis={activeAnalysis}
            onReset={handleReset}
            onOpenSos={onOpenSos}
          />
        </div>
      ) : (
        recentChecks.length > 0 && (
          <section className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#71717A]" />
              <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                Recent Checks
              </h2>
            </div>

            <div className="divide-y divide-[#1D1D24] overflow-hidden rounded-2xl border border-[#202028] bg-[#0E0E12]">
              {recentChecks.slice(0, 3).map((item) => {
                const isSafe = Boolean(item.isSafe)
                const isRumor = item.routeTo === 'rumor'
                return (
                  <button
                    key={`${item.id}-${item.checkedAt || item.timestamp}`}
                    type="button"
                    onClick={() => onOpenRecent(item)}
                    className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition hover:bg-[#15151B]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {isSafe ? (
                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#34D399]" />
                      ) : isRumor ? (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                      ) : (
                        <ShieldAlert className="h-4 w-4 shrink-0 text-[#F87171]" />
                      )}
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium text-[#E4E4E7]">
                          {item.verdict.category}
                        </div>
                        <div className="truncate font-mono text-[10px] text-[#71717A]">
                          {item.channel} · {item.checkedAt || item.timestamp}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[10px] font-medium ${
                        isSafe
                          ? 'text-[#34D399]'
                          : isRumor
                            ? 'text-[#FBBF24]'
                            : 'text-[#F87171]'
                      }`}
                    >
                      {item.verdict.level}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        )
      )}
    </div>
  )
}
