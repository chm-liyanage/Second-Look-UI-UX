export const SCREENS = [
  {
    id: 'onboarding',
    number: '01',
    label: 'Welcome',
    shortLabel: 'Start',
    description: 'Intro framing and five-second pause premise',
    navTab: null,
  },
  {
    id: 'home',
    number: '02',
    label: 'Quick Check',
    shortLabel: 'Check',
    description: 'All-in-one link X-Ray, rumor dossier, and safe verification',
    navTab: 'home',
  },
  {
    id: 'lab',
    number: '03',
    label: 'Screenshot Lab',
    shortLabel: 'Lab',
    description: 'Forensic X-Ray overlay exposing doctored slips & circulars',
    navTab: 'lab',
  },
  {
    id: 'shield',
    number: '04',
    label: 'Shield & Vault',
    shortLabel: 'Shield',
    description: 'Pause Guard switches, family safe word & verified portals',
    navTab: 'shield',
  },
  {
    id: 'drill',
    number: '05',
    label: 'Spot the Hook',
    shortLabel: 'Drill',
    description: 'Interactive chat simulator to tap traps inside real threads',
    navTab: 'drill',
  },
  {
    id: 'alerts',
    number: '06',
    label: 'Threat Radar',
    shortLabel: 'Radar',
    description: 'Editorial threat intel feed with live intensity meters',
    navTab: 'alerts',
  },
  {
    id: 'sos',
    number: '07',
    label: 'Already Clicked?',
    shortLabel: 'SOS',
    description: 'Triage-first dynamic recovery timeline for post-click action',
    navTab: null,
  },
]

export const SAMPLE_SCENARIOS = [
  {
    id: 'phishing-url',
    chipLabel: 'Phishing Link',
    mode: 'link',
    badgeLabel: 'High Risk',
    channel: 'SMS URL',
    sender: 'BOC-ALERT',
    timestamp: 'Just now',
    routeTo: 'scam',
    isSafe: false,
    rawText:
      'https://boc-verify-update.info/kyc-login?otp=required — Account locked in 2 hours. Confirm 6-digit OTP immediately.',
    verdict: {
      level: 'High Risk',
      tone: 'danger',
      score: 94,
      category: 'Spoofed Banking Domain',
      summary:
        'Disguises an unrelated .info domain with a bank prefix to capture login credentials and a live 6-digit OTP.',
    },
    urlParts: [
      {
        id: 'proto',
        label: 'Protocol',
        value: 'https://',
        status: 'neutral',
        note: 'The padlock only encrypts transit. Most modern phishing pages also run on free HTTPS.',
      },
      {
        id: 'host',
        label: 'Spoofed Host',
        value: 'boc-verify-update',
        status: 'danger',
        note: 'Combines a real bank acronym with hyphenated urgency words to impersonate an official portal.',
      },
      {
        id: 'tld',
        label: 'Extension',
        value: '.info',
        status: 'danger',
        note: 'Cheap generic extension. Official Sri Lankan banks operate on verified .lk or .com domains.',
      },
      {
        id: 'path',
        label: 'Query Trap',
        value: '/kyc-login?otp=required',
        status: 'warn',
        note: 'Routes directly into a fake verification form engineered to capture your live OTP.',
      },
    ],
    domainComparison: {
      received: 'boc-verify-update.info',
      official: 'boc.lk',
      hint: 'Always read the exact root domain immediately before the first single slash.',
    },
    flags: [
      {
        id: 'spoof-domain',
        label: 'Lookalike Domain',
        severity: 'high',
        phrase: 'boc-verify-update.info',
        explanation:
          'Registers brand keywords under a cheap .info extension that belongs to an attacker, not the bank.',
      },
      {
        id: 'urgency',
        label: 'Countdown Pressure',
        severity: 'high',
        phrase: 'locked in 2 hours',
        explanation:
          'Short deadlines are engineered to trigger panic so you tap before opening your real banking app.',
      },
      {
        id: 'otp-trap',
        label: 'OTP Harvesting',
        severity: 'high',
        phrase: 'Confirm 6-digit OTP',
        explanation:
          'One-time passcodes authorize real transactions. No bank KYC link legitimately collects them.',
      },
    ],
    safeSignals: [],
    safeAction:
      'Delete the SMS without tapping. Open your official banking app directly or type boc.lk yourself.',
  },
  {
    id: 'viral-school-rumor',
    chipLabel: 'Viral Circular',
    mode: 'rumor',
    badgeLabel: 'Rumor',
    channel: 'WhatsApp Forward',
    sender: 'Forwarded many times',
    timestamp: '14m ago',
    routeTo: 'rumor',
    isSafe: false,
    rawText:
      'BREAKING CIRCULAR: Ministry announces all schools closed from Monday for 4 days due to national grid maintenance. Confirmed by an insider. Forward to 5 parent groups immediately!',
    verdict: {
      level: 'Unverified Rumor',
      tone: 'warn',
      confidence: '18% Credibility',
      credibilityScore: 18,
      category: 'Recycled Viral Hoax',
      summary:
        'Manufactures urgency with an unnamed insider claim and chain-forwarding pressure while omitting any circular ID or date.',
    },
    claimVsReality: {
      claim:
        'All schools nationwide will close for four days starting Monday due to power grid maintenance.',
      reality:
        'No circular appears on moe.gov.lk or verified national newsrooms. Identical undated text forwards routinely resurface before exams.',
    },
    evidenceMatrix: [
      {
        id: 'source',
        label: 'Official Source',
        value: 'Missing',
        status: 'fail',
        detail: 'Cites an anonymous "insider" instead of a named ministry portal or gazette.',
      },
      {
        id: 'date',
        label: 'Date Stamp',
        value: 'None',
        status: 'fail',
        detail: 'Says only "from Monday" with no calendar date so the hoax can be recycled endlessly.',
      },
      {
        id: 'circular',
        label: 'Circular ID',
        value: 'Absent',
        status: 'fail',
        detail: 'Authentic Education Ministry notices always carry an official circular reference code.',
      },
      {
        id: 'hook',
        label: 'Chain Hook',
        value: 'Detected',
        status: 'warn',
        detail: 'Commands recipients to "Forward to 5 parent groups" to manufacture artificial panic.',
      },
    ],
    chatPreviewMeta: {
      groupName: 'Grade 12 Parents & Students',
      time: '09:42',
    },
    politeReply:
      'Hey everyone, paused to verify this before passing it on — there is no circular number, date, or notice on moe.gov.lk yet. Let us wait for official word from school before changing plans.',
  },
  {
    id: 'official-exam-portal',
    chipLabel: 'Official Portal',
    mode: 'link',
    badgeLabel: 'Safe',
    channel: 'Official Portal',
    sender: 'doenets.lk',
    timestamp: 'Verified',
    routeTo: 'scam',
    isSafe: true,
    rawText:
      'https://doenets.lk/examresults — Official G.C.E. A/L examination results release portal. Enter only your index number to view results.',
    verdict: {
      level: 'Verified Safe',
      tone: 'safe',
      score: 6,
      category: 'Authentic Government Portal',
      summary:
        'Resolves directly to the verified Department of Examinations domain with zero credential, OTP, or payment requests.',
    },
    urlParts: [
      {
        id: 'proto',
        label: 'Protocol',
        value: 'https://',
        status: 'safe',
        note: 'Encrypted HTTPS transport verified for the official host.',
      },
      {
        id: 'host',
        label: 'Verified Host',
        value: 'doenets',
        status: 'safe',
        note: 'Registered Department of Examinations host with no extra hyphens or spoofed suffixes.',
      },
      {
        id: 'tld',
        label: 'National TLD',
        value: '.lk',
        status: 'safe',
        note: 'Matches the official Sri Lankan institutional registry.',
      },
      {
        id: 'path',
        label: 'Read-Only Path',
        value: '/examresults',
        status: 'safe',
        note: 'Standard public lookup path containing no OTP, login, or download query.',
      },
    ],
    domainComparison: {
      received: 'doenets.lk',
      official: 'doenets.lk',
      hint: 'Exact match with the recognized official portal.',
    },
    flags: [],
    safeSignals: [
      {
        label: 'Verified Root Domain',
        detail: 'Matches doenets.lk directly with no lookalike dashes or redirects.',
      },
      {
        label: 'Zero Financial Traps',
        detail: 'Requests only a public exam index number — no OTPs, PINs, or card details.',
      },
      {
        label: 'No Executable Payload',
        detail: 'Opens a standard web page rather than prompting an .apk or .zip download.',
      },
    ],
    safeAction:
      'Safe to open and bookmark. Share this direct doenets.lk link instead of unverified screenshots.',
  },
]

export const SCREENSHOT_CASES = [
  {
    id: 'fake-receipt',
    tabLabel: 'Bank Slip',
    title: 'Doctored Transfer Receipt',
    category: 'Marketplace Payment Scam',
    verdict: 'Tampered Image · 3 Anomalies',
    mockType: 'receipt',
    verifyTip:
      'Never hand over items based on a WhatsApp screenshot. Open your own banking app and confirm the available balance increased.',
    hotspots: [
      {
        id: 'h1',
        number: '1',
        label: 'Font Weight Mismatch',
        severity: 'high',
        xClass: 'top-[29%] right-[14%]',
        regionLabel: 'Rs. 45,000.00',
        explanation:
          'The transfer amount uses a sharper, slightly taller font than the rest of the receipt — a classic tell of text edited over a low-res screenshot.',
      },
      {
        id: 'h2',
        number: '2',
        label: 'Invalid Reference Format',
        severity: 'high',
        xClass: 'top-[54%] right-[16%]',
        regionLabel: 'REF: #TX-990000',
        explanation:
          'Real CEFTS / SLIPS transfers generate a 12-to-16 digit bank reference code, never a placeholder pattern like #TX-990000.',
      },
      {
        id: 'h3',
        number: '3',
        label: 'Cropped Status & Time',
        severity: 'warn',
        xClass: 'bottom-[13%] left-[20%]',
        regionLabel: 'Status: Pending · 00:00',
        explanation:
          'The bottom timestamp shows a placeholder clock and "Pending" status — scammers cancel scheduled transfers immediately after taking the screenshot.',
      },
    ],
  },
  {
    id: 'fake-circular',
    tabLabel: 'Circular',
    title: 'Edited Ministry Notice',
    category: 'Viral Fake News Graphic',
    verdict: 'Recycled Notice · 3 Anomalies',
    mockType: 'circular',
    verifyTip:
      'Search the circular number on moe.gov.lk or check verified newsrooms before sharing any cropped notice image.',
    hotspots: [
      {
        id: 'c1',
        number: '1',
        label: 'Cropped Reference Header',
        severity: 'high',
        xClass: 'top-[13%] right-[15%]',
        regionLabel: 'Circular No: [Cropped]',
        explanation:
          'Official circulars display a dated file reference in the top corner. Cropping it hides that the notice is from a previous year.',
      },
      {
        id: 'c2',
        number: '2',
        label: 'Compression Halo Box',
        severity: 'high',
        xClass: 'top-[47%] left-[24%]',
        regionLabel: 'All schools closed Monday',
        explanation:
          'A faint solid rectangle behind the headline covers the original text of a real notice with a fabricated headline.',
      },
      {
        id: 'c3',
        number: '3',
        label: 'Missing Seal & Date',
        severity: 'warn',
        xClass: 'bottom-[14%] right-[18%]',
        regionLabel: 'Unsigned Footer',
        explanation:
          'Lacks a verifiable signatory title, official rubber stamp, and calendar year at the bottom of the letterhead.',
      },
    ],
  },
  {
    id: 'fake-giveaway',
    tabLabel: 'Giveaway Ad',
    title: 'Cloned Brand Giveaway',
    category: 'Social Impersonation Trap',
    verdict: 'Spoofed Profile · 3 Anomalies',
    mockType: 'giveaway',
    verifyTip:
      'Check the account handle spelling, follower history, and whether an official brand page actually posted the promotion.',
    hotspots: [
      {
        id: 'g1',
        number: '1',
        label: 'Lookalike Handle & Fake Tick',
        severity: 'high',
        xClass: 'top-[14%] left-[48%]',
        regionLabel: '@dialog_rewards_sl0',
        explanation:
          'Appends "_rewards_sl0" to a real telecom name and pastes a graphic checkmark inside the banner rather than a verified account badge.',
      },
      {
        id: 'g2',
        number: '2',
        label: 'Upfront Registration Fee',
        severity: 'high',
        xClass: 'top-[54%] right-[14%]',
        regionLabel: 'Pay Rs. 950 fee to claim',
        explanation:
          'Legitimate giveaways never ask winners to pay a "customs", "delivery", or "activation" fee to receive a prize.',
      },
      {
        id: 'g3',
        number: '3',
        label: 'Shortened External Link',
        severity: 'warn',
        xClass: 'bottom-[15%] left-[28%]',
        regionLabel: 'bit.ly/claim-iphone-lk',
        explanation:
          'Uses an opaque short link to hide a phishing page designed to steal card numbers and mobile OTPs.',
      },
    ],
  },
]

export const SHIELD_GUARDS = [
  {
    id: 'pause-delay',
    title: '5-Second Link Pause',
    subtitle: 'Shows domain X-Ray before opening external links from chat apps.',
    defaultEnabled: true,
    tag: 'Active Guard',
  },
  {
    id: 'apk-block',
    title: 'Block Chat .apk Installs',
    subtitle: 'Flags Android installer packages sent over WhatsApp or Telegram.',
    defaultEnabled: true,
    tag: 'Malware Defense',
  },
  {
    id: 'otp-shield',
    title: 'OTP Copy & Paste Alert',
    subtitle: 'Warns if you paste a 6-digit bank SMS code into an unrecognized site.',
    defaultEnabled: true,
    tag: 'Banking Guard',
  },
  {
    id: 'forward-friction',
    title: 'Forward Check Nudge',
    subtitle: 'Prompts a quick source check on messages marked "Forwarded many times".',
    defaultEnabled: false,
    tag: 'Rumor Brake',
  },
]

export const VERIFIED_DIRECTORY = [
  {
    id: 'dir-boc',
    name: 'Bank of Ceylon',
    category: 'Banks',
    domain: 'boc.lk',
    note: 'Official portal & mobile banking info',
  },
  {
    id: 'dir-combank',
    name: 'Commercial Bank',
    category: 'Banks',
    domain: 'combank.lk',
    note: 'Never asks for OTP via SMS links',
  },
  {
    id: 'dir-sampath',
    name: 'Sampath Bank',
    category: 'Banks',
    domain: 'sampath.lk',
    note: 'Official Vishwa banking domain',
  },
  {
    id: 'dir-moe',
    name: 'Ministry of Education',
    category: 'Gov',
    domain: 'moe.gov.lk',
    note: 'Verify official school circulars & holidays',
  },
  {
    id: 'dir-doenets',
    name: 'Dept. of Examinations',
    category: 'Gov',
    domain: 'doenets.lk',
    note: 'Authentic O/L & A/L exam notices & results',
  },
  {
    id: 'dir-cert',
    name: 'Sri Lanka CERT',
    category: 'Helplines',
    domain: 'cert.gov.lk',
    note: 'Report cyber scams & hacked accounts (101)',
  },
]

function parseUrlParts(rawUrl) {
  const lowerUrl = rawUrl.toLowerCase()
  const hasScheme = lowerUrl.startsWith('http://') || lowerUrl.startsWith('https://')
  const normalized = hasScheme ? rawUrl : `https://${rawUrl}`

  try {
    const parsed = new URL(normalized)
    const hostname = parsed.hostname.toLowerCase()
    const path = `${parsed.pathname}${parsed.search}` || '/'
    const isGovOrEdu =
      /\.(gov|edu|ac)\.[a-z]{2}$/i.test(hostname) ||
      /\.(gov|edu)$/i.test(hostname) ||
      hostname === 'doenets.lk' ||
      hostname.endsWith('.doenets.lk')
    const isSketchyTld = /\.(info|xyz|top|click|site|online|club|vip|tk|ml)$/i.test(hostname)

    const hostPieces = hostname.split('.')
    let tld = `.${hostPieces[hostPieces.length - 1]}`
    let hostCore = hostPieces.slice(0, -1).join('.')

    if (
      hostPieces.length >= 3 &&
      ['lk', 'uk', 'au', 'in', 'sg'].includes(hostPieces[hostPieces.length - 1]) &&
      ['gov', 'edu', 'ac', 'co', 'com', 'org'].includes(hostPieces[hostPieces.length - 2])
    ) {
      tld = `.${hostPieces.slice(-2).join('.')}`
      hostCore = hostPieces.slice(0, -2).join('.')
    }

    const hasHyphenTrap =
      hostCore.includes('-') &&
      /(bank|boc|combank|sampath|post|verify|secure|update|login)/i.test(hostCore)

    const protocolDisplay = parsed.protocol === 'http:' ? 'http://' : 'https://'

    return {
      hostname,
      isGovOrEdu,
      isSketchyTld,
      hasHyphenTrap,
      parts: [
        {
          id: 'proto',
          label: 'Protocol',
          value: protocolDisplay,
          status: isGovOrEdu ? 'safe' : parsed.protocol === 'http:' ? 'warn' : 'neutral',
          note:
            parsed.protocol === 'https:'
              ? 'Encrypted transport, though scammers also use free HTTPS certificates.'
              : 'Unencrypted HTTP connection — never enter sensitive details here.',
        },
        {
          id: 'host',
          label: hasHyphenTrap ? 'Spoofed Host' : 'Domain Host',
          value: hostCore || hostname,
          status: hasHyphenTrap ? 'danger' : isGovOrEdu ? 'safe' : 'neutral',
          note: hasHyphenTrap
            ? 'Hyphenated brand-and-action wording is a strong phishing signature.'
            : isGovOrEdu
              ? 'Matches a verified institutional host.'
              : 'Check spelling closely for swapped letters or extra dashes.',
        },
        {
          id: 'tld',
          label: 'Extension',
          value: tld,
          status: isSketchyTld ? 'danger' : isGovOrEdu ? 'safe' : 'neutral',
          note: isSketchyTld
            ? 'Low-cost generic extension frequently abused in SMS and WhatsApp phishing.'
            : isGovOrEdu
              ? 'Restricted institutional domain namespace.'
              : 'Standard extension; still confirm the brand owns the exact root.',
        },
        {
          id: 'path',
          label: 'Path',
          value: path.length > 26 ? `${path.slice(0, 26)}...` : path,
          status: /(otp|login|verify|kyc|pay|claim|card)/i.test(path)
            ? 'warn'
            : isGovOrEdu
              ? 'safe'
              : 'neutral',
          note: /(otp|login|verify|kyc|pay|claim|card)/i.test(path)
            ? 'Path keywords target credentials, payments, or account verification.'
            : 'No obvious credential-harvesting keywords inside the URL path.',
        },
      ],
    }
  } catch {
    return null
  }
}

export function analyzeCustomInput(inputText, preferredMode = 'auto') {
  const cleaned = inputText.trim()
  const lower = cleaned.toLowerCase()

  const matchedPreset = SAMPLE_SCENARIOS.find(
    (item) => item.rawText.toLowerCase() === lower
  )
  if (matchedPreset) {
    return matchedPreset
  }

  const urlRegex = new RegExp(
    '(https?:\\/\\/[^\\s]+|(?:[a-z0-9-]+\\.)+(?:lk|com|org|net|info|xyz|top|click|site|online|club|vip)(?:\\/[^\\s]*)?)',
    'i'
  )
  const urlMatch = cleaned.match(urlRegex)
  const parsedUrl = urlMatch ? parseUrlParts(urlMatch[0]) : null

  const rumorKeywords = [
    'forward to',
    'share with',
    'breaking',
    'circular',
    'insider',
    'confirmed by',
    'schools closed',
    'curfew',
    'rumor',
    'secret cure',
    'banned tomorrow',
    'whatsapp will charge',
  ]

  const scamChecks = [
    {
      id: 'custom-apk',
      label: 'Executable Installer File',
      regex: /([a-z0-9_.-]+\.(apk|exe|scr|zip))/i,
      explanation:
        'Installer attachments sent over chat can silently harvest SMS OTPs and hijack messaging apps.',
    },
    {
      id: 'custom-otp',
      label: 'Sensitive Code Request',
      regex: /(otp|pin|password|cvv|verification code|6-digit|login details)/i,
      explanation:
        'Requests credentials or one-time codes that legitimate institutions never ask you to share.',
    },
    {
      id: 'custom-urgency',
      label: 'Artificial Urgency',
      regex:
        /(urgent|immediately|within \d+ hours|suspended|blocked|locked|last chance|act now|right now|expires today)/i,
      explanation:
        'Pressures you to react within minutes so you skip checking an official source.',
    },
    {
      id: 'custom-money',
      label: 'Payment or Prize Hook',
      regex:
        /(transfer|rs\.?\s?\d+|lkr\s?\d+|\$\d+|processing fee|delivery fee|won a prize|lottery|claim your reward|alternate account|do not call)/i,
      explanation:
        'Targets urgent money transfers, upfront fees, or unexpected prize claims.',
    },
  ]

  const rumorHits = rumorKeywords.filter((word) => lower.includes(word))
  const triggeredFlags = []

  if (parsedUrl && (parsedUrl.isSketchyTld || parsedUrl.hasHyphenTrap)) {
    triggeredFlags.push({
      id: 'custom-domain',
      label: 'Suspicious Domain Pattern',
      severity: 'high',
      phrase: parsedUrl.hostname,
      explanation:
        'Combines non-standard domain extensions or hyphenated brand terms typical of spoofed pages.',
    })
  }

  for (const rule of scamChecks) {
    const match = cleaned.match(rule.regex)
    if (match) {
      triggeredFlags.push({
        id: rule.id,
        label: rule.label,
        severity: 'high',
        phrase: match[0],
        explanation: rule.explanation,
      })
    }
  }

  if (
    preferredMode === 'rumor' ||
    (rumorHits.length > 0 && triggeredFlags.length <= 1 && preferredMode !== 'link')
  ) {
    const hasDate = /\b(202[4-9]|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i.test(cleaned)
    const hasOfficialDomain = Boolean(parsedUrl && parsedUrl.isGovOrEdu)

    return {
      id: `custom-rumor-${Date.now()}`,
      chipLabel: 'Custom Forward',
      mode: 'rumor',
      badgeLabel: 'Rumor',
      channel: 'Pasted Forward',
      sender: 'User Submission',
      timestamp: 'Just now',
      routeTo: 'rumor',
      isSafe: false,
      rawText: cleaned,
      verdict: {
        level: 'Unverified Rumor',
        tone: 'warn',
        confidence: hasOfficialDomain ? '42% Credibility' : '22% Credibility',
        credibilityScore: hasOfficialDomain ? 42 : 22,
        category: 'Unverified Viral Claim',
        summary:
          'Displays unattributed breaking-news phrasing without verifiable official documentation.',
      },
      claimVsReality: {
        claim: cleaned.length > 145 ? `${cleaned.slice(0, 145)}...` : cleaned,
        reality:
          'No primary source citation or official notice number was found in this text. Verify directly on an official portal before forwarding.',
      },
      evidenceMatrix: [
        {
          id: 'source',
          label: 'Official Source',
          value: hasOfficialDomain ? 'Partial' : 'Missing',
          status: hasOfficialDomain ? 'warn' : 'fail',
          detail: hasOfficialDomain
            ? 'References an institutional domain, but confirm the exact notice directly.'
            : 'No verified government, school, or recognized newsroom link included.',
        },
        {
          id: 'date',
          label: 'Date Stamp',
          value: hasDate ? 'Present' : 'None',
          status: hasDate ? 'pass' : 'fail',
          detail: hasDate
            ? 'Includes a date reference — still verify it is not an old recycled screenshot.'
            : 'Undated claims are frequently recycled months or years later.',
        },
        {
          id: 'circular',
          label: 'Reference ID',
          value: 'Absent',
          status: 'fail',
          detail: 'No official circular number or verifiable document code detected.',
        },
        {
          id: 'hook',
          label: 'Chain Hook',
          value: rumorHits.length > 0 ? 'Detected' : 'Low',
          status: rumorHits.length > 0 ? 'warn' : 'pass',
          detail:
            rumorHits.length > 0
              ? `Flagged viral spread wording (${rumorHits.slice(0, 2).join(', ')}).`
              : 'No explicit chain-forwarding demand found, but still verify the claim.',
        },
      ],
      chatPreviewMeta: {
        groupName: 'Family & Class Group',
        time: '09:45',
      },
      politeReply:
        'Just took a second look before sharing this further — it does not link to an official notice or circular number yet. Let us double-check on an official channel before acting on it.',
    }
  }

  if (triggeredFlags.length === 0) {
    const isVerifiedSafe = Boolean(parsedUrl && parsedUrl.isGovOrEdu)
    return {
      id: `custom-safe-${Date.now()}`,
      chipLabel: 'Custom Check',
      mode: parsedUrl ? 'link' : 'auto',
      badgeLabel: 'Safe',
      channel: parsedUrl ? 'URL Inspection' : 'Pasted Text',
      sender: parsedUrl ? parsedUrl.hostname : 'Manual Check',
      timestamp: 'Just now',
      routeTo: 'scam',
      isSafe: true,
      rawText: cleaned,
      verdict: {
        level: isVerifiedSafe ? 'Verified Safe' : 'No Hooks Found',
        tone: 'safe',
        score: isVerifiedSafe ? 8 : 14,
        category: isVerifiedSafe
          ? 'Verified Institutional Link'
          : 'No Obvious Scam Patterns',
        summary: isVerifiedSafe
          ? 'Points to a restricted institutional domain and contains zero credential, payment, or urgency traps.'
          : 'No spoofed extensions, OTP demands, executable attachments, or urgent transfer hooks were detected.',
      },
      urlParts: parsedUrl ? parsedUrl.parts : null,
      domainComparison: parsedUrl
        ? {
            received: parsedUrl.hostname,
            official: parsedUrl.hostname,
            hint: isVerifiedSafe
              ? 'Restricted institutional domain with no suspicious query flags.'
              : 'No known lookalike spoof detected; still confirm you recognize the sender.',
          }
        : null,
      flags: [],
      safeSignals: [
        {
          label: 'Zero Credential Traps',
          detail: 'No requests for OTP codes, PINs, passwords, or debit card CVVs.',
        },
        {
          label: 'No Panic Deadlines',
          detail: 'Does not threaten immediate account suspension or demand instant transfers.',
        },
        {
          label: parsedUrl ? 'Clean URL Structure' : 'No Risky File Extensions',
          detail: parsedUrl
            ? 'No cheap phishing extensions or disguised login query strings found.'
            : 'No .apk or .zip executable payloads detected in the message.',
        },
      ],
      safeAction:
        'Looks clean based on structure. As a habit, still verify unexpected requests directly with the person or official app.',
    }
  }

  const isHighRisk =
    triggeredFlags.length >= 2 ||
    Boolean(parsedUrl && (parsedUrl.isSketchyTld || parsedUrl.hasHyphenTrap))
  const computedScore = Math.min(97, 54 + triggeredFlags.length * 16)

  return {
    id: `custom-scam-${Date.now()}`,
    chipLabel: 'Custom Check',
    mode: parsedUrl ? 'link' : 'auto',
    badgeLabel: isHighRisk ? 'High Risk' : 'Suspicious',
    channel: parsedUrl ? 'URL Inspection' : 'Pasted Message',
    sender: parsedUrl ? parsedUrl.hostname : 'Manual Check',
    timestamp: 'Just now',
    routeTo: 'scam',
    isSafe: false,
    rawText: cleaned,
    verdict: {
      level: isHighRisk ? 'High Risk' : 'Suspicious',
      tone: isHighRisk ? 'danger' : 'warn',
      score: computedScore,
      category: parsedUrl
        ? 'Suspicious Link & Phishing Signals'
        : 'Social Engineering Indicators',
      summary: isHighRisk
        ? 'Multiple high-risk manipulation signals detected. Avoid tapping links, installing files, or replying with codes.'
        : 'Flagged a common scam indicator that warrants verifying through an official channel first.',
    },
    urlParts: parsedUrl ? parsedUrl.parts : null,
    domainComparison: parsedUrl
      ? {
          received: parsedUrl.hostname,
          official: 'Verify via official app or .lk/.com site',
          hint: 'Never trust a brand name inside a hyphenated URL — check the root domain.',
        }
      : null,
    flags: triggeredFlags,
    safeSignals: [],
    safeAction:
      'Do not click links or share codes. Verify independently via the official app or a direct phone call.',
  }
}

export const DRILL_ROUNDS = [
  {
    id: 'drill-1',
    roundNumber: 1,
    appType: 'SMS',
    contactName: 'SLPost-Delivery',
    contactSubtitle: 'Text Message · Today 11:04',
    avatarInitials: 'SP',
    prompt: 'Tap the exact element inside this SMS that exposes the scam.',
    bubbles: [
      {
        id: 'b1',
        kind: 'text',
        text: 'Your parcel #LK8842 is held at the Colombo sorting hub due to an incomplete street code.',
        isHook: false,
        feedback:
          'Realistic parcel IDs and local hub names are copied to sound routine, not the core giveaway.',
      },
      {
        id: 'b2',
        kind: 'link',
        title: 'Confirm redelivery fee (Rs. 350)',
        url: 'slpost-track-lk.xyz/pay',
        isHook: true,
        feedback:
          'Sharp eye. National postal services never collect debit card payments on generic .xyz domains.',
      },
      {
        id: 'b3',
        kind: 'text',
        text: 'Reply STOP to mute delivery updates.',
        isHook: false,
        feedback:
          'Fake opt-out footers are added to mimic automated corporate alerts.',
      },
    ],
  },
  {
    id: 'drill-2',
    roundNumber: 2,
    appType: 'WhatsApp',
    contactName: 'Family Group',
    contactSubtitle: '+94 77 419 8820 · Forwarded',
    avatarInitials: 'FG',
    prompt: 'A wedding invite drops in chat. Tap the dangerous element.',
    bubbles: [
      {
        id: 'b1',
        kind: 'text',
        text: 'Warm greetings! We invite your family to our wedding ceremony next Sunday in Kandy.',
        isHook: false,
        feedback:
          'Friendly social language is camouflage designed to keep you from checking the attachment.',
      },
      {
        id: 'b2',
        kind: 'attachment',
        fileName: 'Wedding_Invitation_Card.apk',
        fileMeta: '4.2 MB · Android Package',
        isHook: true,
        feedback:
          'Spot on. An .apk is an Android app installer, not a PDF or photo — opening it installs OTP-stealing spyware.',
      },
      {
        id: 'b3',
        kind: 'text',
        text: 'Open the card above for venue map and reception time.',
        isHook: false,
        feedback:
          'Prompting you to open an invite is normal — the .apk file extension is the real trap.',
      },
    ],
  },
  {
    id: 'drill-3',
    roundNumber: 3,
    appType: 'Instagram DM',
    contactName: 'uni_grant_sl_official',
    contactSubtitle: 'Message Request · 2h ago',
    avatarInitials: 'UG',
    prompt: 'You receive a student scholarship DM. Tap the definitive red flag.',
    bubbles: [
      {
        id: 'b1',
        kind: 'text',
        text: 'Congratulations! Your profile qualified for the 2026 Digital Student Grant (Rs. 45,000).',
        isHook: false,
        feedback:
          'Unsolicited grants are suspicious, though the clearest proof of card theft comes in the next line.',
      },
      {
        id: 'b2',
        kind: 'text',
        text: 'Send your debit card number, expiry date, and 3-digit CVV to release your deposit today.',
        isHook: true,
        feedback:
          'Exactly right. Receiving a transfer only ever requires a bank account number — never a card CVV.',
      },
      {
        id: 'b3',
        kind: 'text',
        text: 'Support desk hours: Monday to Friday, 9 AM – 5 PM.',
        isHook: false,
        feedback:
          'Routine office hours are included to make the DM read like a real institution.',
      },
    ],
  },
]

export const TRENDING_ALERTS = [
  {
    id: 'alert-apk-invite',
    category: 'WhatsApp',
    severity: 'High',
    intensity: 94,
    vectorTag: 'Malicious .apk',
    title: 'Fake Wedding & Event ".apk" Invites',
    updated: 'Active today',
    summary:
      'Hijacked contacts send an Android installer disguised as a digital wedding card or school notice.',
    howItWorks:
      'Once installed, the hidden app requests SMS permissions and forwards your banking OTPs to attackers while auto-spamming your contacts.',
    ruleToStaySafe:
      'Never open .apk or .zip files received in chat. Real cards are images, PDFs, or plain text.',
    samplePrompt:
      'Dear friend, you are invited to our family ceremony! Open Wedding_Card_Official.apk immediately to confirm your seat.',
  },
  {
    id: 'alert-task-scam',
    category: 'Social',
    severity: 'High',
    intensity: 87,
    vectorTag: 'Advance-Fee Trap',
    title: 'Part-Time "Like & Review" Task Traps',
    updated: 'Trending',
    summary:
      'Telegram and WhatsApp recruiters pay a small starter payout, then lock earnings behind escalating "VIP deposits".',
    howItWorks:
      'Paying Rs. 1,000 early builds false trust. Once you deposit larger amounts to unlock "VIP tiers", withdrawals are permanently frozen.',
    ruleToStaySafe:
      'Legitimate remote work never requires you to deposit your own money to unlock wages.',
    samplePrompt:
      'Earn Rs. 8,500 daily from home by liking YouTube videos! Transfer a refundable Rs. 5,000 processing fee to unlock VIP tasks right now.',
  },
  {
    id: 'alert-kyc-sms',
    category: 'SMS',
    severity: 'High',
    intensity: 82,
    vectorTag: 'Lookalike URL',
    title: '2-Hour Account Suspension & KYC Links',
    updated: 'Active this week',
    summary:
      'Spoofed sender IDs mimic local banks or couriers threatening immediate account freezes unless you verify online.',
    howItWorks:
      'The link opens a cloned banking login screen that captures your username, password, and live 6-digit OTP in real time.',
    ruleToStaySafe:
      'Ignore links inside urgent SMS alerts. Open your official banking app directly.',
    samplePrompt:
      'https://boc-verify-update.info/kyc-login?otp=required — Account locked in 2 hours. Confirm 6-digit OTP immediately.',
  },
  {
    id: 'alert-hijacked-friend',
    category: 'WhatsApp',
    severity: 'Medium',
    intensity: 71,
    vectorTag: 'Impersonation',
    title: 'Hijacked Friend Asking for Urgent Cash',
    updated: '2 days ago',
    summary:
      'Attackers take over a friend’s WhatsApp and message everyone requesting urgent clinic or bill transfers.',
    howItWorks:
      'They claim low battery or a broken mic specifically so you will not make a voice call and recognize a stranger.',
    ruleToStaySafe:
      'Always confirm emergency cash requests with a direct phone call before transferring.',
    samplePrompt:
      'Machan my banking app is locked and I am stuck at a clinic. Transfer Rs. 15,000 to this alternate account right now, please do not call I have low battery.',
  },
  {
    id: 'alert-school-hoax',
    category: 'WhatsApp',
    severity: 'Medium',
    intensity: 64,
    vectorTag: 'Viral Hoax',
    title: 'Undated Official Circular Hoaxes',
    updated: '4 days ago',
    summary:
      'Recycled urgent forwards announcing sudden school closures, exam delays, or utility shutdowns.',
    howItWorks:
      'Dates and circular numbers are stripped out and replaced with "Forward to 5 groups" prompts to manufacture panic.',
    ruleToStaySafe:
      'Check moe.gov.lk or verified national news bulletins before forwarding any breaking circular.',
    samplePrompt:
      'BREAKING CIRCULAR: Ministry announces all schools closed from Monday for 4 days due to national grid maintenance. Confirmed by an insider. Forward to 5 parent groups immediately!',
  },
]

export const SOS_TRIAGE_MODES = [
  {
    id: 'link',
    label: 'Only tapped a link',
    shortLabel: 'Tapped Link',
    reassurance:
      'Breathe — simply opening a web page rarely compromises a modern phone if you entered nothing and installed nothing.',
  },
  {
    id: 'otp',
    label: 'Entered OTP / Card',
    shortLabel: 'Shared OTP / Card',
    reassurance:
      'Act immediately in the exact order below — freezing your card and resetting access stops active transfers.',
  },
  {
    id: 'apk',
    label: 'Installed an .apk',
    shortLabel: 'Opened .apk File',
    reassurance:
      'Cut network access first so the app cannot forward incoming SMS OTPs while you remove it cleanly.',
  },
]

export const SOS_CHECKLIST = [
  {
    id: 'sos-airplane',
    window: '0–1 min',
    title: 'Switch on Airplane Mode right now',
    detail:
      'Cuts Wi-Fi and mobile data immediately so a malicious .apk cannot relay SMS OTPs or remotely control sessions.',
    appliesTo: ['apk'],
  },
  {
    id: 'sos-close-tab',
    window: '0–1 min',
    title: 'Close the browser tab & clear site data',
    detail:
      'Leave the spoofed page immediately without typing anything. Clear recent browser cookies and history for that site.',
    appliesTo: ['link'],
  },
  {
    id: 'sos-bank',
    window: '1–3 min',
    title: 'Freeze your card & call your bank hotline',
    detail:
      'Temporarily lock your card inside the official banking app and call the 24/7 hotline printed on the back of your card.',
    appliesTo: ['otp', 'apk'],
  },
  {
    id: 'sos-uninstall',
    window: '2–5 min',
    title: 'Uninstall the unknown app in Settings',
    detail:
      'Go to Phone Settings > Apps, sort by recently installed, uninstall the suspicious app (even if it has a blank icon), then run Play Protect.',
    appliesTo: ['apk'],
  },
  {
    id: 'sos-whatsapp',
    window: '3–5 min',
    title: 'Check WhatsApp Linked Devices & 2FA',
    detail:
      'Open WhatsApp > Settings > Linked Devices and log out any unrecognized desktop or web session. Enable Two-Step Verification.',
    appliesTo: ['link', 'otp', 'apk'],
  },
  {
    id: 'sos-passwords',
    window: '5–10 min',
    title: 'Reset your password & any reused logins',
    detail:
      'Change the exposed password immediately from a clean browser, starting with your primary email and banking apps.',
    appliesTo: ['otp', 'apk'],
  },
  {
    id: 'sos-verify-downloads',
    window: '5–10 min',
    title: 'Confirm nothing auto-downloaded',
    detail:
      'Open your browser Downloads folder and delete any unexpected .apk or .zip file without tapping to open it.',
    appliesTo: ['link'],
  },
  {
    id: 'sos-warn',
    window: 'Final Step',
    title: 'Block the sender & warn close contacts',
    detail:
      'Report and block the scammer thread. If your account was touched, drop a quick heads-up so friends ignore fake transfer messages.',
    appliesTo: ['link', 'otp', 'apk'],
  },
]
