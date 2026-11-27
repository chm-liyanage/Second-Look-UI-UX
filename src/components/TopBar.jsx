import { LifeBuoy } from 'lucide-react'

function BrandMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect
        x="2.25"
        y="2.25"
        width="19.5"
        height="19.5"
        rx="6"
        stroke="url(#silverStroke)"
        strokeWidth="1.5"
      />
      <circle cx="10.25" cy="12" r="3.5" stroke="#F4F4F5" strokeWidth="1.5" />
      <path
        d="M13.5 9.2C14.7 9.9 15.5 10.9 15.5 12C15.5 13.1 14.7 14.1 13.5 14.8"
        stroke="#A1A1AA"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="silverStroke"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FAFAFA" />
          <stop offset="0.5" stopColor="#71717A" />
          <stop offset="1" stopColor="#D4D4D8" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function TopBar({ activeScreen, onOpenSos, onOpenHome, screenMeta }) {
  const isSosActive = activeScreen === 'sos'

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#1E1E24] bg-[#09090B]/92 px-4 py-3 backdrop-blur-md">
      <button
        type="button"
        onClick={onOpenHome}
        className="flex items-center gap-2.5 text-left"
      >
        <BrandMark />
        <div className="flex flex-col">
          <span className="text-[14px] font-semibold leading-none tracking-tight text-[#F4F4F5]">
            SecondLook
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#71717A]">
            {screenMeta?.label || 'Quick Check'}
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenSos}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition ${
          isSosActive
            ? 'border-[#F87171] bg-[#3B151B] text-[#FEE2E2]'
            : 'border-[#4D2027] bg-[#1E0F12] text-[#FCA5A5] hover:border-[#F87171] hover:bg-[#2A1317]'
        }`}
      >
        <LifeBuoy className="h-3 w-3 text-[#F87171]" />
        <span>SOS</span>
      </button>
    </header>
  )
}
