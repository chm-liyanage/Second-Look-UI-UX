import { ScanSearch, ScanEye, ShieldCheck, Crosshair, Radio } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Check', icon: ScanSearch },
  { id: 'lab', label: 'Lab', icon: ScanEye },
  { id: 'shield', label: 'Shield', icon: ShieldCheck },
  { id: 'drill', label: 'Drill', icon: Crosshair },
  { id: 'alerts', label: 'Radar', icon: Radio },
]

export default function BottomNav({ activeScreen, onNavigate }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="z-20 shrink-0 border-t border-[#1E1E24] bg-[#09090B]/95 px-2 pb-4 pt-2 backdrop-blur-md"
    >
      <div className="grid grid-cols-5 gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeScreen === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`group relative flex flex-col items-center justify-center gap-1 rounded-xl py-2 transition ${
                isActive
                  ? 'bg-[#17171D] text-[#FAFAFA]'
                  : 'text-[#71717A] hover:bg-[#111115] hover:text-[#D4D4D8]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 h-[2px] w-5 rounded-full bg-gradient-to-r from-[#71717A] via-[#FAFAFA] to-[#71717A]" />
              )}
              <Icon
                className={`h-[17px] w-[17px] transition ${
                  isActive ? 'text-[#FAFAFA]' : 'text-[#71717A] group-hover:text-[#D4D4D8]'
                }`}
                strokeWidth={isActive ? 2.1 : 1.75}
              />
              <span className="text-[9.5px] font-medium tracking-wide">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
