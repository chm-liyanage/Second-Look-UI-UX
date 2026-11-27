import { useState } from 'react'
import {
  LifeBuoy,
  Check,
  RotateCcw,
  PhoneCall,
  ShieldCheck,
  AlertOctagon,
  Copy,
} from 'lucide-react'
import { SOS_TRIAGE_MODES, SOS_CHECKLIST } from '../data/scenarios'

export default function SosScreen({
  triageId,
  onSelectTriage,
  checkedIds,
  onToggleStep,
  onResetSteps,
}) {
  const [copiedHotline, setCopiedHotline] = useState(false)

  const activeMode =
    SOS_TRIAGE_MODES.find((mode) => mode.id === triageId) || SOS_TRIAGE_MODES[0]

  const steps = SOS_CHECKLIST.filter((step) => step.appliesTo.includes(triageId))
  const completedCount = steps.filter((step) => checkedIds[step.id]).length
  const progressPct =
    steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0
  const allDone = steps.length > 0 && completedCount === steps.length

  const handleCopyPortal = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText('https://cert.gov.lk/report_incident')
      }
    } catch {
    }
    setCopiedHotline(true)
    setTimeout(() => setCopiedHotline(false), 2000)
  }

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div className="rounded-2xl border border-[#451E24] bg-[#160C0E] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#5C242D] bg-[#261115] px-2.5 py-0.5">
            <LifeBuoy className="h-3 w-3 text-[#F87171]" />
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#FCA5A5]">
              Damage Control
            </span>
          </div>

          <span className="font-mono text-[10.5px] text-[#D4D4D8]">
            {completedCount}/{steps.length} done
          </span>
        </div>

        <h1 className="mt-2.5 text-[18px] font-semibold tracking-tight text-[#FAFAFA]">
          Already clicked? Stay calm.
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#D4D4D8]">
          Select what happened below to filter only the exact recovery actions you need.
        </p>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#291519]">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              allDone ? 'bg-[#34D399]' : 'bg-[#FAFAFA]'
            }`}
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>
      </div>

      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            What Happened?
          </h2>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => onResetSteps(steps.map((s) => s.id))}
              className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[#A1A1AA] transition hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#22222A] bg-[#0D0D11] p-1">
          {SOS_TRIAGE_MODES.map((mode) => {
            const isActive = triageId === mode.id
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onSelectTriage(mode.id)}
                className={`rounded-lg px-2 py-2 text-[10.5px] font-medium leading-tight transition ${
                  isActive
                    ? 'border border-[#3E3E4B] bg-[#1B1B24] text-[#FAFAFA]'
                    : 'border border-transparent text-[#8E8E98] hover:text-[#D4D4D8]'
                }`}
              >
                {mode.shortLabel}
              </button>
            )
          })}
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-[#24242D] bg-[#111116] px-3 py-2.5">
          <AlertOctagon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E4E4E7]" />
          <p className="text-[11.5px] leading-snug text-[#D4D4D8]">
            {activeMode.reassurance}
          </p>
        </div>
      </section>

      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Recovery Timeline
          </h2>
          <span className="font-mono text-[9.5px] text-[#71717A]">
            Progress stays saved
          </span>
        </div>

        <div className="relative space-y-2.5">
          <div className="pointer-events-none absolute bottom-5 left-[19px] top-5 w-[1px] bg-[#24242E]" />

          {steps.map((step, index) => {
            const isChecked = Boolean(checkedIds[step.id])
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onToggleStep(step.id)}
                className={`relative flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition ${
                  isChecked
                    ? 'border-[#1E4737] bg-[#0B1813]'
                    : 'border-[#22222B] bg-[#0F0F14] hover:border-[#363644] hover:bg-[#14141B]'
                }`}
              >
                <div
                  className={`relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold transition ${
                    isChecked
                      ? 'border-[#34D399] bg-[#34D399] text-[#09090B]'
                      : 'border-[#383846] bg-[#15151D] text-[#E4E4E7]'
                  }`}
                >
                  {isChecked ? <Check className="h-3.5 w-3.5" strokeWidth={2.6} /> : index + 1}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[9.5px] uppercase tracking-wider ${
                        isChecked ? 'text-[#34D399]' : 'text-[#8E8E98]'
                      }`}
                    >
                      {step.window}
                    </span>
                    {isChecked && (
                      <span className="font-mono text-[9px] uppercase text-[#34D399]">
                        Secured
                      </span>
                    )}
                  </div>

                  <div
                    className={`text-xs font-semibold leading-snug ${
                      isChecked ? 'text-[#A7F3D0] line-through' : 'text-[#FAFAFA]'
                    }`}
                  >
                    {step.title}
                  </div>

                  <p
                    className={`text-[11.5px] leading-relaxed ${
                      isChecked ? 'text-[#A7F3D0]/65' : 'text-[#A1A1AA]'
                    }`}
                  >
                    {step.detail}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {allDone && (
        <div className="screen-enter flex items-start gap-2.5 rounded-2xl border border-[#1E4D3B] bg-[#0C1F18] p-3.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-[#ECFDF5]">
              Immediate lockdown complete
            </div>
            <p className="text-[11px] leading-relaxed text-[#A7F3D0]/85">
              Keep screenshots of the scammer&apos;s number, URL, and transaction slip in case
              your bank or Sri Lanka CERT requests evidence.
            </p>
          </div>
        </div>
      )}

      <section className="silver-card-sheen space-y-2.5 rounded-2xl border border-[#262630] p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <PhoneCall className="h-3.5 w-3.5 text-[#E4E4E7]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E4E4E7]">
              Official Reporting Channels
            </span>
          </div>
          <span className="font-mono text-[9.5px] text-[#71717A]">Sri Lanka</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-[#22222B] bg-[#0B0B0F] p-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-[#8E8E98]">
              Sri Lanka CERT
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-[#FAFAFA]">
              Hotline 101
            </div>
            <div className="mt-0.5 text-[10px] text-[#71717A]">
              Cyber incident assistance
            </div>
          </div>

          <div className="rounded-xl border border-[#22222B] bg-[#0B0B0F] p-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-[#8E8E98]">
              Police CCID
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-[#FAFAFA]">
              011 238 1045
            </div>
            <div className="mt-0.5 text-[10px] text-[#71717A]">
              Financial fraud reports
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyPortal}
          className={`flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-[11px] font-medium transition ${
            copiedHotline
              ? 'border-[#1E4D3B] bg-[#0F261D] text-[#34D399]'
              : 'border-[#2A2A35] bg-[#13131A] text-[#D4D4D8] hover:border-[#424252] hover:text-white'
          }`}
        >
          {copiedHotline ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied cert.gov.lk/report_incident</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy CERT Portal · cert.gov.lk/report_incident</span>
            </>
          )}
        </button>
      </section>
    </div>
  )
}
