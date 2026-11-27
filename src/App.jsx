import { useCallback, useEffect, useMemo, useState } from 'react'
import PhoneFrame from './components/PhoneFrame'
import TopBar from './components/TopBar'
import BottomNav from './components/BottomNav'
import OnboardingScreen from './screens/OnboardingScreen'
import HomeScreen from './screens/HomeScreen'
import ScreenshotLabScreen from './screens/ScreenshotLabScreen'
import ShieldVaultScreen from './screens/ShieldVaultScreen'
import DrillScreen from './screens/DrillScreen'
import AlertsScreen from './screens/AlertsScreen'
import SosScreen from './screens/SosScreen'
import {
  SCREENS,
  SAMPLE_SCENARIOS,
  SHIELD_GUARDS,
  analyzeCustomInput,
} from './data/scenarios'

const STORAGE_KEY = 'secondlook_state_v1'

function createDefaultGuards() {
  return SHIELD_GUARDS.reduce((acc, item) => {
    acc[item.id] = item.defaultEnabled
    return acc
  }, {})
}

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export default function App() {
  const saved = useMemo(() => loadSavedState(), [])

  const [activeScreen, setActiveScreen] = useState('onboarding')
  const [activeAnalysis, setActiveAnalysis] = useState(null)
  const [recentChecks, setRecentChecks] = useState([
    { ...SAMPLE_SCENARIOS[0], checkedAt: 'Today, 09:12' },
    { ...SAMPLE_SCENARIOS[1], checkedAt: 'Today, 08:40' },
    { ...SAMPLE_SCENARIOS[2], checkedAt: 'Yesterday' },
  ])
  const [guards, setGuards] = useState(() => saved?.guards || createDefaultGuards())
  const [safeWord, setSafeWord] = useState(() => saved?.safeWord || 'SILVER-KANDY')
  const [drillBestScore, setDrillBestScore] = useState(() => saved?.drillBestScore || 0)
  const [sosTriageId, setSosTriageId] = useState(() => saved?.sosTriageId || 'otp')
  const [sosCheckedIds, setSosCheckedIds] = useState(() => saved?.sosCheckedIds || {})
  const [captureMode, setCaptureMode] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          guards,
          safeWord,
          drillBestScore,
          sosTriageId,
          sosCheckedIds,
        })
      )
    } catch {
    }
  }, [guards, safeWord, drillBestScore, sosTriageId, sosCheckedIds])

  const currentScreenMeta = useMemo(
    () => SCREENS.find((screen) => screen.id === activeScreen) || SCREENS[0],
    [activeScreen]
  )

  const enabledGuardsCount = useMemo(
    () => SHIELD_GUARDS.filter((item) => guards[item.id]).length,
    [guards]
  )

  const recordAndShowInline = useCallback((result) => {
    const stamped = { ...result, checkedAt: 'Just now' }
    setActiveAnalysis(stamped)
    setRecentChecks((prev) => {
      const filtered = prev.filter((item) => item.rawText !== stamped.rawText)
      return [stamped, ...filtered].slice(0, 6)
    })
    setActiveScreen('home')
  }, [])

  const handleAnalyzeText = useCallback(
    (rawText, preferredMode = 'auto') => {
      const result = analyzeCustomInput(rawText, preferredMode)
      recordAndShowInline(result)
    },
    [recordAndShowInline]
  )

  const handleSelectScreen = useCallback((screenId) => {
    setActiveScreen(screenId)
  }, [])

  const handleToggleCaptureMode = useCallback(() => {
    setCaptureMode((prev) => !prev)
  }, [])

  const handleToggleGuard = useCallback((guardId) => {
    setGuards((prev) => ({ ...prev, [guardId]: !prev[guardId] }))
  }, [])

  const handleToggleSosStep = useCallback((stepId) => {
    setSosCheckedIds((prev) => ({ ...prev, [stepId]: !prev[stepId] }))
  }, [])

  const handleResetSosSteps = useCallback((stepIds) => {
    setSosCheckedIds((prev) => {
      const next = { ...prev }
      for (const id of stepIds) {
        delete next[id]
      }
      return next
    })
  }, [])

  const handleResetDemo = useCallback(() => {
    setActiveScreen('onboarding')
    setActiveAnalysis(null)
    setRecentChecks([
      { ...SAMPLE_SCENARIOS[0], checkedAt: 'Today, 09:12' },
      { ...SAMPLE_SCENARIOS[1], checkedAt: 'Today, 08:40' },
      { ...SAMPLE_SCENARIOS[2], checkedAt: 'Yesterday' },
    ])
    setGuards(createDefaultGuards())
    setSafeWord('SILVER-KANDY')
    setDrillBestScore(0)
    setSosTriageId('otp')
    setSosCheckedIds({})
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
    }
  }, [])

  const showChrome = activeScreen !== 'onboarding'

  const renderScreen = () => {
    if (activeScreen === 'onboarding') {
      return (
        <OnboardingScreen
          onStart={() => handleSelectScreen('home')}
          onOpenSos={() => handleSelectScreen('sos')}
        />
      )
    }

    if (activeScreen === 'home') {
      return (
        <HomeScreen
          activeAnalysis={activeAnalysis}
          recentChecks={recentChecks}
          enabledGuardsCount={enabledGuardsCount}
          totalGuardsCount={SHIELD_GUARDS.length}
          onAnalyzeText={handleAnalyzeText}
          onSelectScenario={recordAndShowInline}
          onClearAnalysis={() => setActiveAnalysis(null)}
          onOpenRecent={(item) => setActiveAnalysis(item)}
          onOpenSos={() => handleSelectScreen('sos')}
          onOpenShield={() => handleSelectScreen('shield')}
        />
      )
    }

    if (activeScreen === 'lab') {
      return <ScreenshotLabScreen />
    }

    if (activeScreen === 'shield') {
      return (
        <ShieldVaultScreen
          guards={guards}
          onToggleGuard={handleToggleGuard}
          safeWord={safeWord}
          onUpdateSafeWord={setSafeWord}
        />
      )
    }

    if (activeScreen === 'drill') {
      return (
        <DrillScreen
          bestScore={drillBestScore}
          onCompleteDrill={(score) =>
            setDrillBestScore((prev) => Math.max(prev, score))
          }
          onOpenAlerts={() => handleSelectScreen('alerts')}
        />
      )
    }

    if (activeScreen === 'alerts') {
      return (
        <AlertsScreen
          onInspectSample={(sampleText) => handleAnalyzeText(sampleText, 'auto')}
        />
      )
    }

    return (
      <SosScreen
        triageId={sosTriageId}
        onSelectTriage={setSosTriageId}
        checkedIds={sosCheckedIds}
        onToggleStep={handleToggleSosStep}
        onResetSteps={handleResetSosSteps}
      />
    )
  }

  return (
    <PhoneFrame
      activeScreen={activeScreen}
      onSelectScreen={handleSelectScreen}
      captureMode={captureMode}
      onToggleCaptureMode={handleToggleCaptureMode}
      onResetDemo={handleResetDemo}
    >
      {showChrome && (
        <TopBar
          activeScreen={activeScreen}
          screenMeta={currentScreenMeta}
          onOpenHome={() => handleSelectScreen('home')}
          onOpenSos={() => handleSelectScreen('sos')}
        />
      )}

      <main
        key={activeScreen}
        className="screen-enter no-scrollbar flex-1 overflow-y-auto"
      >
        {renderScreen()}
      </main>

      {showChrome && (
        <BottomNav activeScreen={activeScreen} onNavigate={handleSelectScreen} />
      )}
    </PhoneFrame>
  )
}
