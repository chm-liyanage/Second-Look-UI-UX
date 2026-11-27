import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  Copy,
  Check,
  CheckCheck,
  Bell,
  RotateCcw,
  FileWarning,
} from 'lucide-react'

export default function RumorFactScreen({
  analysis,
  onOpenAlerts,
  onCheckAnother,
}) {
  const [selectedMetricId, setSelectedMetricId] = useState(
    analysis?.evidenceMatrix?.[0]?.id || null
  )
  const [contextTab, setContextTab] = useState('reality')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setSelectedMetricId(analysis?.evidenceMatrix?.[0]?.id || null)
    setContextTab('reality')
    setCopied(false)
  }, [analysis])

  if (!analysis) return null

  const matrix = analysis.evidenceMatrix || []
  const credibility = analysis.verdict.credibilityScore ?? 20
  const activeMetric =
    matrix.find((m) => m.id === selectedMetricId) || matrix[0] || null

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

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div className="space-y-2.5 border-b border-[#202028] pb-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#4D3915] bg-[#1F180B] px-2 py-0.5">
            <FileWarning className="h-3 w-3 text-[#FBBF24]" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FBBF24]">
              Fact-Check Dossier
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#FBBF24]">
            {analysis.verdict.confidence}
          </span>
        </div>

        <h1 className="text-[19px] font-semibold leading-snug tracking-tight text-[#FAFAFA]">
          {analysis.verdict.category}
        </h1>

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
      </div>

      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Evidence Matrix
          </h2>
          <span className="font-mono text-[9.5px] text-[#71717A]">Tap tile for note</span>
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
                className={`rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? 'border-[#4D4D5A] bg-[#16161D]'
                    : 'border-[#202028] bg-[#0F0F13] hover:border-[#32323D]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] text-[#A1A1AA]">{tile.label}</span>
                  <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                </div>
                <div className={`mt-1.5 font-mono text-sm font-semibold ${valueColor}`}>
                  {tile.value}
                </div>
              </button>
            )
          })}
        </div>

        {activeMetric && (
          <div className="flex items-start gap-2 rounded-xl border border-[#22222B] bg-[#121217] px-3 py-2.5">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
            <p className="text-[11.5px] leading-snug text-[#D4D4D8]">
              <strong className="text-[#FAFAFA]">{activeMetric.label}:</strong>{' '}
              {activeMetric.detail}
            </p>
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#23232C] bg-[#0F0F14]">
        <div className="grid grid-cols-2 border-b border-[#1E1E26] bg-[#0B0B0F] p-1">
          <button
            type="button"
            onClick={() => setContextTab('reality')}
            className={`rounded-lg py-1.5 text-[11px] font-medium transition ${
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
            className={`rounded-lg py-1.5 text-[11px] font-medium transition ${
              contextTab === 'claim'
                ? 'bg-[#1A1A22] text-[#FAFAFA]'
                : 'text-[#71717A] hover:text-[#D4D4D8]'
            }`}
          >
            Forwarded Claim
          </button>
        </div>

        <div className="p-3.5">
          {contextTab === 'reality' ? (
            <p className="text-[12.5px] leading-relaxed text-[#F4F4F5]">
              {analysis.claimVsReality.reality}
            </p>
          ) : (
            <p className="text-[12.5px] italic leading-relaxed text-[#A1A1AA]">
              &ldquo;{analysis.claimVsReality.claim}&rdquo;
            </p>
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#262630] bg-[#0B0B0E]">
        <div className="flex items-center justify-between border-b border-[#1D1D24] bg-[#121217] px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#32323C] bg-[#1A1A22] font-mono text-[9.5px] text-[#E4E4E7]">
              GC
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[#F4F4F5]">
                {analysis.chatPreviewMeta?.groupName || 'Family & Class Group'}
              </div>
              <div className="font-mono text-[9px] text-[#71717A]">
                Draft polite correction
              </div>
            </div>
          </div>
          <span className="rounded-md border border-[#282832] bg-[#16161D] px-1.5 py-0.5 font-mono text-[9px] text-[#A1A1AA]">
            PREVIEW
          </span>
        </div>

        <div className="p-3">
          <div className="ml-auto max-w-[94%] rounded-2xl rounded-tr-sm border border-[#1E3B2F] bg-[#11241C] px-3 py-2.5">
            <p className="text-[12px] leading-relaxed text-[#E6F7F0]">
              {analysis.politeReply}
            </p>
            <div className="mt-1.5 flex items-center justify-end gap-1">
              <span className="font-mono text-[9.5px] text-[#7FA898]">
                {analysis.chatPreviewMeta?.time || '09:42'}
              </span>
              <CheckCheck className="h-3.5 w-3.5 text-[#34D399]" />
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyReply}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              copied
                ? 'border border-[#1E4D3B] bg-[#0F291F] text-[#34D399]'
                : 'silver-button active:scale-[0.98]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied — Paste Directly Into Group</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Group-Chat Reply</span>
              </>
            )}
          </button>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-2 pt-0.5">
        <button
          type="button"
          onClick={onOpenAlerts}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-[#26262E] bg-[#121216] px-3 py-2.5 text-xs font-medium text-[#D4D4D8] transition hover:border-[#3F3F4A] hover:text-white"
        >
          <Bell className="h-3.5 w-3.5" />
          <span>Threat Radar</span>
        </button>

        <button
          type="button"
          onClick={onCheckAnother}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-[#26262E] bg-[#121216] px-3 py-2.5 text-xs font-medium text-[#D4D4D8] transition hover:border-[#3F3F4A] hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Check Another</span>
        </button>
      </div>
    </div>
  )
}
