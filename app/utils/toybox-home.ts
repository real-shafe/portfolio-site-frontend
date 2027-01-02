// Interactive Obsidian Gravity Toybox + hidden Breakout/Pinball mini-game for shafe.dev.
// Self-contained client module with clean teardown for Nuxt SPA navigation.

export interface PortfolioProject {
  id: string
  num: string
  name: string
  kind: string
  category: string
  tags: string[]
  href: string
  repo: string | null
  thumb: string
  thumbHi: string
  accent: string
  text: string
  fact: string
}

export interface PortfolioProfile {
  name: string
  domain: string
  tagline: string
  avatar: string
  links: Array<{ id: 'github' | 'discord' | 'twitter'; label: string; handle: string; href: string }>
}

export const PROFILE: PortfolioProfile = {
  name: 'Shafe',
  domain: 'shafe.dev',
  tagline: 'I orchestrate computers to do cool stuff.\nInterested in LLMs, languages, interface design, and smart engineering',
  avatar: '/images/shafe-avatar.jpg',
  links: [
    { id: 'github', label: 'GitHub', handle: 'real-shafe', href: 'https://github.com/real-shafe' },
    { id: 'discord', label: 'Discord', handle: 'hex5e', href: 'https://discord.com/users/hex5e' },
    { id: 'twitter', label: 'Twitter', handle: '@shafe__', href: 'https://x.com/shafe__' },
  ],
}

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'wheek-havoc',
    num: '01',
    name: 'Wheek Havoc',
    kind: 'Browser game, Three.js',
    category: 'Games',
    tags: ['Three.js', '3D', 'Roguelite'],
    href: 'https://wheek-havoc.shafe.dev',
    repo: 'https://github.com/real-shafe/wheek-havoc',
    thumb: '/images/projects/wheek-havoc-640.webp',
    thumbHi: '/images/projects/wheek-havoc-1200.webp',
    accent: '#d97706',
    text: 'A campy first-person roguelite. A guinea pig punches its way out of a lab of robot scientists.',
    fact: 'First-person 3D in Three.js',
  },
  {
    id: 'shatterfield',
    num: '02',
    name: 'Shatterfield',
    kind: 'Browser game, Three.js',
    category: 'Games',
    tags: ['Three.js', '3D', 'Arcade'],
    href: 'https://shatterfield.shafe.dev',
    repo: 'https://github.com/real-shafe/shatterfield',
    thumb: '/images/projects/shatterfield-640.webp',
    thumbHi: '/images/projects/shatterfield-1200.webp',
    accent: '#e11d48',
    text: 'A 3D arcade shooter set in an asteroid field. Fly an interceptor and break rocks before impact.',
    fact: 'Procedural fracturing in WebGL',
  },
  {
    id: 'weasel-run',
    num: '03',
    name: 'Weasel Run',
    kind: 'Browser game',
    category: 'Games',
    tags: ['Canvas 2D', 'Arcade', 'Platformer'],
    href: 'https://weasel-run.shafe.dev',
    repo: 'https://github.com/real-shafe/weasel-run',
    thumb: '/images/projects/weasel-run-640.webp',
    thumbHi: '/images/projects/weasel-run-1200.webp',
    accent: '#0284c7',
    text: 'An endless one-button platformer with four weasels and eight biomes.',
    fact: 'One-button jump & double-jump',
  },
  {
    id: 'cbus-run',
    num: '04',
    name: 'Cbus Skate',
    kind: 'Browser game, Three.js',
    category: 'Games',
    tags: ['Three.js', '3D', 'GIS'],
    href: 'https://cbus-skate.shafe.dev',
    repo: 'https://github.com/real-shafe/cbus-skate',
    thumb: '/images/projects/cbus-skate-640.webp',
    thumbHi: '/images/projects/cbus-skate-1200.webp',
    accent: '#ea580c',
    text: 'A 2.3-mile longboard run through Columbus, Ohio, from the Short North arches to COSI.',
    fact: 'Rebuilt from OpenStreetMap, lidar and USGS elevation',
  },
  {
    id: 'isma-wajma',
    num: '05',
    name: 'Isma Wajma',
    kind: 'Browser game, ElevenLabs',
    category: 'Language',
    tags: ['Arabic', 'ElevenLabs', 'Audio'],
    href: 'https://isma-wajma.shafe.dev',
    repo: null,
    thumb: '/images/projects/isma-wajma-640.webp',
    thumbHi: '/images/projects/isma-wajma-1200.webp',
    accent: '#0d9488',
    text: 'A listening game for the Arabic alphabet. Letters fall while a voice calls one out, with look-alikes and joined pairs mixed in.',
    fact: 'Spoken Arabic letter recognition',
  },
  {
    id: 'banterton',
    num: '06',
    name: 'Banterton Demo',
    kind: 'Browser game, Three.js',
    category: 'Language',
    tags: ['Three.js', '10 languages', 'Audio'],
    href: 'https://banterton-demo.shafe.dev',
    repo: null,
    thumb: '/images/projects/banterton-demo-640.webp',
    thumbHi: '/images/projects/banterton-demo-1200.webp',
    accent: '#65a30d',
    text: 'A listening game with no written words, in ten languages. Hear a request in a small 3D world and do it by hand: tap, drag or pour.',
    fact: 'Six 3D worlds, ten languages',
  },
  {
    id: 'tiny-llm',
    num: '07',
    name: 'Short Story LLM',
    kind: 'PyTorch, runs in the browser',
    category: 'Sims & ML',
    tags: ['PyTorch', 'ML', 'Web Worker'],
    href: 'https://tiny-llm.shafe.dev',
    repo: 'https://github.com/real-shafe/tiny_llm',
    thumb: '/images/projects/tiny-llm-640.webp',
    thumbHi: '/images/projects/tiny-llm-1200.webp',
    accent: '#4f46e5',
    text: 'A small GPT I trained from scratch on TinyStories. It continues a story you start, with weights running locally.',
    fact: '3M parameters, 6 MB fp16 weights',
  },
  {
    id: 'spanish-anki',
    num: '08',
    name: 'Spanish conjugation decks',
    kind: 'Python, Anki',
    category: 'Language',
    tags: ['Python', 'Spanish', 'Anki'],
    href: 'https://spanish-anki.shafe.dev',
    repo: 'https://github.com/real-shafe/spanish-conjugation-anki',
    thumb: '/images/projects/spanish-anki-640.webp',
    thumbHi: '/images/projects/spanish-anki-1200.webp',
    accent: '#b45309',
    text: 'A free Anki deck of 9,000+ Spanish verb conjugation cloze cards, each paired with an example sentence.',
    fact: '9,000+ searchable cloze cards',
  },
  {
    id: 'arabic-sound-lab',
    num: '09',
    name: 'Arabic Sound Lab',
    kind: 'Pronunciation guide and ear test, ElevenLabs',
    category: 'Language',
    tags: ['Arabic', 'ElevenLabs', 'Audio'],
    href: 'https://arabic-sound-lab.shafe.dev',
    repo: 'https://github.com/real-shafe/arabic-sound-lab',
    thumb: '/images/projects/arabic-sound-lab-640.webp',
    thumbHi: '/images/projects/arabic-sound-lab-1200.webp',
    accent: '#7c3aed',
    text: 'The sounds of Modern Standard Arabic laid out from lips to throat, with minimal pairs and two synthetic voices.',
    fact: '412 audio clips, offline-capable',
  },
  {
    id: 'arabic-keyboard-drill',
    num: '10',
    name: 'Arabic Keyboard Drill',
    kind: 'Typing quiz, ElevenLabs',
    category: 'Language',
    tags: ['Arabic', 'ElevenLabs', 'Audio'],
    href: 'https://arabic-keyboard-drill.shafe.dev',
    repo: 'https://github.com/real-shafe/arabic-keyboard-drill',
    thumb: '/images/projects/arabic-keyboard-drill-640.webp',
    thumbHi: '/images/projects/arabic-keyboard-drill-1200.webp',
    accent: '#0891b2',
    text: 'A quiz for the iOS Arabic keyboard layout that repeats missed keys and speaks each letter name in Arabic.',
    fact: 'Adaptive miss-drilling + voice',
  },
  {
    id: 'newton-sim',
    num: '11',
    name: 'Newton Force Law Sim',
    kind: 'Browser sim, Python',
    category: 'Sims & ML',
    tags: ['Python', 'Physics', 'Canvas 2D'],
    href: 'https://newton-sim.shafe.dev',
    repo: 'https://github.com/real-shafe/newton-force-law-sim',
    thumb: '/images/projects/newton-sim-640.webp',
    thumbHi: '/images/projects/newton-sim-1200.webp',
    accent: '#059669',
    text: 'A spring-mass physics sandbox with selectable forces, numerical integrators and collision rules.',
    fact: 'Ported from simulation.py, live energy chart',
  },
  {
    id: 'five-words',
    num: '12',
    name: '10 Daily Words',
    kind: 'Daily vocabulary, Claude API',
    category: 'Language',
    tags: ['Vocabulary', 'Claude API', 'Daily'],
    href: 'https://five-words.shafe.dev',
    repo: null,
    thumb: '/images/projects/five-words-640.webp',
    thumbHi: '/images/projects/five-words-1200.webp',
    accent: '#64748b',
    text: 'Ten words, phrases or idioms a day to explain in plain language. Claude judges whether each explanation is correct.',
    fact: 'Definitions with word origins',
  },
]

const SOCIAL_ICONS: Record<string, string> = {
  github: '<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
  discord: '<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.26a18.3 18.3 0 0 0-5.48 0c-.17-.4-.41-.88-.62-1.26a.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.04-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13 12.3 12.3 0 0 1-1.87.9.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/></svg>',
  twitter: '<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
}

export interface ToyboxRefs {
  worldEl: HTMLElement
  fxBack: HTMLCanvasElement
  fxFront: HTMLCanvasElement
  tidyControls: HTMLElement
  tidyBtn: HTMLButtonElement
  soundBtn: HTMLButtonElement
  scoreHud: HTMLElement
  scoreNumEl: HTMLElement
  waveNumEl: HTMLElement
  bestBlock: HTMLElement
  bestNumEl: HTMLElement
  comboBadge: HTMLElement
  comboTrack: HTMLElement
  comboFill: HTMLElement
  sheetEl: HTMLElement
  sheetBar: HTMLElement
  sheetMeta: HTMLElement
  sheetBody: HTMLElement
  sheetFoot: HTMLElement
  sheetClose: HTMLButtonElement
}

export function mountToyboxHome(refs: ToyboxRefs): () => void {
  const {
    worldEl, fxBack, fxFront, tidyControls, tidyBtn, soundBtn,
    scoreHud, scoreNumEl, waveNumEl, bestBlock, bestNumEl,
    comboBadge, comboTrack, comboFill,
    sheetEl, sheetBar, sheetMeta, sheetBody, sheetFoot, sheetClose,
  } = refs

  const backCtx = fxBack.getContext('2d')!
  const frontCtx = fxFront.getContext('2d')!

  const CFG = {
    gravity: 1350,
    bounce: 0.81,
    friction: 0.13,
    airDrag: 0.25,
    grabStiff: 360,
    throwBoost: 1.3,
    cardScale: 1,
    puckScale: 0.88,
    zoomDelaySec: 15.0,
    zoomDurationSec: 12.0,
    comboWindowMs: 4200,
  }

  let disposed = false
  let rafId = 0

  let phase: 'tidy' | 'collapsed' | 'zooming' | 'game' | 'returning' = 'tidy'
  let collapsedAt = 0
  let zoomStartAt = 0
  let zoom = 1.0
  let returnFromZoom = 1.0
  let returnStartAt = 0
  let selectedId: string | null = null
  let topZ = 20

  let trauma = 0
  let shakeX = 0
  let shakeY = 0
  let shakeRot = 0
  let rimFlash = 0
  let rimFlashCol = '229, 196, 124'

  const BEST_KEY = 'shafe-toybox-best-v1'
  let score = 0
  let displayScore = 0
  let bestScore = 0
  try {
    bestScore = Number(localStorage.getItem(BEST_KEY) || '0') || 0
  } catch { /* ignore */ }
  let wave = 0
  let combo = 0
  let lastHitAt = 0
  let nextWaveAt = 0
  let soundEnabled = true
  let audioCtx: AudioContext | null = null

  const bricks: any[] = []
  const bumpers: any[] = []
  const shards: any[] = []
  const sparks: any[] = []
  const shockRings: any[] = []
  const wallFlashes: any[] = []
  const lineGlints: any[] = []
  const popups: any[] = []

  function getTargetZoom() {
    return window.innerWidth <= 640 ? 0.60 : 0.52
  }

  function isJuiceActive() {
    return scoreHud.classList.contains('visible') && (phase === 'zooming' || phase === 'game')
  }

  function addTrauma(amount: number) {
    if (!isJuiceActive()) return
    trauma = Math.min(1.0, trauma + amount)
  }

  function updateBestUI() {
    if (bestScore > 0) {
      bestBlock.hidden = false
      bestNumEl.textContent = String(bestScore)
    }
  }
  updateBestUI()

  const SCALE_HZ = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
  let lastThudMs = 0

  function ensureAudio() {
    if (!soundEnabled) return null
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || (window as any).webkitAudioContext
        if (!AC) return null
        audioCtx = new AC()
      }
      if (audioCtx.state === 'suspended') audioCtx.resume()
      return audioCtx
    } catch {
      return null
    }
  }

  function playThud(strength: number) {
    const nowMs = performance.now()
    if (!isJuiceActive() || !soundEnabled || !audioCtx || nowMs - lastThudMs < 38 || strength < 0.12) return
    lastThudMs = nowMs
    try {
      const t = audioCtx.currentTime
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      const baseFreq = (115 + Math.random() * 28) * (0.85 + strength * 0.3)
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(baseFreq, t)
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.065)

      const vol = Math.min(0.055, strength * 0.055)
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.linearRampToValueAtTime(vol, t + 0.004)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.072)

      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start(t)
      osc.stop(t + 0.08)
    } catch { /* ignore */ }
  }

  function playBumperPing(streak: number) {
    const ctx = ensureAudio()
    if (!ctx) return
    try {
      const t = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const freq = 480 + Math.min(6, streak) * 45 + (Math.random() - 0.5) * 20
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq * 1.18, t)
      osc.frequency.exponentialRampToValueAtTime(freq, t + 0.09)

      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.linearRampToValueAtTime(0.08, t + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.24)
    } catch { /* ignore */ }
  }

  function playBrickHit(kind: string, destroyed: boolean, streak: number) {
    const ctx = ensureAudio()
    if (!ctx) return
    try {
      const t = ctx.currentTime
      const tierBoost = kind === 'core' ? 3 : kind === 'nova' ? 2 : kind === 'armored' ? 1 : 0
      const idx = Math.min(SCALE_HZ.length - 1, Math.max(0, (streak - 1) + tierBoost))
      const freq = SCALE_HZ[idx]

      const osc = ctx.createOscillator()
      const over = ctx.createOscillator()
      const gain = ctx.createGain()
      const oGain = ctx.createGain()

      osc.type = destroyed ? 'sine' : 'triangle'
      osc.frequency.setValueAtTime(destroyed ? freq : freq * 0.72, t)
      if (destroyed) osc.frequency.exponentialRampToValueAtTime(freq * 1.015, t + 0.05)

      over.type = 'triangle'
      over.frequency.setValueAtTime(freq * (kind === 'core' ? 2.5 : 2.0), t)

      const dur = destroyed ? (kind === 'core' || kind === 'nova' ? 0.52 : 0.34) : 0.14
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.linearRampToValueAtTime(destroyed ? 0.095 : 0.06, t + 0.006)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)

      oGain.gain.setValueAtTime(0.0001, t)
      oGain.gain.linearRampToValueAtTime(destroyed ? 0.032 : 0.015, t + 0.005)
      oGain.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.55)

      osc.connect(gain)
      over.connect(oGain)
      oGain.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      over.start(t)
      osc.stop(t + dur + 0.02)
      over.stop(t + dur * 0.6)

      if (destroyed && kind === 'nova') {
        const sub = ctx.createOscillator()
        const sGain = ctx.createGain()
        sub.type = 'sine'
        sub.frequency.setValueAtTime(140, t)
        sub.frequency.exponentialRampToValueAtTime(38, t + 0.28)
        sGain.gain.setValueAtTime(0.11, t)
        sGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3)
        sub.connect(sGain)
        sGain.connect(ctx.destination)
        sub.start(t)
        sub.stop(t + 0.32)
      }
    } catch { /* ignore */ }
  }

  function playWaveClear() {
    const ctx = ensureAudio()
    if (!ctx) return
    ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      try {
        const t = ctx.currentTime + i * 0.065
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, t)
        gain.gain.setValueAtTime(0.0001, t)
        gain.gain.linearRampToValueAtTime(0.065, t + 0.01)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.48)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(t)
        osc.stop(t + 0.5)
      } catch { /* ignore */ }
    })
  }

  const onSoundToggle = () => {
    soundEnabled = !soundEnabled
    soundBtn.textContent = soundEnabled ? 'Sound On' : 'Muted'
  }
  soundBtn.addEventListener('click', onSoundToggle)

  function screenToWorld(sx: number, sy: number) {
    const vpW = window.innerWidth
    const vpH = window.innerHeight
    return {
      x: vpW * 0.5 + (sx - shakeX - vpW * 0.5) / zoom,
      y: vpH + (sy - shakeY - vpH) / zoom,
    }
  }

  function getWorldBounds(atZoom = zoom) {
    const vpW = window.innerWidth
    const vpH = window.innerHeight
    const pad = 10
    return {
      left: vpW * 0.5 - (vpW * 0.5) / atZoom + pad,
      right: vpW * 0.5 + (vpW * 0.5) / atZoom - pad,
      top: vpH - vpH / atZoom + pad,
      bottom: vpH - pad,
      vpW,
      vpH,
    }
  }

  function getLaunchLineY() {
    const b = getWorldBounds()
    return b.bottom - (b.bottom - b.top) * 0.36
  }

  function applyCameraDOM() {
    const vpW = window.innerWidth
    const vpH = window.innerHeight
    if (Math.abs(zoom - 1) < 0.0005 && Math.abs(shakeX) < 0.05 && Math.abs(shakeY) < 0.05 && Math.abs(shakeRot) < 0.0001) {
      worldEl.style.transform = 'none'
    } else {
      worldEl.style.transform =
        `translate3d(${(vpW * 0.5 + shakeX).toFixed(2)}px, ${(vpH + shakeY).toFixed(2)}px, 0) ` +
        `rotate(${shakeRot.toFixed(5)}rad) ` +
        `scale(${zoom.toFixed(5)}) ` +
        `translate3d(${(-vpW * 0.5).toFixed(2)}px, ${(-vpH).toFixed(2)}px, 0)`
    }
  }

  const bodies: any[] = []
  const grab: any = {
    active: false, body: null, pointerId: null,
    downSX: 0, downSY: 0, sx: 0, sy: 0, wx: 0, wy: 0,
    localX: 0, localY: 0, moved: false, velSamples: [],
  }

  function getMetrics() {
    const W = window.innerWidth
    const H = window.innerHeight
    const topClear = W <= 640 ? 22 : 34
    const bottomClear = W <= 640 ? 28 : 38
    let cols = 4
    if (W < 620) cols = 2
    else if (W < 960) cols = 3
    else if (W >= 1240) cols = 5
    const rows = Math.ceil((PROJECTS.length + 1) / cols)
    const padX = W < 620 ? 14 : 36
    const gap = W < 620 ? 12 : 20
    const maxTileW = Math.floor((W - padX * 2 - gap * (cols - 1)) / cols)
    const maxTileH = Math.floor((H - topClear - bottomClear - gap * (rows - 1)) / rows)
    const baseW = Math.max(134, Math.min(234, maxTileW))
    const tileW = Math.round(baseW * CFG.cardScale)
    const tileH = Math.max(76, Math.min(182, Math.round(Math.min(maxTileH, baseW * 0.7) * CFG.cardScale)))
    const puckD = Math.max(64, Math.min(126, tileH + gap, Math.round(Math.min(baseW, baseW * 0.72) * CFG.puckScale)))
    return { W, H, topClear, bottomClear, cols, rows, gap, tileW, tileH, puckD }
  }

  function updateBodyMassProps(b: any) {
    if (b.isPuck) {
      b.mass = 0.85
      b.invMass = 1 / b.mass
      b.inertia = 0.5 * b.mass * b.r * b.r
      b.invInertia = 1 / b.inertia
    } else {
      b.mass = 1.0
      b.invMass = 1 / b.mass
      b.inertia = (b.mass * (b.w * b.w + b.h * b.h)) / 12
      b.invInertia = 1 / b.inertia
    }
  }

  function computeGridTargets(snapPositions = false) {
    const m = getMetrics()
    const totalGridW = m.cols * m.tileW + (m.cols - 1) * m.gap
    const totalGridH = m.rows * m.tileH + (m.rows - 1) * m.gap
    const startX = Math.max(12, (m.W - totalGridW) / 2)
    const startY = m.topClear + Math.max(8, (m.H - m.topClear - m.bottomClear - totalGridH) / 2)

    bodies.forEach((b, idx) => {
      const col = idx % m.cols
      const row = Math.floor(idx / m.cols)
      const inRow = Math.min(m.cols, bodies.length - row * m.cols)
      const rowShift = ((m.cols - inRow) * (m.tileW + m.gap)) / 2
      b.tx = startX + rowShift + col * (m.tileW + m.gap) + m.tileW / 2
      b.ty = startY + row * (m.tileH + m.gap) + m.tileH / 2

      if (b.isPuck) {
        b.w = m.puckD; b.h = m.puckD; b.r = m.puckD / 2
      } else {
        b.w = m.tileW; b.h = m.tileH; b.r = Math.hypot(m.tileW, m.tileH) * 0.5
      }
      updateBodyMassProps(b)
      b.el.style.width = `${b.w}px`
      b.el.style.height = `${b.h}px`

      if (snapPositions) {
        b.x = b.tx; b.y = b.ty
        b.vx = 0; b.vy = 0
        b.angle = 0; b.angVel = 0
        b.sq = 0; b.sqVel = 0
        b.trail.length = 0
      }
    })
  }

  function kickSquash(b: any, amount: number) {
    if (!isJuiceActive()) return
    b.sqVel += amount
  }

  function flashBody(b: any) {
    if (!b || !b.el) return
    b.el.classList.add('is-hit')
    clearTimeout(b._hitTimer)
    b._hitTimer = setTimeout(() => b.el.classList.remove('is-hit'), 95)
  }

  function createBodies() {
    worldEl.innerHTML = ''
    const puckEl = document.createElement('div')
    puckEl.className = 'phys-puck'
    puckEl.setAttribute('role', 'button')
    puckEl.setAttribute('aria-label', 'Shafe profile')
    puckEl.style.zIndex = '18'
    puckEl.innerHTML = `<img src="${PROFILE.avatar}" alt="${PROFILE.name}" fetchpriority="high" />`

    const puckBody = {
      id: '__shafe__', isPuck: true, el: puckEl, accent: '#e8edf8',
      x: 0, y: 0, vx: 0, vy: 0, angle: 0, angVel: 0,
      w: 88, h: 88, r: 44, mass: 0.85, invMass: 1 / 0.85, inertia: 800, invInertia: 1 / 800,
      tx: 0, ty: 0, detachAt: 0, thrown: false, bounces: 0, ricochet: false,
      sq: 0, sqVel: 0, trail: [],
    }
    bodies.push(puckBody)
    attachPointerHandlers(puckBody)

    PROJECTS.forEach((p) => {
      const el = document.createElement('article')
      el.className = 'phys-tile'
      el.style.zIndex = '5'
      el.innerHTML = `
        <div class="pt-thumb"><img src="${p.thumb}" alt="${p.name}" loading="lazy" decoding="async" /></div>
        <div class="pt-foot"><span class="pt-title">${p.name}</span></div>
      `
      worldEl.appendChild(el)

      const body = {
        id: p.id, project: p, isPuck: false, el, accent: p.accent,
        x: 0, y: 0, vx: 0, vy: 0, angle: 0, angVel: 0,
        w: 180, h: 126, r: 110, mass: 1, invMass: 1, inertia: 4000, invInertia: 1 / 4000,
        tx: 0, ty: 0, detachAt: 0, thrown: false, bounces: 0, ricochet: false,
        sq: 0, sqVel: 0, trail: [],
      }
      bodies.push(body)
      attachPointerHandlers(body)
    })

    worldEl.appendChild(puckEl)
    computeGridTargets(true)
  }

  function buildWave(waveIndex: number) {
    bricks.length = 0
    bumpers.length = 0
    wave = waveIndex
    waveNumEl.textContent = String(wave).padStart(2, '0')

    const zRef = getTargetZoom()
    const b = getWorldBounds(zRef)
    const cx = (b.left + b.right) * 0.5
    const spanW = b.right - b.left
    const spanH = b.bottom - b.top
    const now = performance.now()

    const addBrick = (x: number, y: number, w: number, h: number, kind: string, delayMs = 0, opts: any = {}) => {
      const hp = kind === 'armored' ? 2 : 1
      const points = kind === 'core' ? 400 : kind === 'nova' ? 250 : kind === 'armored' ? 200 : 100
      bricks.push({
        id: Math.random(),
        x, y, baseX: x, baseY: y, w, h,
        kind, hp, maxHp: hp, points,
        bornAt: now + delayMs,
        flash: 0,
        jiggleX: 0, jiggleY: 0,
        sq: 0, sqVel: 0,
        slideAmp: opts.slideAmp || 0,
        slideSpeed: opts.slideSpeed || 1.2,
        slidePhase: opts.slidePhase || 0,
      })
    }

    const addBumper = (x: number, y: number, r: number, delayMs = 0) => {
      bumpers.push({ id: Math.random(), x, y, r, bornAt: now + delayMs, flash: 0, sq: 0, sqVel: 0 })
    }

    const pattern = (waveIndex - 1) % 4
    const bw = Math.min(138, spanW * 0.088)
    const bh = 40
    const gap = 14
    const topY = b.top + spanH * 0.19

    if (pattern === 0) {
      addBrick(cx, topY + 24, bw * 0.9, bh * 1.15, 'core', 140)
      addBrick(cx - bw - gap, topY + 24, bw, bh, 'brick', 60)
      addBrick(cx + bw + gap, topY + 24, bw, bh, 'brick', 60)
      addBrick(cx - (bw + gap) * 0.5, topY + bh + gap + 34, bw, bh, 'brick', 180)
      addBrick(cx + (bw + gap) * 0.5, topY + bh + gap + 34, bw, bh, 'brick', 180)
      addBrick(cx, topY - bh - gap + 12, bw * 1.15, bh * 0.85, 'nova', 240)
      addBumper(cx - spanW * 0.27, topY + spanH * 0.16, 36, 260)
      addBumper(cx + spanW * 0.27, topY + spanH * 0.16, 36, 300)
    } else if (pattern === 1) {
      addBumper(cx, topY + spanH * 0.21, 38, 120)
      addBumper(cx - spanW * 0.23, topY + spanH * 0.12, 34, 180)
      addBumper(cx + spanW * 0.23, topY + spanH * 0.12, 34, 220)
      const rowY = topY + 8
      ;[-2, -1, 0, 1, 2].forEach((k, idx) => {
        const kind = k === 0 ? 'core' : Math.abs(k) === 1 ? 'nova' : 'armored'
        addBrick(cx + k * (bw + gap), rowY, bw, bh, kind, idx * 65)
      })
      ;[-1.5, -0.5, 0.5, 1.5].forEach((k, idx) => {
        addBrick(cx + k * (bw + gap), rowY + bh + gap, bw, bh * 0.9, 'brick', 260 + idx * 55)
      })
    } else if (pattern === 2) {
      addBrick(cx - bw * 0.8, topY + 12, bw * 0.88, bh * 1.1, 'core', 100)
      addBrick(cx + bw * 0.8, topY + 12, bw * 0.88, bh * 1.1, 'core', 150)
      addBrick(cx, topY + 12, bw * 0.72, bh * 1.1, 'nova', 200)
      const railAmp = Math.min(240, spanW * 0.17)
      addBrick(cx, topY + bh + 44, bw * 1.2, bh * 0.9, 'armored', 240, { slideAmp: railAmp, slideSpeed: 1.35, slidePhase: 0 })
      addBrick(cx, topY + bh * 2 + 78, bw * 1.1, bh * 0.85, 'brick', 300, { slideAmp: railAmp, slideSpeed: 1.55, slidePhase: Math.PI })
      addBumper(cx - spanW * 0.30, topY + spanH * 0.14, 38, 220)
      addBumper(cx + spanW * 0.30, topY + spanH * 0.14, 38, 260)
      addBumper(cx - spanW * 0.16, topY + spanH * 0.28, 30, 320)
      addBumper(cx + spanW * 0.16, topY + spanH * 0.28, 30, 350)
    } else {
      const rows = 3
      for (let r = 0; r < rows; r++) {
        const count = 5 - r
        const y = topY + r * (bh + gap)
        for (let c = 0; c < count; c++) {
          const x = cx + (c - (count - 1) * 0.5) * (bw + gap)
          let kind = 'brick'
          if (r === 0 && (c === 0 || c === count - 1)) kind = 'core'
          else if (r === 1 && c === Math.floor(count / 2)) kind = 'nova'
          else if (r === 2) kind = 'armored'
          addBrick(x, y, bw, bh, kind, r * 90 + c * 45)
        }
      }
      addBumper(cx - spanW * 0.29, topY + spanH * 0.20, 38, 280)
      addBumper(cx + spanW * 0.29, topY + spanH * 0.20, 38, 320)
    }
  }

  function spawnSparks(x: number, y: number, nx: number, ny: number, count: number, color: string, speedScale = 1) {
    if (!isJuiceActive()) return
    for (let i = 0; i < count; i++) {
      if (sparks.length >= 140) sparks.shift()
      const spread = (Math.random() - 0.5) * 2.1
      const baseAng = Math.atan2(ny, nx) + spread
      const spd = (140 + Math.random() * 340) * speedScale
      sparks.push({
        x, y,
        vx: Math.cos(baseAng) * spd,
        vy: Math.sin(baseAng) * spd,
        life: 0.26 + Math.random() * 0.24,
        age: 0,
        len: 5 + Math.random() * 9,
        color,
      })
    }
  }

  function spawnBrickShards(brick: any, hitVx: number, hitVy: number, color: string) {
    const cols = 3, rows = 2
    const cw = brick.w / cols, ch = brick.h / rows
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (shards.length >= 90) shards.shift()
        const sx = brick.x - brick.w * 0.5 + (c + 0.5) * cw
        const sy = brick.y - brick.h * 0.5 + (r + 0.5) * ch
        shards.push({
          x: sx, y: sy,
          w: cw * (0.55 + Math.random() * 0.35),
          h: ch * (0.55 + Math.random() * 0.35),
          vx: hitVx * 0.22 + (sx - brick.x) * 4.5 + (Math.random() - 0.5) * 240,
          vy: hitVy * 0.22 + (sy - brick.y) * 4.0 - 120 - Math.random() * 200,
          angle: (Math.random() - 0.5) * 0.8,
          angVel: (Math.random() - 0.5) * 14,
          age: 0,
          life: 0.72 + Math.random() * 0.45,
          color,
        })
      }
    }
  }

  function spawnShockRing(x: number, y: number, startR: number, endR: number, color: string, lineW = 2.4, life = 0.48) {
    shockRings.push({ x, y, startR, endR, color, lineW, age: 0, life })
  }

  function spawnWallFlash(x: number, y: number, side: string, strength: number) {
    if (!isJuiceActive()) return
    wallFlashes.push({ x, y, side, strength: Math.min(1, strength), age: 0, life: 0.32 })
  }

  function addScore(amount: number, x: number, y: number, label: string, color: string, big = false) {
    score += amount
    scoreNumEl.classList.add('bump')
    setTimeout(() => scoreNumEl.classList.remove('bump'), 160)

    if (score > bestScore) {
      bestScore = score
      try { localStorage.setItem(BEST_KEY, String(bestScore)) } catch { /* ignore */ }
      updateBestUI()
    }

    if (combo >= 2) {
      comboBadge.textContent = `×${combo}`
      comboBadge.classList.add('active')
      comboTrack.classList.add('active')
    } else {
      comboBadge.classList.remove('active')
    }

    popups.push({ x, y, text: label, color: color || '#f1f3f8', big, age: 0, life: big ? 1.35 : 0.98 })
  }

  function damageBrick(brick: any, body: any, fromNova = false) {
    const now = performance.now()
    brick.hp -= 1
    brick.flash = 1.0
    brick.sqVel += 5.5
    if (body) {
      const len = Math.hypot(body.vx, body.vy) || 1
      brick.jiggleX = (body.vx / len) * 9
      brick.jiggleY = (body.vy / len) * 9
    }

    const destroyed = brick.hp <= 0
    const accent = brick.kind === 'core'
      ? '#e5c47c'
      : brick.kind === 'nova'
        ? '#9ec5fe'
        : (body && body.accent ? body.accent : '#e2e8f5')

    if (!destroyed) {
      addTrauma(0.18)
      spawnSparks(brick.x, brick.y, 0, -1, 10, '#e2e8f5', 0.9)
      playBrickHit(brick.kind, false, Math.max(1, combo))
      return false
    }

    if (now - lastHitAt < CFG.comboWindowMs) combo = Math.min(8, combo + 1)
    else combo = 1
    lastHitAt = now

    const isBank = body && body.bounces >= 1
    const isRicochet = body && body.ricochet
    const isPuck = body && body.isPuck
    const bonus = (isBank ? 50 : 0) + (isRicochet ? 75 : 0) + (isPuck ? 50 : 0) + (fromNova ? 50 : 0)
    const total = (brick.points + bonus) * combo

    const tags = [`+${total}`]
    if (fromNova) tags.push('CHAIN')
    else if (isRicochet) tags.push('BUMPER')
    else if (isBank) tags.push('BANK')
    if (isPuck) tags.push('PUCK')
    if (combo >= 2) tags.push(`×${combo}`)

    addScore(total, brick.x, brick.y - 8, tags.join(' · '), accent, brick.kind === 'core' || brick.kind === 'nova')
    spawnBrickShards(brick, body ? body.vx : 0, body ? body.vy : -200, accent)
    spawnSparks(brick.x, brick.y, 0, -1, brick.kind === 'core' ? 22 : 14, accent, 1.15)
    spawnShockRing(brick.x, brick.y, Math.max(brick.w, brick.h) * 0.35, brick.kind === 'nova' ? 290 : 125, accent, brick.kind === 'nova' ? 3.2 : 2.0, brick.kind === 'nova' ? 0.56 : 0.4)
    playBrickHit(brick.kind, true, combo)

    if (brick.kind === 'core' || brick.kind === 'nova') {
      addTrauma(0.48)
      rimFlash = 0.55
      rimFlashCol = brick.kind === 'core' ? '229, 196, 124' : '158, 197, 254'
    } else {
      addTrauma(0.24)
    }

    const idx = bricks.indexOf(brick)
    if (idx >= 0) bricks.splice(idx, 1)

    if (brick.kind === 'nova') {
      const blastR = 290
      bodies.forEach((b) => {
        const dx = b.x - brick.x, dy = b.y - brick.y
        const d = Math.hypot(dx, dy) || 1
        if (d < blastR * 1.35) {
          const push = (1 - d / (blastR * 1.35)) * 780
          b.vx += (dx / d) * push
          b.vy += (dy / d) * push - 140
          b.angVel += (Math.random() - 0.5) * 7
          b.thrown = true
          kickSquash(b, 2.8)
        }
      })
      const nearby = bricks.filter((other) => Math.hypot(other.x - brick.x, other.y - brick.y) < blastR)
      nearby.forEach((other) => {
        if (bricks.includes(other)) damageBrick(other, body, true)
      })
    }

    if (bricks.length === 0 && nextWaveAt === 0 && (phase === 'game' || phase === 'zooming')) {
      nextWaveAt = performance.now() + 1100
      const clearBonus = 500 * wave
      const bounds = getWorldBounds()
      addScore(clearBonus, (bounds.left + bounds.right) * 0.5, bounds.top + (bounds.bottom - bounds.top) * 0.34, `WAVE ${String(wave).padStart(2, '0')} CLEAR · +${clearBonus}`, '#e5c47c', true)
      addTrauma(0.65)
      rimFlash = 0.85
      rimFlashCol = '229, 196, 124'
      playWaveClear()
    }
    return true
  }

  function triggerCollapse(pulledBody: any) {
    ensureAudio()
    const now = performance.now()
    phase = 'collapsed'
    collapsedAt = now
    wave = 0

    bodies.forEach((b) => {
      if (b === pulledBody) {
        b.detachAt = now
        return
      }
      const dist = Math.hypot(b.x - pulledBody.x, b.y - pulledBody.y)
      b.detachAt = now + Math.min(185, dist * 0.19)
      b.vx = (Math.random() - 0.5) * 70
      b.vy = -25 - Math.random() * 50
      b.angVel = (Math.random() - 0.5) * 1.5
      b.thrown = false
      b.bounces = 0
      b.ricochet = false
    })

    tidyControls.classList.add('visible')
  }

  function returnToTidy() {
    if (phase === 'tidy' || phase === 'returning') return
    phase = 'returning'
    returnFromZoom = zoom
    returnStartAt = performance.now()
    bricks.length = 0
    bumpers.length = 0
    nextWaveAt = 0
    combo = 0
    trauma = 0
    comboBadge.classList.remove('active')
    comboTrack.classList.remove('active')
    scoreHud.classList.remove('visible')
    tidyControls.classList.remove('visible', 'game-on')

    computeGridTargets(false)
    bodies.forEach((b) => {
      b.angle = wrapAngle(b.angle)
      b.angVel *= 0.2
      b.thrown = false
      b.bounces = 0
      b.ricochet = false
      b.trail.length = 0
    })
  }

  tidyBtn.addEventListener('click', returnToTidy)

  function releaseGrab(body: any, forcedAtLine = false) {
    if (!grab.active || grab.body !== body) return
    const wasMoved = grab.moved
    body.el.classList.remove('is-grabbed')
    grab.active = false
    grab.body = null

    if (!wasMoved && !forcedAtLine) {
      openSheet(body)
      return
    }

    if (grab.velSamples.length >= 2) {
      const first = grab.velSamples[0]
      const last = grab.velSamples[grab.velSamples.length - 1]
      const dt = Math.max(0.016, (last.t - first.t) / 1000)
      const tvx = ((last.x - first.x) / dt) * CFG.throwBoost
      const tvy = ((last.y - first.y) / dt) * CFG.throwBoost
      const maxSpd = 3100
      const spd = Math.hypot(tvx, tvy)
      const scale = spd > maxSpd ? maxSpd / spd : 1
      body.vx = body.vx * 0.3 + tvx * scale * 0.7
      body.vy = body.vy * 0.3 + tvy * scale * 0.7
      body.angVel = Math.max(-11, Math.min(11, body.angVel))

      if (Math.hypot(body.vx, body.vy) > 150) {
        body.thrown = true
        body.bounces = 0
        body.ricochet = false
        kickSquash(body, -1.8)
      }
    }

    if (forcedAtLine) {
      lineGlints.push({ x: grab.wx, y: getLaunchLineY(), age: 0, life: 0.36 })
    }
  }

  function attachPointerHandlers(body: any) {
    body.el.addEventListener('pointerdown', (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      e.stopPropagation()
      ensureAudio()

      const wpt = screenToWorld(e.clientX, e.clientY)
      if (isJuiceActive() && wpt.y < getLaunchLineY()) return

      body.el.setPointerCapture(e.pointerId)

      const dx = wpt.x - body.x
      const dy = wpt.y - body.y
      const c = Math.cos(-body.angle)
      const s = Math.sin(-body.angle)

      grab.active = true
      grab.body = body
      grab.pointerId = e.pointerId
      grab.downSX = e.clientX
      grab.downSY = e.clientY
      grab.sx = e.clientX
      grab.sy = e.clientY
      grab.wx = wpt.x
      grab.wy = wpt.y
      grab.localX = dx * c - dy * s
      grab.localY = dx * s + dy * c
      grab.moved = false
      grab.velSamples = [{ x: wpt.x, y: wpt.y, t: performance.now() }]

      topZ = topZ >= 34 ? 22 : topZ + 1
      body.el.style.zIndex = String(topZ)
      body.el.classList.add('is-grabbed')
      body.thrown = false
      body.bounces = 0
      body.ricochet = false
      kickSquash(body, 1.4)
    })

    body.el.addEventListener('pointermove', (e: PointerEvent) => {
      if (!grab.active || grab.body !== body || grab.pointerId !== e.pointerId) return
      grab.sx = e.clientX
      grab.sy = e.clientY
      const wpt = screenToWorld(e.clientX, e.clientY)
      grab.wx = wpt.x
      grab.wy = wpt.y

      if (!grab.moved && Math.hypot(e.clientX - grab.downSX, e.clientY - grab.downSY) > 7) {
        grab.moved = true
        if (phase === 'tidy' || phase === 'returning') {
          triggerCollapse(body)
        }
      }

      const now = performance.now()
      grab.velSamples.push({ x: wpt.x, y: wpt.y, t: now })
      while (grab.velSamples.length > 6 && now - grab.velSamples[0].t > 85) {
        grab.velSamples.shift()
      }

      if (isJuiceActive() && grab.moved && wpt.y < getLaunchLineY()) {
        releaseGrab(body, true)
      }
    })

    const onUp = (e: PointerEvent) => {
      if (!grab.active || grab.body !== body || grab.pointerId !== e.pointerId) return
      releaseGrab(body, false)
    }

    body.el.addEventListener('pointerup', onUp)
    body.el.addEventListener('pointercancel', onUp)
  }

  function getBoxVerts(b: any) {
    const c = Math.cos(b.angle), s = Math.sin(b.angle)
    const hw = b.w * 0.5, hh = b.h * 0.5
    const ux = c * hw, uy = s * hw
    const vx = -s * hh, vy = c * hh
    return [
      { x: b.x - ux - vx, y: b.y - uy - vy },
      { x: b.x + ux - vx, y: b.y + uy - vy },
      { x: b.x + ux + vx, y: b.y + uy + vy },
      { x: b.x - ux + vx, y: b.y - uy + vy },
    ]
  }

  function clipSegment(v1: any, v2: any, nx: number, ny: number, offset: number) {
    const out: any[] = []
    const d1 = v1.x * nx + v1.y * ny - offset
    const d2 = v2.x * nx + v2.y * ny - offset
    if (d1 <= 0) out.push(v1)
    if (d2 <= 0) out.push(v2)
    if (d1 * d2 < 0) {
      const t = d1 / (d1 - d2)
      out.push({ x: v1.x + (v2.x - v1.x) * t, y: v1.y + (v2.y - v1.y) * t })
    }
    return out
  }

  function collideBoxBox(a: any, b: any, contacts: any[]) {
    const dxC = b.x - a.x, dyC = b.y - a.y
    const maxR = a.r + b.r
    if (dxC * dxC + dyC * dyC > maxR * maxR) return

    const cA = Math.cos(a.angle), sA = Math.sin(a.angle)
    const cB = Math.cos(b.angle), sB = Math.sin(b.angle)
    const axes = [
      { x: cA, y: sA, refIsA: true },
      { x: -sA, y: cA, refIsA: true },
      { x: cB, y: sB, refIsA: false },
      { x: -sB, y: cB, refIsA: false },
    ]

    const vertsA = getBoxVerts(a), vertsB = getBoxVerts(b)
    let minPen = Infinity
    let bestAxis: any = null

    for (let k = 0; k < 4; k++) {
      const ax = axes[k]
      let minA = Infinity, maxA = -Infinity
      for (let i = 0; i < 4; i++) {
        const p = vertsA[i].x * ax.x + vertsA[i].y * ax.y
        if (p < minA) minA = p; if (p > maxA) maxA = p
      }
      let minB = Infinity, maxB = -Infinity
      for (let i = 0; i < 4; i++) {
        const p = vertsB[i].x * ax.x + vertsB[i].y * ax.y
        if (p < minB) minB = p; if (p > maxB) maxB = p
      }
      const pen = Math.min(maxA - minB, maxB - minA)
      if (pen <= 0) return
      if (pen < minPen) { minPen = pen; bestAxis = ax }
    }

    let nx = bestAxis.x, ny = bestAxis.y
    if (dxC * nx + dyC * ny < 0) { nx = -nx; ny = -ny }

    const refBody = bestAxis.refIsA ? a : b
    const incVerts = bestAxis.refIsA ? vertsB : vertsA
    const refNormalX = bestAxis.refIsA ? nx : -nx
    const refNormalY = bestAxis.refIsA ? ny : -ny

    let bestDot = Infinity, incIdx = 0
    for (let i = 0; i < 4; i++) {
      const v1 = incVerts[i], v2 = incVerts[(i + 1) & 3]
      const ex = v2.x - v1.x, ey = v2.y - v1.y
      const len = Math.hypot(ex, ey) || 1
      const d = (ey / len) * refNormalX + (-ex / len) * refNormalY
      if (d < bestDot) { bestDot = d; incIdx = i }
    }

    let seg = [incVerts[incIdx], incVerts[(incIdx + 1) & 3]]
    const sideX = -refNormalY, sideY = refNormalX
    const refC = Math.cos(refBody.angle), refS = Math.sin(refBody.angle)
    const alignedW = Math.abs(refNormalX * refC + refNormalY * refS) > 0.7
    const refHalfNorm = alignedW ? refBody.w * 0.5 : refBody.h * 0.5
    const refHalfSide = alignedW ? refBody.h * 0.5 : refBody.w * 0.5
    const sideCenter = refBody.x * sideX + refBody.y * sideY

    seg = clipSegment(seg[0], seg[1], sideX, sideY, sideCenter + refHalfSide)
    if (seg.length < 2) return
    seg = clipSegment(seg[0], seg[1], -sideX, -sideY, -sideCenter + refHalfSide)
    if (seg.length < 2) return

    const faceDist = refBody.x * refNormalX + refBody.y * refNormalY + refHalfNorm
    for (let i = 0; i < seg.length; i++) {
      const pt = seg[i]
      const sep = pt.x * refNormalX + pt.y * refNormalY - faceDist
      if (sep <= 0.5) {
        contacts.push({ a, b, px: pt.x, py: pt.y, nx, ny, pen: Math.max(0, -sep), jn: 0, jt: 0, wallSide: null })
      }
    }
  }

  function collideCircleBox(circle: any, box: any, contacts: any[]) {
    const dx = circle.x - box.x, dy = circle.y - box.y
    const maxR = circle.r + box.r
    if (dx * dx + dy * dy > maxR * maxR) return

    const c = Math.cos(-box.angle), s = Math.sin(-box.angle)
    const lx = dx * c - dy * s, ly = dx * s + dy * c
    const hw = box.w * 0.5, hh = box.h * 0.5
    const clx = Math.max(-hw, Math.min(hw, lx))
    const cly = Math.max(-hh, Math.min(hh, ly))
    const dlx = lx - clx, dly = ly - cly
    const d2 = dlx * dlx + dly * dly
    if (d2 >= circle.r * circle.r) return

    let lnx: number, lny: number, pen: number
    if (d2 > 1e-6) {
      const dist = Math.sqrt(d2)
      lnx = dlx / dist; lny = dly / dist; pen = circle.r - dist
    } else {
      const ox = hw - Math.abs(lx), oy = hh - Math.abs(ly)
      if (ox < oy) { lnx = lx < 0 ? -1 : 1; lny = 0; pen = ox + circle.r }
      else { lnx = 0; lny = ly < 0 ? -1 : 1; pen = oy + circle.r }
    }

    const wc = Math.cos(box.angle), ws = Math.sin(box.angle)
    contacts.push({
      a: box, b: circle,
      px: box.x + clx * wc - cly * ws,
      py: box.y + clx * ws + cly * wc,
      nx: lnx * wc - lny * ws,
      ny: lnx * ws + lny * wc,
      pen, jn: 0, jt: 0, wallSide: null,
    })
  }

  function collideWalls(b: any, bounds: any, contacts: any[]) {
    if (b.isPuck) {
      if (b.x - b.r < bounds.left) contacts.push({ a: b, b: null, px: bounds.left, py: b.y, nx: -1, ny: 0, pen: bounds.left - (b.x - b.r), jn: 0, jt: 0, wallSide: 'left' })
      if (b.x + b.r > bounds.right) contacts.push({ a: b, b: null, px: bounds.right, py: b.y, nx: 1, ny: 0, pen: (b.x + b.r) - bounds.right, jn: 0, jt: 0, wallSide: 'right' })
      if (b.y - b.r < bounds.top) contacts.push({ a: b, b: null, px: b.x, py: bounds.top, nx: 0, ny: -1, pen: bounds.top - (b.y - b.r), jn: 0, jt: 0, wallSide: 'top' })
      if (b.y + b.r > bounds.bottom) contacts.push({ a: b, b: null, px: b.x, py: bounds.bottom, nx: 0, ny: 1, pen: (b.y + b.r) - bounds.bottom, jn: 0, jt: 0, wallSide: 'bottom' })
      return
    }
    const verts = getBoxVerts(b)
    for (let i = 0; i < 4; i++) {
      const v = verts[i]
      if (v.x < bounds.left) contacts.push({ a: b, b: null, px: v.x, py: v.y, nx: -1, ny: 0, pen: bounds.left - v.x, jn: 0, jt: 0, wallSide: 'left' })
      if (v.x > bounds.right) contacts.push({ a: b, b: null, px: v.x, py: v.y, nx: 1, ny: 0, pen: v.x - bounds.right, jn: 0, jt: 0, wallSide: 'right' })
      if (v.y < bounds.top) contacts.push({ a: b, b: null, px: v.x, py: v.y, nx: 0, ny: -1, pen: bounds.top - v.y, jn: 0, jt: 0, wallSide: 'top' })
      if (v.y > bounds.bottom) contacts.push({ a: b, b: null, px: v.x, py: v.y, nx: 0, ny: 1, pen: v.y - bounds.bottom, jn: 0, jt: 0, wallSide: 'bottom' })
    }
  }

  function solveContacts(contacts: any[]) {
    const rest = CFG.bounce
    const mu = CFG.friction
    const restThresh = 80

    for (let iter = 0; iter < 7; iter++) {
      for (let i = 0; i < contacts.length; i++) {
        const c = contacts[i]
        const a = c.a, b = c.b
        const rax = c.px - a.x, ray = c.py - a.y
        const rbx = b ? c.px - b.x : 0, rby = b ? c.py - b.y : 0

        const vax = a.vx - a.angVel * ray, vay = a.vy + a.angVel * rax
        const vbx = b ? b.vx - b.angVel * rby : 0, vby = b ? b.vy + b.angVel * rbx : 0
        const vn = (vbx - vax) * c.nx + (vby - vay) * c.ny

        const raCrossN = rax * c.ny - ray * c.nx
        const rbCrossN = b ? (rbx * c.ny - rby * c.nx) : 0
        const invMassSum = a.invMass + (b ? b.invMass : 0) +
          raCrossN * raCrossN * a.invInertia + (b ? rbCrossN * rbCrossN * b.invInertia : 0)
        if (invMassSum <= 1e-10) continue

        const e = (iter === 0 && vn < -restThresh) ? rest : 0

        if (iter === 0 && vn < -210) {
          const strength = Math.min(1, (-vn - 180) / 1100)
          if (a.thrown) a.bounces += 1
          if (b && b.thrown) b.bounces += 1
          kickSquash(a, strength * 3.0)
          if (b) kickSquash(b, strength * 2.8)
          playThud(strength)
          if (strength > 0.22) {
            spawnSparks(c.px, c.py, -c.nx, -c.ny, Math.round(3 + strength * 6), 'rgba(226, 232, 246, 0.85)', 0.65 + strength * 0.45)
            if (strength > 0.45) addTrauma(strength * 0.14)
            if (c.wallSide) spawnWallFlash(c.px, c.py, c.wallSide, strength)
          }
        }

        let djn = (-(1 + e) * vn) / invMassSum
        const prevJn = c.jn
        c.jn = Math.max(0, prevJn + djn)
        djn = c.jn - prevJn

        const px = djn * c.nx, py = djn * c.ny
        a.vx -= px * a.invMass; a.vy -= py * a.invMass
        a.angVel -= (rax * py - ray * px) * a.invInertia
        if (b) {
          b.vx += px * b.invMass; b.vy += py * b.invMass
          b.angVel += (rbx * py - rby * px) * b.invInertia
        }

        const tx = -c.ny, ty = c.nx
        const vax2 = a.vx - a.angVel * ray, vay2 = a.vy + a.angVel * rax
        const vbx2 = b ? b.vx - b.angVel * rby : 0, vby2 = b ? b.vy + b.angVel * rbx : 0
        const vt = (vbx2 - vax2) * tx + (vby2 - vay2) * ty
        const raCrossT = rax * ty - ray * tx
        const rbCrossT = b ? (rbx * ty - rby * tx) : 0
        const invMassT = a.invMass + (b ? b.invMass : 0) +
          raCrossT * raCrossT * a.invInertia + (b ? rbCrossT * rbCrossT * b.invInertia : 0)
        if (invMassT <= 1e-10) continue

        let djt = -vt / invMassT
        const maxF = c.jn * mu
        const prevJt = c.jt
        c.jt = Math.max(-maxF, Math.min(maxF, prevJt + djt))
        djt = c.jt - prevJt

        const fx = djt * tx, fy = djt * ty
        a.vx -= fx * a.invMass; a.vy -= fy * a.invMass
        a.angVel -= (rax * fy - ray * fx) * a.invInertia
        if (b) {
          b.vx += fx * b.invMass; b.vy += fy * b.invMass
          b.angVel += (rbx * fy - rby * fx) * b.invInertia
        }
      }
    }

    const slop = 0.5, percent = 0.36
    for (let i = 0; i < contacts.length; i++) {
      const c = contacts[i]
      const corrMag = Math.max(0, c.pen - slop) * percent
      if (corrMag <= 0) continue
      const invSum = c.a.invMass + (c.b ? c.b.invMass : 0)
      if (invSum <= 0) continue
      const cx = (corrMag / invSum) * c.nx, cy = (corrMag / invSum) * c.ny
      c.a.x -= cx * c.a.invMass; c.a.y -= cy * c.a.invMass
      if (c.b) { c.b.x += cx * c.b.invMass; c.b.y += cy * c.b.invMass }
    }
  }

  function resolveArenaObstacles(now: number) {
    for (let ki = 0; ki < bumpers.length; ki++) {
      const bm = bumpers[ki]
      if (now < bm.bornAt + 220) continue

      for (let bi = 0; bi < bodies.length; bi++) {
        const b = bodies[bi]
        if (grab.active && grab.body === b) continue

        let hit = false, nx = 0, ny = -1, pen = 0, cx = bm.x, cy = bm.y
        if (b.isPuck) {
          const dx = b.x - bm.x, dy = b.y - bm.y
          const d = Math.hypot(dx, dy) || 0.001
          const minD = b.r + bm.r
          if (d < minD) {
            hit = true; nx = dx / d; ny = dy / d; pen = minD - d
            cx = bm.x + nx * bm.r; cy = bm.y + ny * bm.r
          }
        } else {
          const dx = bm.x - b.x, dy = bm.y - b.y
          const cs = Math.cos(-b.angle), sn = Math.sin(-b.angle)
          const lx = dx * cs - dy * sn, ly = dx * sn + dy * cs
          const hw = b.w * 0.5, hh = b.h * 0.5
          const clx = Math.max(-hw, Math.min(hw, lx))
          const cly = Math.max(-hh, Math.min(hh, ly))
          const dlx = lx - clx, dly = ly - cly
          const d2 = dlx * dlx + dly * dly
          if (d2 < bm.r * bm.r) {
            hit = true
            const d = Math.sqrt(d2) || 0.001
            const lnx = -dlx / d, lny = -dly / d
            const wc = Math.cos(b.angle), ws = Math.sin(b.angle)
            nx = lnx * wc - lny * ws
            ny = lnx * ws + lny * wc
            pen = bm.r - d
            cx = b.x + clx * wc - cly * ws
            cy = b.y + clx * ws + cly * wc
          }
        }

        if (hit) {
          b.x += nx * (pen + 1.5)
          b.y += ny * (pen + 1.5)
          const outSpd = Math.max(840, Math.hypot(b.vx, b.vy) * 1.15)
          b.vx = nx * outSpd
          b.vy = ny * outSpd
          b.angVel += (Math.random() - 0.5) * 8
          b.thrown = true
          b.bounces += 1
          b.ricochet = true

          bm.flash = 1.0
          bm.sqVel += 7.5
          kickSquash(b, 3.8)
          flashBody(b)
          addTrauma(0.24)
          spawnShockRing(bm.x, bm.y, bm.r * 0.9, bm.r * 2.4, '#e2e8f5', 2.2, 0.36)
          spawnSparks(cx, cy, nx, ny, 10, '#f1f3f8', 1.1)
          playBumperPing(combo)
          addScore(25, bm.x, bm.y - bm.r - 6, '+25', '#cbd5e8', false)
        }
      }
    }

    const brickSnapshot = bricks.slice()
    for (let ti = 0; ti < brickSnapshot.length; ti++) {
      const br = brickSnapshot[ti]
      if (!br || !bricks.includes(br)) continue
      if (now < br.bornAt + 240) continue

      for (let bi = 0; bi < bodies.length; bi++) {
        const b = bodies[bi]
        if (grab.active && grab.body === b) continue
        const spd = Math.hypot(b.vx, b.vy)
        if (!b.thrown || spd < 120) continue

        const bHalfW = b.isPuck ? b.r : (Math.abs(Math.cos(b.angle)) * b.w + Math.abs(Math.sin(b.angle)) * b.h) * 0.45
        const bHalfH = b.isPuck ? b.r : (Math.abs(Math.sin(b.angle)) * b.w + Math.abs(Math.cos(b.angle)) * b.h) * 0.45
        const dx = b.x - br.x
        const dy = b.y - br.y
        const px = (br.w * 0.5 + bHalfW) - Math.abs(dx)
        const py = (br.h * 0.5 + bHalfH) - Math.abs(dy)
        if (px <= 0 || py <= 0) continue

        let nx = 0, ny = 0
        if (px < py) {
          nx = dx < 0 ? -1 : 1
          b.x += nx * (px + 1)
          b.vx = Math.abs(b.vx) * nx * 0.82
        } else {
          ny = dy < 0 ? -1 : 1
          b.y += ny * (py + 1)
          b.vy = Math.abs(b.vy) * ny * 0.82
        }
        b.angVel += (Math.random() - 0.5) * 6
        kickSquash(b, 3.6)
        flashBody(b)
        damageBrick(br, b, false)
        break
      }
    }
  }

  function wrapAngle(a: number) {
    let r = (a + Math.PI) % (Math.PI * 2)
    if (r < 0) r += Math.PI * 2
    return r - Math.PI
  }

  function easeInOutCubic(t: number) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  }

  function easeInOutSine(t: number) {
    return -(Math.cos(Math.PI * t) - 1) / 2
  }

  function easeOutBack(t: number) {
    const c1 = 1.70158
    const c3 = c1 + 1
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
  }

  function syncCanvasSize(cv: HTMLCanvasElement) {
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = Math.max(1, Math.floor(window.innerWidth * dpr))
    const h = Math.max(1, Math.floor(window.innerHeight * dpr))
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h }
    return dpr
  }

  function applyCanvasCamera(ctx: CanvasRenderingContext2D, dpr: number) {
    const vpW = window.innerWidth
    const vpH = window.innerHeight
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, vpW, vpH)
    ctx.save()
    ctx.translate(vpW * 0.5 + shakeX, vpH + shakeY)
    ctx.rotate(shakeRot)
    ctx.scale(zoom, zoom)
    ctx.translate(-vpW * 0.5, -vpH)
  }

  function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    const rr = Math.min(r, w * 0.5, h * 0.5)
    ctx.beginPath()
    ctx.moveTo(x + rr, y)
    ctx.arcTo(x + w, y, x + w, y + h, rr)
    ctx.arcTo(x + w, y + h, x, y + h, rr)
    ctx.arcTo(x, y + h, x, y, rr)
    ctx.arcTo(x, y, x + w, y, rr)
    ctx.closePath()
  }

  function renderFX(now: number, dt: number) {
    const dprB = syncCanvasSize(fxBack)
    const dprF = syncCanvasSize(fxFront)
    const vpW = window.innerWidth
    const vpH = window.innerHeight

    applyCanvasCamera(backCtx, dprB)

    const bnd = getWorldBounds()
    if (isJuiceActive()) {
      const ly = getLaunchLineY()
      backCtx.save()
      backCtx.strokeStyle = 'rgba(220, 228, 246, 0.13)'
      backCtx.lineWidth = 1.4 / zoom
      backCtx.beginPath()
      backCtx.moveTo(bnd.left + 16, ly)
      backCtx.lineTo(bnd.right - 16, ly)
      backCtx.stroke()

      backCtx.font = `500 ${(11 / zoom).toFixed(1)}px "IBM Plex Mono", monospace`
      backCtx.textAlign = 'right'
      backCtx.fillStyle = 'rgba(220, 228, 246, 0.28)'
      backCtx.fillText('LAUNCH LINE', bnd.right - 22, ly - 8 / zoom)
      backCtx.restore()

      for (let i = lineGlints.length - 1; i >= 0; i--) {
        const gl = lineGlints[i]
        gl.age += dt
        if (gl.age >= gl.life) { lineGlints.splice(i, 1); continue }
        const p = gl.age / gl.life
        const a = (1 - p) * 0.65
        const halfW = (40 + p * 140) / zoom
        const grad = backCtx.createLinearGradient(gl.x - halfW, ly, gl.x + halfW, ly)
        grad.addColorStop(0, 'rgba(241, 243, 248, 0)')
        grad.addColorStop(0.5, `rgba(241, 243, 248, ${a.toFixed(3)})`)
        grad.addColorStop(1, 'rgba(241, 243, 248, 0)')
        backCtx.save()
        backCtx.strokeStyle = grad
        backCtx.lineWidth = 2.6 / zoom
        backCtx.beginPath()
        backCtx.moveTo(gl.x - halfW, ly)
        backCtx.lineTo(gl.x + halfW, ly)
        backCtx.stroke()
        backCtx.restore()
      }
    }

    for (let i = wallFlashes.length - 1; i >= 0; i--) {
      const wf = wallFlashes[i]
      wf.age += dt
      if (wf.age >= wf.life) { wallFlashes.splice(i, 1); continue }
      const a = (1 - wf.age / wf.life) * wf.strength * 0.45
      const grad = backCtx.createRadialGradient(wf.x, wf.y, 4, wf.x, wf.y, 130)
      grad.addColorStop(0, `rgba(226, 234, 250, ${a.toFixed(3)})`)
      grad.addColorStop(1, 'rgba(226, 234, 250, 0)')
      backCtx.fillStyle = grad
      backCtx.beginPath()
      backCtx.arc(wf.x, wf.y, 130, 0, Math.PI * 2)
      backCtx.fill()
    }

    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i]
      if (b.trail.length < 2) continue
      backCtx.save()
      backCtx.lineCap = 'round'
      backCtx.lineJoin = 'round'
      for (let k = 1; k < b.trail.length; k++) {
        const p0 = b.trail[k - 1], p1 = b.trail[k]
        const frac = k / b.trail.length
        backCtx.strokeStyle = b.accent || '#e2e8f5'
        backCtx.globalAlpha = frac * frac * 0.24
        backCtx.lineWidth = (b.isPuck ? b.r * 0.85 : b.h * 0.32) * frac
        backCtx.beginPath()
        backCtx.moveTo(p0.x, p0.y)
        backCtx.lineTo(p1.x, p1.y)
        backCtx.stroke()
      }
      backCtx.restore()
    }

    if (isJuiceActive() && grab.active && grab.moved && grab.body) {
      const b = grab.body
      const c = Math.cos(b.angle), s = Math.sin(b.angle)
      const ax = b.x + grab.localX * c - grab.localY * s
      const ay = b.y + grab.localX * s + grab.localY * c
      const dist = Math.hypot(grab.wx - ax, grab.wy - ay)
      if (dist > 18) {
        backCtx.save()
        backCtx.strokeStyle = `rgba(226, 232, 246, ${Math.min(0.35, dist / 240).toFixed(3)})`
        backCtx.lineWidth = 1.6 / zoom
        backCtx.setLineDash([5 / zoom, 5 / zoom])
        backCtx.beginPath()
        backCtx.moveTo(ax, ay)
        backCtx.lineTo(grab.wx, grab.wy)
        backCtx.stroke()
        backCtx.restore()
      }
    }

    for (let i = 0; i < bumpers.length; i++) {
      const bm = bumpers[i]
      const age = (now - bm.bornAt) * 0.001
      if (age < 0) continue
      const enter = Math.min(1, age / 0.48)
      const scale = Math.max(0.01, easeOutBack(enter)) * (1 + bm.sq * 0.08)
      bm.flash = Math.max(0, bm.flash - dt * 5.2)
      bm.sqVel += (-bm.sq * 260 - bm.sqVel * 16) * dt
      bm.sq += bm.sqVel * dt

      backCtx.save()
      backCtx.translate(bm.x, bm.y)
      backCtx.scale(scale, scale)

      const g = backCtx.createRadialGradient(0, 0, 2, 0, 0, bm.r * 1.7)
      g.addColorStop(0, `rgba(220, 230, 248, ${(0.09 + bm.flash * 0.28).toFixed(3)})`)
      g.addColorStop(1, 'rgba(220, 230, 248, 0)')
      backCtx.fillStyle = g
      backCtx.beginPath()
      backCtx.arc(0, 0, bm.r * 1.7, 0, Math.PI * 2)
      backCtx.fill()

      backCtx.fillStyle = bm.flash > 0.35 ? '#f5f7fc' : '#141722'
      backCtx.beginPath()
      backCtx.arc(0, 0, bm.r, 0, Math.PI * 2)
      backCtx.fill()

      backCtx.strokeStyle = bm.flash > 0.2 ? '#ffffff' : 'rgba(226, 232, 246, 0.58)'
      backCtx.lineWidth = 2.4
      backCtx.stroke()

      backCtx.strokeStyle = bm.flash > 0.2 ? '#141722' : 'rgba(226, 232, 246, 0.24)'
      backCtx.lineWidth = 1.4
      backCtx.beginPath()
      backCtx.arc(0, 0, bm.r * 0.56, 0, Math.PI * 2)
      backCtx.stroke()

      backCtx.fillStyle = bm.flash > 0.2 ? '#08090c' : 'rgba(235, 240, 250, 0.85)'
      backCtx.beginPath()
      backCtx.arc(0, 0, 4.5, 0, Math.PI * 2)
      backCtx.fill()

      backCtx.restore()
    }

    for (let i = 0; i < bricks.length; i++) {
      const br = bricks[i]
      const age = (now - br.bornAt) * 0.001
      if (age < 0) continue

      if (br.slideAmp > 0) {
        br.x = br.baseX + Math.sin(age * br.slideSpeed + br.slidePhase) * br.slideAmp
        backCtx.save()
        backCtx.strokeStyle = 'rgba(216, 224, 242, 0.14)'
        backCtx.lineWidth = 1.5
        backCtx.beginPath()
        backCtx.moveTo(br.baseX - br.slideAmp - br.w * 0.5, br.y)
        backCtx.lineTo(br.baseX + br.slideAmp + br.w * 0.5, br.y)
        backCtx.stroke()
        backCtx.restore()
      }

      const enter = Math.min(1, age / 0.52)
      const popScale = Math.max(0.01, easeOutBack(enter))
      br.flash = Math.max(0, br.flash - dt * 6.5)
      br.jiggleX *= Math.exp(-16 * dt)
      br.jiggleY *= Math.exp(-16 * dt)
      br.sqVel += (-br.sq * 260 - br.sqVel * 16) * dt
      br.sq += br.sqVel * dt

      const sx = popScale * (1 + br.sq * 0.06)
      const sy = popScale * (1 - br.sq * 0.06)
      const isCore = br.kind === 'core'
      const isNova = br.kind === 'nova'
      const isArmored = br.kind === 'armored'

      backCtx.save()
      backCtx.translate(br.x + br.jiggleX, br.y + br.jiggleY)
      backCtx.scale(sx, sy)

      if (isCore || isNova) {
        const glowCol = isCore ? '229, 196, 124' : '158, 197, 254'
        const grad = backCtx.createRadialGradient(0, 0, 6, 0, 0, br.w * 0.95)
        grad.addColorStop(0, `rgba(${glowCol}, 0.2)`)
        grad.addColorStop(1, `rgba(${glowCol}, 0)`)
        backCtx.fillStyle = grad
        backCtx.beginPath()
        backCtx.arc(0, 0, br.w * 0.95, 0, Math.PI * 2)
        backCtx.fill()
      }

      roundRectPath(backCtx, -br.w * 0.5, -br.h * 0.5, br.w, br.h, 8)
      if (br.flash > 0.3) backCtx.fillStyle = '#ffffff'
      else if (isCore) backCtx.fillStyle = '#1e1a12'
      else if (isNova) backCtx.fillStyle = '#121a28'
      else if (isArmored) backCtx.fillStyle = '#1b1f2c'
      else backCtx.fillStyle = '#141720'
      backCtx.fill()

      backCtx.strokeStyle = br.flash > 0.2
        ? '#ffffff'
        : isCore
          ? 'rgba(229, 196, 124, 0.82)'
          : isNova
            ? 'rgba(158, 197, 254, 0.76)'
            : isArmored
              ? 'rgba(226, 232, 246, 0.52)'
              : 'rgba(226, 232, 246, 0.28)'
      backCtx.lineWidth = isCore || isArmored ? 2.2 : 1.5
      backCtx.stroke()

      if (br.flash <= 0.3) {
        if (isCore) {
          backCtx.strokeStyle = 'rgba(229, 196, 124, 0.85)'
          backCtx.lineWidth = 1.8
          backCtx.beginPath()
          backCtx.moveTo(0, -10); backCtx.lineTo(10, 0)
          backCtx.lineTo(0, 10); backCtx.lineTo(-10, 0)
          backCtx.closePath()
          backCtx.stroke()
          backCtx.fillStyle = '#e5c47c'
          backCtx.beginPath(); backCtx.arc(0, 0, 3, 0, Math.PI * 2); backCtx.fill()
        } else if (isNova) {
          backCtx.strokeStyle = 'rgba(158, 197, 254, 0.72)'
          backCtx.lineWidth = 1.5
          backCtx.beginPath(); backCtx.arc(0, 0, 9 + Math.sin(age * 4) * 1.5, 0, Math.PI * 2); backCtx.stroke()
          backCtx.fillStyle = '#9ec5fe'
          backCtx.beginPath(); backCtx.arc(0, 0, 3.5, 0, Math.PI * 2); backCtx.fill()
        } else if (isArmored && br.hp === 1) {
          backCtx.strokeStyle = 'rgba(241, 243, 248, 0.55)'
          backCtx.lineWidth = 1.4
          backCtx.beginPath()
          backCtx.moveTo(-br.w * 0.24, -br.h * 0.5)
          backCtx.lineTo(-4, -2)
          backCtx.lineTo(10, 4)
          backCtx.lineTo(br.w * 0.18, br.h * 0.5)
          backCtx.stroke()
        } else if (isArmored) {
          backCtx.strokeStyle = 'rgba(226, 232, 246, 0.24)'
          backCtx.lineWidth = 1.2
          roundRectPath(backCtx, -br.w * 0.5 + 5, -br.h * 0.5 + 5, br.w - 10, br.h - 10, 4)
          backCtx.stroke()
        }
      }

      backCtx.restore()
    }

    backCtx.restore()

    applyCanvasCamera(frontCtx, dprF)

    for (let i = shockRings.length - 1; i >= 0; i--) {
      const sr = shockRings[i]
      sr.age += dt
      if (sr.age >= sr.life) { shockRings.splice(i, 1); continue }
      const p = sr.age / sr.life
      const ease = 1 - Math.pow(1 - p, 3)
      const r = sr.startR + (sr.endR - sr.startR) * ease
      frontCtx.save()
      frontCtx.globalAlpha = (1 - p) * 0.68
      frontCtx.strokeStyle = sr.color
      frontCtx.lineWidth = sr.lineW * (1 - p * 0.65)
      frontCtx.beginPath()
      frontCtx.arc(sr.x, sr.y, r, 0, Math.PI * 2)
      frontCtx.stroke()
      frontCtx.restore()
    }

    for (let i = shards.length - 1; i >= 0; i--) {
      const sh = shards[i]
      sh.age += dt
      if (sh.age >= sh.life) { shards.splice(i, 1); continue }
      sh.vy += CFG.gravity * 0.85 * dt
      sh.x += sh.vx * dt
      sh.y += sh.vy * dt
      sh.angle += sh.angVel * dt
      if (sh.y > bnd.bottom - 4) {
        sh.y = bnd.bottom - 4
        sh.vy = -Math.abs(sh.vy) * 0.45
        sh.vx *= 0.8
      }
      const a = 1 - Math.pow(sh.age / sh.life, 2)
      frontCtx.save()
      frontCtx.globalAlpha = a
      frontCtx.translate(sh.x, sh.y)
      frontCtx.rotate(sh.angle)
      frontCtx.fillStyle = '#181c28'
      frontCtx.strokeStyle = sh.color
      frontCtx.lineWidth = 1.5
      frontCtx.fillRect(-sh.w * 0.5, -sh.h * 0.5, sh.w, sh.h)
      frontCtx.strokeRect(-sh.w * 0.5, -sh.h * 0.5, sh.w, sh.h)
      frontCtx.restore()
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i]
      sp.age += dt
      if (sp.age >= sp.life) { sparks.splice(i, 1); continue }
      sp.vy += CFG.gravity * 0.35 * dt
      sp.x += sp.vx * dt
      sp.y += sp.vy * dt
      const p = sp.age / sp.life
      const spd = Math.hypot(sp.vx, sp.vy) || 1
      const len = sp.len * (1 - p * 0.65)
      frontCtx.save()
      frontCtx.globalAlpha = (1 - p) * 0.9
      frontCtx.strokeStyle = sp.color
      frontCtx.lineWidth = 1.8
      frontCtx.lineCap = 'round'
      frontCtx.beginPath()
      frontCtx.moveTo(sp.x, sp.y)
      frontCtx.lineTo(sp.x - (sp.vx / spd) * len, sp.y - (sp.vy / spd) * len)
      frontCtx.stroke()
      frontCtx.restore()
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i]
      pop.age += dt
      if (pop.age >= pop.life) { popups.splice(i, 1); continue }
      const p = pop.age / pop.life
      const popIn = Math.min(1, pop.age / 0.18)
      const s = easeOutBack(popIn)
      const alpha = p < 0.72 ? 1 : 1 - (p - 0.72) / 0.28

      frontCtx.save()
      frontCtx.translate(pop.x, pop.y - p * 64)
      frontCtx.scale(s, s)
      frontCtx.globalAlpha = Math.max(0, alpha)
      frontCtx.font = pop.big ? '600 24px "IBM Plex Mono", monospace' : '600 18px "IBM Plex Mono", monospace'
      frontCtx.textAlign = 'center'
      frontCtx.fillStyle = pop.color
      frontCtx.fillText(pop.text, 0, 0)
      frontCtx.restore()
    }

    frontCtx.restore()

    if (rimFlash > 0.005) {
      rimFlash = Math.max(0, rimFlash - dt * 2.4)
      frontCtx.save()
      frontCtx.setTransform(dprF, 0, 0, dprF, 0, 0)
      frontCtx.strokeStyle = `rgba(${rimFlashCol}, ${(rimFlash * 0.42).toFixed(3)})`
      frontCtx.lineWidth = 6
      frontCtx.strokeRect(3, 3, vpW - 6, vpH - 6)
      frontCtx.restore()
    }
  }

  let lastTime = performance.now()

  function step(now: number) {
    if (disposed) return
    rafId = requestAnimationFrame(step)

    const rawDt = Math.min(0.032, (now - lastTime) / 1000)
    lastTime = now

    if (trauma > 0.001) {
      trauma = Math.max(0, trauma - rawDt * 1.9)
      const mag = trauma * trauma
      shakeX = (Math.random() * 2 - 1) * 14 * mag
      shakeY = (Math.random() * 2 - 1) * 14 * mag
      shakeRot = (Math.random() * 2 - 1) * 0.008 * mag
    } else {
      shakeX = 0; shakeY = 0; shakeRot = 0
    }

    if (displayScore < score) {
      displayScore = Math.min(score, Math.ceil(displayScore + Math.max(1, (score - displayScore) * rawDt * 14)))
      scoreNumEl.textContent = String(displayScore)
    } else if (score === 0 && displayScore !== 0) {
      displayScore = 0
      scoreNumEl.textContent = '0'
    }

    if (combo >= 2 && (phase === 'game' || phase === 'zooming')) {
      const rem = Math.max(0, 1 - (now - lastHitAt) / CFG.comboWindowMs)
      comboFill.style.width = `${(rem * 100).toFixed(1)}%`
      if (rem <= 0) {
        combo = 0
        comboBadge.classList.remove('active')
        comboTrack.classList.remove('active')
      }
    }

    const dt = rawDt

    if (phase === 'collapsed') {
      const elapsed = (now - collapsedAt) * 0.001
      if (elapsed >= CFG.zoomDelaySec) {
        phase = 'zooming'
        zoomStartAt = now
      }
    } else if (phase === 'zooming') {
      const t = Math.min(1, (now - zoomStartAt) / (CFG.zoomDurationSec * 1000))
      const eased = easeInOutCubic(t)
      zoom = 1.0 + (getTargetZoom() - 1.0) * eased

      if (t >= 0.36 && wave === 0) {
        score = 0
        displayScore = 0
        combo = 0
        scoreNumEl.textContent = '0'
        comboBadge.classList.remove('active')
        comboTrack.classList.remove('active')
        buildWave(1)
      }
      if (t >= 0.60 && !scoreHud.classList.contains('visible')) {
        scoreHud.classList.add('visible')
        tidyControls.classList.add('game-on')
      }
      if (t >= 1) {
        phase = 'game'
      }
    } else if (phase === 'returning') {
      const t = Math.min(1, (now - returnStartAt) / 760)
      zoom = returnFromZoom + (1.0 - returnFromZoom) * easeInOutSine(t)

      let allSettled = t >= 1
      const k = 120, d = 20
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i]
        const ax = (b.tx - b.x) * k - b.vx * d
        const ay = (b.ty - b.y) * k - b.vy * d
        b.vx += ax * rawDt; b.vy += ay * rawDt
        b.x += b.vx * rawDt; b.y += b.vy * rawDt
        const errA = -b.angle
        b.angVel += (errA * 125 - b.angVel * 21) * rawDt
        b.angle += b.angVel * rawDt
        b.sq *= 0.8; b.sqVel = 0

        if (Math.hypot(b.tx - b.x, b.ty - b.y) > 0.8 || Math.abs(b.angle) > 0.008) {
          allSettled = false
        }
      }

      if (allSettled) {
        phase = 'tidy'
        zoom = 1.0
        bodies.forEach((b) => {
          b.x = b.tx; b.y = b.ty
          b.vx = 0; b.vy = 0
          b.angle = 0; b.angVel = 0
          b.sq = 0; b.sqVel = 0
        })
      }
    }

    if (nextWaveAt > 0 && now >= nextWaveAt && (phase === 'game' || phase === 'zooming')) {
      nextWaveAt = 0
      buildWave(wave + 1)
    }

    if (dt > 0 && (phase === 'collapsed' || phase === 'zooming' || phase === 'game')) {
      if (grab.active && grab.moved) {
        const wpt = screenToWorld(grab.sx, grab.sy)
        grab.wx = wpt.x
        grab.wy = wpt.y
        if (isJuiceActive() && grab.wy < getLaunchLineY()) {
          releaseGrab(grab.body, true)
        }
      }

      const bounds = getWorldBounds()
      const SUBSTEPS = 4
      const subDt = dt / SUBSTEPS
      const linDamp = Math.exp(-CFG.airDrag * subDt)
      const angDamp = Math.exp(-(CFG.airDrag * 1.4 + 0.3) * subDt)

      for (let s = 0; s < SUBSTEPS; s++) {
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i]
          if (now < b.detachAt) continue

          if (grab.active && grab.body === b && grab.moved) {
            const c = Math.cos(b.angle), sn = Math.sin(b.angle)
            const rx = grab.localX * c - grab.localY * sn
            const ry = grab.localX * sn + grab.localY * c
            const wx = b.x + rx, wy = b.y + ry
            const vpx = b.vx - b.angVel * ry, vpy = b.vy + b.angVel * rx

            const k = CFG.grabStiff
            const damp = Math.sqrt(k) * 1.52
            let fx = (grab.wx - wx) * k - vpx * damp
            let fy = (grab.wy - wy) * k - vpy * damp
            const maxF = 76000
            const fMag = Math.hypot(fx, fy)
            if (fMag > maxF) { fx = (fx / fMag) * maxF; fy = (fy / fMag) * maxF }

            b.vx += fx * b.invMass * subDt
            b.vy += (fy * b.invMass + CFG.gravity * 0.42) * subDt
            b.angVel += (rx * fy - ry * fx) * b.invInertia * subDt
            b.angVel *= Math.exp(-3.4 * subDt)
          } else {
            b.vy += CFG.gravity * subDt
          }

          b.vx *= linDamp
          b.vy *= linDamp
          b.angVel *= angDamp

          const spd = Math.hypot(b.vx, b.vy)
          if (spd > 3100) { b.vx = (b.vx / spd) * 3100; b.vy = (b.vy / spd) * 3100 }
          if (Math.abs(b.angVel) > 13) b.angVel = Math.sign(b.angVel) * 13

          b.x += b.vx * subDt
          b.y += b.vy * subDt
          b.angle += b.angVel * subDt
        }

        const contacts: any[] = []
        for (let i = 0; i < bodies.length; i++) {
          if (now < bodies[i].detachAt) continue
          collideWalls(bodies[i], bounds, contacts)
        }
        for (let i = 0; i < bodies.length; i++) {
          if (now < bodies[i].detachAt) continue
          for (let j = i + 1; j < bodies.length; j++) {
            if (now < bodies[j].detachAt) continue
            const a = bodies[i], b = bodies[j]
            if (!a.isPuck && !b.isPuck) collideBoxBox(a, b, contacts)
            else if (a.isPuck && !b.isPuck) collideCircleBox(a, b, contacts)
            else if (!a.isPuck && b.isPuck) collideCircleBox(b, a, contacts)
          }
        }
        if (contacts.length > 0) solveContacts(contacts)
        if (bricks.length > 0 || bumpers.length > 0) resolveArenaObstacles(now)
      }

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i]
        b.sqVel += (-b.sq * 260 - b.sqVel * 17) * dt
        b.sq = Math.max(-0.22, Math.min(0.22, b.sq + b.sqVel * dt))

        const spd = Math.hypot(b.vx, b.vy)
        if (isJuiceActive() && spd > 420 && !(grab.active && grab.body === b)) {
          b.trail.push({ x: b.x, y: b.y })
          if (b.trail.length > 10) b.trail.shift()
        } else if (b.trail.length > 0) {
          b.trail.shift()
        }

        if (grab.active && grab.body === b) continue
        if (spd < 48 && b.y > bounds.bottom - b.h) {
          b.thrown = false
          b.bounces = 0
          b.ricochet = false
        }
        if (spd < 7 && Math.abs(b.angVel) < 0.06) {
          b.vx *= 0.72; b.vy *= 0.72; b.angVel *= 0.65
        }
      }
    }

    applyCameraDOM()
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i]
      const tx = b.x - b.w * 0.5
      const ty = b.y - b.h * 0.5
      const lift = (grab.active && grab.body === b) ? 1.035 : 1.0
      const sx = lift * (1 + b.sq * 0.55)
      const sy = lift * (1 - b.sq * 0.55)
      b.el.style.transform =
        `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) ` +
        `rotate(${b.angle.toFixed(4)}rad) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`
    }

    renderFX(now, rawDt)
  }

  function openSheet(body: any) {
    selectedId = body.id
    bodies.forEach((b) => { if (!b.isPuck) b.el.classList.toggle('is-selected', b.id === selectedId) })

    if (body.isPuck) {
      sheetBar.style.background = '#cfd6e6'
      sheetMeta.textContent = PROFILE.domain
      sheetBody.innerHTML = `
        <div class="puck-profile-head">
          <img src="${PROFILE.avatar}" alt="${PROFILE.name}" />
          <div>
            <h2 class="sheet-title">${PROFILE.name}</h2>
            <p class="sheet-kind">${PROFILE.domain}</p>
          </div>
        </div>
        <p class="sheet-desc">${PROFILE.tagline}</p>
        <div class="social-links">
          ${PROFILE.links.map((l) => `
            <a class="social-btn" href="${l.href}" target="_blank" rel="noopener noreferrer">
              <span class="social-btn-left">
                ${SOCIAL_ICONS[l.id] || ''}
                <span>${l.label}</span>
              </span>
              <span class="social-handle">${l.handle} ↗</span>
            </a>
          `).join('')}
        </div>
      `
      sheetFoot.innerHTML = ''
      sheetFoot.style.display = 'none'
    } else {
      sheetFoot.style.display = ''
      const p: PortfolioProject = body.project
      sheetBar.style.background = p.accent
      sheetMeta.textContent = `${p.num} · ${p.category}`
      sheetBody.innerHTML = `
        <div class="sheet-img"><img src="${p.thumbHi}" alt="${p.name}" /></div>
        <div>
          <h2 class="sheet-title">${p.name}</h2>
          <p class="sheet-kind">${p.kind}</p>
        </div>
        <p class="sheet-desc">${p.text}</p>
        <div class="sheet-fact">${p.fact}</div>
        <div class="sheet-tags">${p.tags.map((t) => `<span class="sheet-tag">${t}</span>`).join('')}</div>
      `
      sheetFoot.innerHTML = `
        <a class="btn-primary" href="${p.href}" target="_blank" rel="noopener noreferrer">Open project ↗</a>
        ${p.repo ? `<a class="btn-secondary" href="${p.repo}" target="_blank" rel="noopener noreferrer">Source</a>` : ''}
      `
    }

    sheetEl.classList.add('is-open')
    sheetEl.setAttribute('aria-hidden', 'false')
  }

  function closeSheet() {
    selectedId = null
    bodies.forEach((b) => { if (!b.isPuck) b.el.classList.remove('is-selected') })
    sheetEl.classList.remove('is-open')
    sheetEl.setAttribute('aria-hidden', 'true')
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') closeSheet()
  }

  const onResize = () => {
    if (phase === 'tidy') {
      computeGridTargets(true)
    } else {
      computeGridTargets(false)
      if (phase === 'game') zoom = getTargetZoom()
      applyCameraDOM()
      const b = getWorldBounds()
      bodies.forEach((body) => {
        body.x = Math.max(b.left + body.w * 0.5, Math.min(b.right - body.w * 0.5, body.x))
        body.y = Math.max(b.top + body.h * 0.5, Math.min(b.bottom - body.h * 0.5, body.y))
      })
    }
  }

  sheetClose.addEventListener('click', closeSheet)
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('resize', onResize)

  createBodies()
  applyCameraDOM()
  rafId = requestAnimationFrame(step)

  return () => {
    disposed = true
    cancelAnimationFrame(rafId)
    tidyBtn.removeEventListener('click', returnToTidy)
    soundBtn.removeEventListener('click', onSoundToggle)
    sheetClose.removeEventListener('click', closeSheet)
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('resize', onResize)
    if (audioCtx) {
      audioCtx.close().catch(() => {})
      audioCtx = null
    }
  }
}
