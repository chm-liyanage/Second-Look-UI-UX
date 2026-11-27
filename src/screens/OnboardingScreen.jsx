import { ArrowRight, Eye, ShieldAlert, MessageSquareWarning, LifeBuoy } from 'lucide-react'

function EmblemLarge() {
  return (
    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#2E2E38] bg-[#111115] shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-60"
        style={{
          background:
            'linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 55%)',
        }}
      />
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="2.25"
          y="2.25"
          width="19.5"
          height="19.5"
          rx="6"
          stroke="url(#onboardSilver)"
          strokeWidth="1.4"
        />
        <circle cx="10.25" cy="12" r="3.6" stroke="#FAFAFA" strokeWidth="1.5" />
        <path
          d="M13.6 9.1C14.85 9.85 15.65 10.88 15.65 12C15.65 13.12 14.85 14.15 13.6 14.9"
          stroke="#A1A1AA"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="onboardSilver"
            x1="2"
            y1="2"
            x2="22"
            y2="22"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFFFFF" />
            <stop offset="0.5" stopColor="#71717A" />
            <stop offset="1" stopColor="#E4E4E7" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

const PILLARS = [
  {
    icon: ShieldAlert,
    title: 'Dissect Scam Hooks',
    detail: 'Spots spoofed domains, false urgency, and OTP traps inside texts or links.',
  },
  {
    icon: MessageSquareWarning,
    title: 'Check Viral Forwards',
    detail: 'Compares claims against reality with calm replies built for family chats.',
  },
  {
    icon: LifeBuoy,
    title: 'Recover Fast If Clicked',
    detail: 'Clear step-by-step lockdown actions when a bad tap already happened.',
  },
]

export default function OnboardingScreen({ onStart, onOpenSos }) {
  return (
    <div className="relative flex min-h-full flex-col justify-between gap-6 px-5 pb-6 pt-8">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(228,228,231,0.12), transparent 68%)',
        }}
      />

      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <EmblemLarge />
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#26262E] bg-[#121216] px-3 py-1">
            <Eye className="h-3 w-3 text-[#D4D4D8]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
              Digital Resilience
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            SecondLook
          </p>
          <h1 className="text-[28px] font-semibold leading-[1.14] tracking-tight text-[#FAFAFA]">
            Five seconds between a tap and a trap.
          </h1>
          <p className="text-[13px] leading-relaxed text-[#A1A1AA]">
            Scams and fake news rely on split-second panic. Paste any link, SMS, or WhatsApp
            forward to see the manipulation before you react.
          </p>
        </div>

        <div className="space-y-2.5">
          {PILLARS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="silver-card-sheen flex items-start gap-3.5 rounded-2xl border border-[#222229] px-3.5 py-3"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#2A2A33] bg-[#131318]">
                  <Icon className="h-4 w-4 text-[#E4E4E7]" strokeWidth={1.8} />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <h2 className="text-[13px] font-medium text-[#F4F4F5]">{item.title}</h2>
                  <p className="text-[11.5px] leading-snug text-[#A1A1AA]">{item.detail}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="relative z-10 space-y-2.5 pt-1">
        <button
          type="button"
          onClick={onStart}
          className="silver-button flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold shadow-[0_8px_24px_rgba(255,255,255,0.08)] transition active:scale-[0.99]"
        >
          <span>Start Checking</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onOpenSos}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#2A1D20] bg-[#161012] px-4 py-2.5 text-xs font-medium text-[#FCA5A5] transition hover:border-[#4A252B] hover:bg-[#1E1316]"
        >
          <LifeBuoy className="h-3.5 w-3.5" />
          <span>Already clicked a suspicious link? Open SOS</span>
        </button>
      </div>
    </div>
  )
}
