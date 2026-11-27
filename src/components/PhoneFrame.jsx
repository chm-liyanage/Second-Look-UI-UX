import { useEffect } from 'react'
import { Camera, Eye, EyeOff, RotateCcw, Signal, Wifi, Battery } from 'lucide-react'
import { SCREENS } from '../data/scenarios'

export default function PhoneFrame({
  activeScreen,
  onSelectScreen,
  captureMode,
  onToggleCaptureMode,
  onResetDemo,
  children,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || event.target?.isContentEditable) {
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      const keyNum = Number(event.key)
      if (keyNum >= 1 && keyNum <= SCREENS.length) {
        onSelectScreen(SCREENS[keyNum - 1].id)
      } else if (event.key.toLowerCase() === 'c') {
        onToggleCaptureMode()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onSelectScreen, onToggleCaptureMode])

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-[#050506] px-0 py-0 sm:px-6 sm:py-8">
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 18%, rgba(228, 228, 231, 0.08), transparent 46%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-[920px] items-center justify-center gap-10">
        {!captureMode && (
          <aside className="hidden w-[280px] shrink-0 flex-col gap-4 lg:flex">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#26262E] bg-[#111114] px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E4E4E7]" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                  Interactive Prototype
                </span>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                SecondLook
              </h1>
              <p className="text-xs leading-relaxed text-[#A1A1AA]">
                Think Before You Click: five-second verification companion for spotting fake news,
                scam hooks, and post-click recovery.
              </p>
            </div>

            <div className="rounded-2xl border border-[#202028] bg-[#0D0D10] p-2.5">
              <div className="mb-2 flex items-center justify-between px-2 pt-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
                  7 Key Screens
                </span>
                <span className="font-mono text-[10px] text-[#52525B]">Keys 1–7</span>
              </div>
              <div className="flex flex-col gap-1">
                {SCREENS.map((screen) => {
                  const isActive = activeScreen === screen.id
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => onSelectScreen(screen.id)}
                      className={`flex items-start gap-3 rounded-xl px-2.5 py-2 text-left transition ${
                        isActive
                          ? 'border border-[#32323C] bg-[#17171D] text-[#FAFAFA]'
                          : 'border border-transparent text-[#A1A1AA] hover:bg-[#131317] hover:text-[#E4E4E7]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 font-mono text-[11px] ${
                          isActive ? 'text-[#FAFAFA]' : 'text-[#52525B]'
                        }`}
                      >
                        {screen.number}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-medium">{screen.label}</div>
                        <div className="truncate text-[11px] text-[#71717A]">
                          {screen.description}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={onToggleCaptureMode}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#26262E] bg-[#111114] px-3.5 py-2.5 text-xs font-medium text-[#D4D4D8] transition hover:border-[#3F3F4A] hover:text-white"
              >
                <Camera className="h-3.5 w-3.5 text-[#A1A1AA]" />
                <span>Clean Screenshot Mode (C)</span>
              </button>

              {onResetDemo && (
                <button
                  type="button"
                  onClick={onResetDemo}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#1E1E26] bg-[#0B0B0E] px-3.5 py-2 text-[11px] font-medium text-[#8E8E98] transition hover:border-[#32323E] hover:text-[#E4E4E7]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset Prototype State</span>
                </button>
              )}
            </div>
          </aside>
        )}

        <div className="relative flex w-full flex-col items-center sm:w-auto">
          {captureMode && (
            <button
              type="button"
              onClick={onToggleCaptureMode}
              className="mb-4 hidden items-center gap-2 rounded-full border border-[#26262E] bg-[#111114] px-3.5 py-1.5 text-xs font-medium text-[#D4D4D8] transition hover:border-[#3F3F4A] hover:text-white lg:inline-flex"
            >
              <Eye className="h-3.5 w-3.5 text-[#A1A1AA]" />
              <span>Show Screen Navigator (C)</span>
            </button>
          )}

          <div className="silver-bezel w-full p-0 sm:w-[404px] sm:rounded-[48px] sm:p-[7px] sm:shadow-[0_28px_90px_rgba(0,0,0,0.85)]">
            <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#09090B] sm:h-[830px] sm:min-h-0 sm:rounded-[41px] sm:border sm:border-[#23232A]">
              <div className="hidden shrink-0 items-center justify-between bg-[#09090B] px-7 pb-1.5 pt-3 sm:flex">
                <span className="font-mono text-[11px] font-medium text-[#E4E4E7]">9:41</span>
                <div className="h-[22px] w-[96px] rounded-full bg-[#050506] ring-1 ring-[#1D1D22]" />
                <div className="flex items-center gap-1.5 text-[#E4E4E7]">
                  <Signal className="h-3 w-3" />
                  <Wifi className="h-3 w-3" />
                  <Battery className="h-3.5 w-3.5" />
                </div>
              </div>

              <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>

              <div className="hidden shrink-0 justify-center bg-[#09090B] pb-2 pt-1 sm:flex">
                <div className="h-1 w-28 rounded-full bg-[#2E2E36]" />
              </div>
            </div>
          </div>

          {!captureMode && (
            <button
              type="button"
              onClick={onToggleCaptureMode}
              className="mt-3 hidden items-center gap-1.5 text-[11px] text-[#71717A] transition hover:text-[#D4D4D8] sm:inline-flex lg:hidden"
            >
              <EyeOff className="h-3 w-3" />
              <span>Toggle Clean View</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
