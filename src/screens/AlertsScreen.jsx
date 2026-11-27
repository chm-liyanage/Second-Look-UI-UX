import { useState } from 'react'
import {
  Radio,
  ChevronDown,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Clock,
} from 'lucide-react'
import { TRENDING_ALERTS } from '../data/scenarios'

const PLATFORMS = ['All', 'WhatsApp', 'SMS', 'Social']

export default function AlertsScreen({ onInspectSample }) {
  const [selectedPlatform, setSelectedPlatform] = useState('All')
  const [expandedId, setExpandedId] = useState(TRENDING_ALERTS[0].id)

  const filteredAlerts =
    selectedPlatform === 'All'
      ? TRENDING_ALERTS
      : TRENDING_ALERTS.filter((item) => item.category === selectedPlatform)

  const highCount = TRENDING_ALERTS.filter((item) => item.severity === 'High').length

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
            Local Intel Feed
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
            Threat Radar
          </h1>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#2B2B36] bg-[#121217] px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F87171]" />
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#D4D4D8]">
            {highCount} High Waves
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1 rounded-xl border border-[#22222A] bg-[#0D0D11] p-1">
        {PLATFORMS.map((platform) => {
          const isActive = selectedPlatform === platform
          return (
            <button
              key={platform}
              type="button"
              onClick={() => setSelectedPlatform(platform)}
              className={`rounded-lg py-1.5 text-[11px] font-medium transition ${
                isActive
                  ? 'border border-[#343440] bg-[#1A1A22] text-[#FAFAFA]'
                  : 'border border-transparent text-[#8E8E98] hover:text-[#D4D4D8]'
              }`}
            >
              {platform}
            </button>
          )
        })}
      </div>

      <div className="space-y-2.5">
        {filteredAlerts.map((alert) => {
          const isExpanded = expandedId === alert.id
          const isHigh = alert.severity === 'High'

          return (
            <article
              key={alert.id}
              className={`overflow-hidden rounded-2xl border transition ${
                isExpanded
                  ? 'border-[#383846] bg-[#121218]'
                  : 'border-[#202028] bg-[#0E0E13] hover:border-[#2F2F3B]'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setExpandedId((prev) => (prev === alert.id ? null : alert.id))
                }
                className="w-full p-3.5 text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md border border-[#272732] bg-[#17171F] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#D4D4D8]">
                      {alert.category}
                    </span>
                    <span className="rounded-md border border-[#24242E] bg-[#111116] px-1.5 py-0.5 font-mono text-[9px] text-[#A1A1AA]">
                      {alert.vectorTag}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold uppercase ${
                        isHigh ? 'text-[#F87171]' : 'text-[#FBBF24]'
                      }`}
                    >
                      {isHigh ? (
                        <ShieldAlert className="h-3 w-3" />
                      ) : (
                        <AlertTriangle className="h-3 w-3" />
                      )}
                      <span>{alert.severity}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#71717A] transition-transform ${
                        isExpanded ? 'rotate-180 text-[#FAFAFA]' : ''
                      }`}
                    />
                  </div>
                </div>

                <h2 className="mt-2 text-[14px] font-semibold leading-snug text-[#FAFAFA]">
                  {alert.title}
                </h2>

                <p className="mt-1 text-[11.5px] leading-relaxed text-[#A1A1AA]">
                  {alert.summary}
                </p>

                <div className="mt-3 space-y-1">
                  <div className="flex items-center justify-between font-mono text-[9.5px]">
                    <span className="inline-flex items-center gap-1 text-[#71717A]">
                      <Clock className="h-3 w-3" />
                      <span>{alert.updated}</span>
                    </span>
                    <span className="text-[#A1A1AA]">
                      Report Volume <strong className="text-[#FAFAFA]">{alert.intensity}%</strong>
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[#1C1C24]">
                    <div
                      className={`h-full rounded-full ${
                        isHigh
                          ? 'bg-gradient-to-r from-[#71717A] to-[#F87171]'
                          : 'bg-gradient-to-r from-[#71717A] to-[#FBBF24]'
                      }`}
                      style={{ width: `${alert.intensity}%` }}
                    />
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="space-y-3 border-t border-[#1F1F28] bg-[#0A0A0E] p-3.5">
                  <div className="space-y-1">
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#A1A1AA]">
                      How The Trap Works
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-[#D4D4D8]">
                      {alert.howItWorks}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl border border-[#1E3B2F] bg-[#0B1712] p-2.5">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                    <div className="space-y-0.5">
                      <div className="font-mono text-[9px] uppercase tracking-wider text-[#34D399]">
                        One Rule To Beat It
                      </div>
                      <p className="text-[11px] leading-snug text-[#D1FAE5]/90">
                        {alert.ruleToStaySafe}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectSample(alert.samplePrompt)}
                    className="silver-button flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition active:scale-[0.98]"
                  >
                    <ScanSearch className="h-3.5 w-3.5" />
                    <span>Inspect Example in Quick Check</span>
                  </button>
                </div>
              )}
            </article>
          )
        })}
      </div>

      <div className="flex items-center justify-between rounded-xl border border-[#202028] bg-[#0D0D11] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Radio className="h-3.5 w-3.5 text-[#A1A1AA]" />
          <span className="text-[11px] text-[#A1A1AA]">
            Tap any threat card to run a live sample check.
          </span>
        </div>
      </div>
    </div>
  )
}
