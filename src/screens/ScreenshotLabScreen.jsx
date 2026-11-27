import { useState } from 'react'
import {
  ScanEye,
  Eye,
  EyeOff,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Gift,
  FileText,
  Landmark,
} from 'lucide-react'
import { SCREENSHOT_CASES } from '../data/scenarios'

function MockReceiptGraphic({ xrayOn, activePinId, onPickPin }) {
  return (
    <div className="relative h-full w-full select-none rounded-xl border border-[#24242E] bg-[#F4F4F6] p-3.5 text-[#111114]">
      <div className="flex items-center justify-between border-b border-[#DCDCE2] pb-2">
        <div className="flex items-center gap-1.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#18181D] text-white">
            <Landmark className="h-3.5 w-3.5" />
          </div>
          <div>
            <div className="text-[11px] font-bold leading-none">LankaPay Instant</div>
            <div className="text-[8.5px] text-[#62626D]">Transfer Receipt</div>
          </div>
        </div>
        <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <span className="text-[10px] text-[#52525B]">Amount Paid</span>
        <button
          type="button"
          onClick={() => onPickPin('h1')}
          className={`rounded px-1 font-mono text-[16px] font-extrabold tracking-tight text-black transition ${
            xrayOn
              ? activePinId === 'h1'
                ? 'bg-[#FECACA] ring-2 ring-[#DC2626]'
                : 'bg-[#FEE2E2] ring-1 ring-[#EF4444]'
              : ''
          }`}
        >
          Rs. 45,000.00
        </button>
      </div>

      <div className="mt-3 space-y-1.5 border-t border-dashed border-[#D4D4DC] pt-2.5 text-[10px]">
        <div className="flex justify-between">
          <span className="text-[#62626D]">Recipient</span>
          <span className="font-semibold">A. Perera · Savings</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#62626D]">Reference</span>
          <button
            type="button"
            onClick={() => onPickPin('h2')}
            className={`rounded px-1 font-mono font-semibold transition ${
              xrayOn
                ? activePinId === 'h2'
                  ? 'bg-[#FECACA] text-[#7F1D1D] ring-2 ring-[#DC2626]'
                  : 'bg-[#FEE2E2] text-[#991B1B] ring-1 ring-[#EF4444]'
                : ''
            }`}
          >
            #TX-990000
          </button>
        </div>
        <div className="flex justify-between pt-1">
          <button
            type="button"
            onClick={() => onPickPin('h3')}
            className={`rounded px-1 font-mono text-[9.5px] transition ${
              xrayOn
                ? activePinId === 'h3'
                  ? 'bg-[#FDE68A] text-[#78350F] ring-2 ring-[#D97706]'
                  : 'bg-[#FEF3C7] text-[#92400E] ring-1 ring-[#F59E0B]'
                : 'text-[#71717A]'
            }`}
          >
            Status: Pending · 00:00
          </button>
          <span className="text-[9px] text-[#71717A]">e-Receipt</span>
        </div>
      </div>
    </div>
  )
}

function MockCircularGraphic({ xrayOn, activePinId, onPickPin }) {
  return (
    <div className="relative h-full w-full select-none rounded-xl border border-[#24242E] bg-[#EFECE4] p-3.5 text-[#18181B]">
      <div className="flex items-start justify-between border-b border-[#C9C4B8] pb-2">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#27272A]" />
          <div>
            <div className="text-[9.5px] font-bold uppercase tracking-wider">
              Public Education Notice
            </div>
            <div className="text-[8px] text-[#52525B]">Forwarded Image Copy</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onPickPin('c1')}
          className={`rounded px-1 font-mono text-[8.5px] transition ${
            xrayOn
              ? activePinId === 'c1'
                ? 'bg-[#FECACA] font-semibold text-[#7F1D1D] ring-2 ring-[#DC2626]'
                : 'bg-[#FEE2E2] font-semibold text-[#991B1B] ring-1 ring-[#EF4444]'
              : 'text-[#71717A]'
          }`}
        >
          Ref: [Cropped]
        </button>
      </div>

      <div className="mt-3 space-y-2">
        <button
          type="button"
          onClick={() => onPickPin('c2')}
          className={`block w-full rounded p-1.5 text-left text-[11px] font-bold leading-snug transition ${
            xrayOn
              ? activePinId === 'c2'
                ? 'bg-[#FECACA] text-[#7F1D1D] ring-2 ring-[#DC2626]'
                : 'bg-[#FEE2E2] text-[#7F1D1D] ring-1 ring-[#EF4444]'
              : 'bg-[#FAF8F2] text-[#111114]'
          }`}
        >
          ALL SCHOOLS CLOSED FROM MONDAY FOR 4 DAYS DUE TO GRID WORK
        </button>
        <p className="text-[9.5px] leading-relaxed text-[#3F3F46]">
          All principals and parents are informed to share this urgent announcement across
          all class groups immediately without delay.
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#D4CFC3] pt-2 text-[8.5px] text-[#52525B]">
        <span>Ministry Desk</span>
        <button
          type="button"
          onClick={() => onPickPin('c3')}
          className={`rounded px-1 font-mono transition ${
            xrayOn
              ? activePinId === 'c3'
                ? 'bg-[#FDE68A] font-semibold text-[#78350F] ring-2 ring-[#D97706]'
                : 'bg-[#FEF3C7] font-semibold text-[#92400E] ring-1 ring-[#F59E0B]'
              : ''
          }`}
        >
          No Seal · No Date
        </button>
      </div>
    </div>
  )
}

function MockGiveawayGraphic({ xrayOn, activePinId, onPickPin }) {
  return (
    <div className="relative h-full w-full select-none rounded-xl border border-[#2C2C36] bg-[#14141B] p-3.5 text-[#FAFAFA]">
      <div className="flex items-center justify-between border-b border-[#252530] pb-2">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#272732]">
            <Gift className="h-3.5 w-3.5 text-[#E4E4E7]" />
          </div>
          <button
            type="button"
            onClick={() => onPickPin('g1')}
            className={`rounded px-1 font-mono text-[10px] font-semibold transition ${
              xrayOn
                ? activePinId === 'g1'
                  ? 'bg-[#4C1720] text-white ring-2 ring-[#F87171]'
                  : 'bg-[#3B151B] text-[#FECACA] ring-1 ring-[#F87171]'
                : 'text-[#F4F4F5]'
            }`}
          >
            @dialog_rewards_sl0 ✓
          </button>
        </div>
        <span className="font-mono text-[8.5px] text-[#71717A]">DM · 2m</span>
      </div>

      <div className="mt-2.5 space-y-2">
        <div className="text-[11.5px] font-semibold text-[#FAFAFA]">
          You Won a 2026 Loyalty Smartphone!
        </div>
        <button
          type="button"
          onClick={() => onPickPin('g2')}
          className={`block w-full rounded-lg border px-2.5 py-1.5 text-left text-[10px] transition ${
            xrayOn
              ? activePinId === 'g2'
                ? 'border-[#FCA5A5] bg-[#3E161D] text-white ring-1 ring-[#F87171]'
                : 'border-[#F87171] bg-[#2D1217] text-[#FEE2E2]'
              : 'border-[#272733] bg-[#1B1B24] text-[#D4D4D8]'
          }`}
        >
          Pay Rs. 950 courier activation fee within 30 mins to unlock dispatch.
        </button>
        <button
          type="button"
          onClick={() => onPickPin('g3')}
          className={`inline-block rounded px-1.5 py-0.5 font-mono text-[10px] transition ${
            xrayOn
              ? activePinId === 'g3'
                ? 'bg-[#4A3510] text-[#FEF3C7] ring-2 ring-[#FBBF24]'
                : 'bg-[#33250D] text-[#FDE68A] ring-1 ring-[#FBBF24]'
              : 'text-[#A1A1AA] underline'
          }`}
        >
          bit.ly/claim-iphone-lk
        </button>
      </div>
    </div>
  )
}

export default function ScreenshotLabScreen() {
  const [caseIndex, setCaseIndex] = useState(0)
  const [xrayOn, setXrayOn] = useState(true)
  const [activePinId, setActivePinId] = useState(SCREENSHOT_CASES[0].hotspots[0].id)

  const currentCase = SCREENSHOT_CASES[caseIndex]
  const activeHotspot =
    currentCase.hotspots.find((h) => h.id === activePinId) || currentCase.hotspots[0]

  const handleSelectCase = (index) => {
    setCaseIndex(index)
    setActivePinId(SCREENSHOT_CASES[index].hotspots[0].id)
  }

  const handlePickPin = (pinId) => {
    setXrayOn(true)
    setActivePinId(pinId)
  }

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
            Visual Forensics
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
            Screenshot Lab
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setXrayOn((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider transition ${
            xrayOn
              ? 'border-[#E4E4E7] bg-[#FAFAFA] text-[#09090B]'
              : 'border-[#2D2D37] bg-[#131318] text-[#A1A1AA] hover:text-white'
          }`}
        >
          {xrayOn ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span>X-Ray {xrayOn ? 'On' : 'Off'}</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#22222A] bg-[#0D0D11] p-1">
        {SCREENSHOT_CASES.map((item, idx) => {
          const isActive = idx === caseIndex
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectCase(idx)}
              className={`rounded-lg py-2 text-[11px] font-medium transition ${
                isActive
                  ? 'border border-[#343440] bg-[#1A1A22] text-[#FAFAFA]'
                  : 'border border-transparent text-[#8E8E98] hover:text-[#D4D4D8]'
              }`}
            >
              {item.tabLabel}
            </button>
          )
        })}
      </div>

      <section className="space-y-2.5 rounded-2xl border border-[#24242D] bg-[#0E0E13] p-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-[#FAFAFA]">{currentCase.title}</div>
            <div className="font-mono text-[9.5px] text-[#8E8E98]">
              {currentCase.category}
            </div>
          </div>
          <span className="rounded-full border border-[#4A1D24] bg-[#211013] px-2 py-0.5 font-mono text-[9px] uppercase text-[#F87171]">
            {currentCase.verdict}
          </span>
        </div>

        <div className="relative h-[206px] overflow-hidden rounded-xl border border-[#262632] bg-[#08080A] p-2">
          <div className="h-full w-full transition duration-300">
            {currentCase.mockType === 'receipt' && (
              <MockReceiptGraphic
                xrayOn={xrayOn}
                activePinId={activeHotspot.id}
                onPickPin={handlePickPin}
              />
            )}
            {currentCase.mockType === 'circular' && (
              <MockCircularGraphic
                xrayOn={xrayOn}
                activePinId={activeHotspot.id}
                onPickPin={handlePickPin}
              />
            )}
            {currentCase.mockType === 'giveaway' && (
              <MockGiveawayGraphic
                xrayOn={xrayOn}
                activePinId={activeHotspot.id}
                onPickPin={handlePickPin}
              />
            )}
          </div>

          {xrayOn && (
            <>
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              {currentCase.hotspots.map((pin) => {
                const isSelected = activeHotspot.id === pin.id
                const isHigh = pin.severity === 'high'
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => handlePickPin(pin.id)}
                    className={`absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-[11px] font-bold shadow-[0_4px_14px_rgba(0,0,0,0.75)] transition ${
                      pin.xClass
                    } ${
                      isSelected
                        ? 'scale-115 border-white bg-[#09090B] text-white ring-2 ring-[#F87171]'
                        : isHigh
                          ? 'border-[#FCA5A5] bg-[#991B1B] text-white hover:scale-110'
                          : 'border-[#FDE68A] bg-[#92400E] text-white hover:scale-110'
                    }`}
                  >
                    {pin.number}
                  </button>
                )
              })}
            </>
          )}
        </div>

        <div className="flex items-center justify-between px-0.5 font-mono text-[9.5px] text-[#71717A]">
          <span className="inline-flex items-center gap-1">
            <ScanEye className="h-3 w-3 text-[#A1A1AA]" />
            <span>
              {xrayOn
                ? 'Tap highlighted regions or numbered pins'
                : 'Turn X-Ray on to inspect clues'}
            </span>
          </span>
          <span>3 Hotspots</span>
        </div>
      </section>

      <section className="space-y-2">
        <div className="grid grid-cols-3 gap-1.5">
          {currentCase.hotspots.map((pin) => {
            const isSelected = activeHotspot.id === pin.id
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => handlePickPin(pin.id)}
                className={`rounded-xl border px-2.5 py-2 text-left transition ${
                  isSelected
                    ? 'border-[#E4E4E7] bg-[#1A1A22]'
                    : 'border-[#202028] bg-[#101014] hover:border-[#343440]'
                }`}
              >
                <div className="font-mono text-[9.5px] text-[#8E8E98]">
                  PIN 0{pin.number}
                </div>
                <div className="mt-0.5 truncate text-[11px] font-semibold text-[#FAFAFA]">
                  {pin.label}
                </div>
              </button>
            )
          })}
        </div>

        <div className="silver-card-sheen rounded-2xl border border-[#2A2A35] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <AlertTriangle
                className={`h-3.5 w-3.5 ${
                  activeHotspot.severity === 'high' ? 'text-[#F87171]' : 'text-[#FBBF24]'
                }`}
              />
              <span className="text-xs font-semibold text-[#FAFAFA]">
                0{activeHotspot.number} · {activeHotspot.label}
              </span>
            </div>
            <span className="max-w-[135px] truncate rounded bg-[#0A0A0E] px-1.5 py-0.5 font-mono text-[9.5px] text-[#FCA5A5]">
              {activeHotspot.regionLabel}
            </span>
          </div>
          <p className="mt-2 text-[11.5px] leading-relaxed text-[#D4D4D8]">
            {activeHotspot.explanation}
          </p>
        </div>
      </section>

      <div className="flex items-start gap-2.5 rounded-2xl border border-[#1E3B2F] bg-[#0B1712] p-3.5">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
        <div className="space-y-0.5">
          <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#34D399]">
            How to Verify For Real
          </div>
          <p className="text-[11.5px] leading-relaxed text-[#D1FAE5]/90">
            {currentCase.verifyTip}
          </p>
        </div>
      </div>
    </div>
  )
}
