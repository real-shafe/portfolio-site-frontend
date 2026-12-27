<template>
  <div class="tb-home">
    <h1 class="srOnly">Shafe</h1>

    <main class="stage" aria-label="Shafe portfolio">
      <canvas ref="fxBack" class="fx-back" aria-hidden="true" />
      <div ref="worldEl" class="world" />
      <canvas ref="fxFront" class="fx-front" aria-hidden="true" />
    </main>

    <div ref="scoreHud" class="score-hud" aria-live="polite">
      <div class="score-row">
        <div class="score-block">
          <span class="score-lbl">Score</span>
          <span ref="scoreNumEl" class="score-num">0</span>
        </div>
        <div class="score-block">
          <span class="score-lbl">Wave</span>
          <span ref="waveNumEl" class="score-sub">01</span>
        </div>
        <div ref="bestBlock" class="score-block" hidden>
          <span class="score-lbl">Best</span>
          <span ref="bestNumEl" class="score-sub">0</span>
        </div>
        <span ref="comboBadge" class="score-combo">×2</span>
      </div>
      <div ref="comboTrack" class="combo-track">
        <div ref="comboFill" class="combo-fill" />
      </div>
    </div>

    <div ref="tidyControls" class="tidy-controls">
      <button ref="soundBtn" type="button" class="pill-btn sound-btn" title="Toggle sound">Sound On</button>
      <button ref="tidyBtn" type="button" class="pill-btn">Tidy</button>
    </div>

    <aside ref="sheetEl" class="sheet" aria-hidden="true" aria-label="Details">
      <div ref="sheetBar" class="sheet-bar" />
      <div class="sheet-head">
        <span ref="sheetMeta" />
        <button ref="sheetClose" type="button" class="sheet-close" aria-label="Close">×</button>
      </div>
      <div ref="sheetBody" class="sheet-body" />
      <div ref="sheetFoot" class="sheet-foot" />
    </aside>
  </div>
</template>

<script setup lang="ts">
import { mountToyboxHome } from '~/utils/toybox-home'

useHead({
  title: 'Shafe',
  meta: [{ name: 'theme-color', content: '#08090c' }],
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap',
    },
  ],
})

useSeoMeta({
  description: 'I orchestrate computers to do cool stuff. Interested in LLMs, languages, interface design, and smart engineering.',
  ogTitle: 'Shafe',
  ogDescription: 'I orchestrate computers to do cool stuff. Interested in LLMs, languages, interface design, and smart engineering.',
  ogType: 'website',
  ogUrl: 'https://shafe.dev/',
  ogImage: 'https://shafe.dev/og.jpg',
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Shafe portfolio projects',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Shafe',
  twitterDescription: 'I orchestrate computers to do cool stuff. Interested in LLMs, languages, interface design, and smart engineering.',
  twitterImage: 'https://shafe.dev/og.jpg',
  twitterImageAlt: 'Shafe portfolio projects',
})

const worldEl = ref<HTMLElement | null>(null)
const fxBack = ref<HTMLCanvasElement | null>(null)
const fxFront = ref<HTMLCanvasElement | null>(null)
const tidyControls = ref<HTMLElement | null>(null)
const tidyBtn = ref<HTMLButtonElement | null>(null)
const soundBtn = ref<HTMLButtonElement | null>(null)
const scoreHud = ref<HTMLElement | null>(null)
const scoreNumEl = ref<HTMLElement | null>(null)
const waveNumEl = ref<HTMLElement | null>(null)
const bestBlock = ref<HTMLElement | null>(null)
const bestNumEl = ref<HTMLElement | null>(null)
const comboBadge = ref<HTMLElement | null>(null)
const comboTrack = ref<HTMLElement | null>(null)
const comboFill = ref<HTMLElement | null>(null)
const sheetEl = ref<HTMLElement | null>(null)
const sheetBar = ref<HTMLElement | null>(null)
const sheetMeta = ref<HTMLElement | null>(null)
const sheetBody = ref<HTMLElement | null>(null)
const sheetFoot = ref<HTMLElement | null>(null)
const sheetClose = ref<HTMLButtonElement | null>(null)

let cleanup: (() => void) | null = null

onMounted(() => {
  if (
    !worldEl.value || !fxBack.value || !fxFront.value ||
    !tidyControls.value || !tidyBtn.value || !soundBtn.value ||
    !scoreHud.value || !scoreNumEl.value || !waveNumEl.value ||
    !bestBlock.value || !bestNumEl.value || !comboBadge.value ||
    !comboTrack.value || !comboFill.value ||
    !sheetEl.value || !sheetBar.value || !sheetMeta.value ||
    !sheetBody.value || !sheetFoot.value || !sheetClose.value
  ) return

  cleanup = mountToyboxHome({
    worldEl: worldEl.value,
    fxBack: fxBack.value,
    fxFront: fxFront.value,
    tidyControls: tidyControls.value,
    tidyBtn: tidyBtn.value,
    soundBtn: soundBtn.value,
    scoreHud: scoreHud.value,
    scoreNumEl: scoreNumEl.value,
    waveNumEl: waveNumEl.value,
    bestBlock: bestBlock.value,
    bestNumEl: bestNumEl.value,
    comboBadge: comboBadge.value,
    comboTrack: comboTrack.value,
    comboFill: comboFill.value,
    sheetEl: sheetEl.value,
    sheetBar: sheetBar.value,
    sheetMeta: sheetMeta.value,
    sheetBody: sheetBody.value,
    sheetFoot: sheetFoot.value,
    sheetClose: sheetClose.value,
  })
})

onBeforeUnmount(() => {
  cleanup?.()
  cleanup = null
})
</script>

<style>
.tb-home {
  --tb-bg: #08090c;
  --tb-wash-rgba: rgba(115, 130, 175, 0.08);
  --tb-surface: #14161e;
  --tb-glass: rgba(15, 17, 24, 0.86);
  --tb-glass-strong: rgba(14, 16, 23, 0.95);
  --tb-ink: #f1f3f8;
  --tb-body: #cdd3e2;
  --tb-muted: #8b94ab;
  --tb-border: rgba(255, 255, 255, 0.1);
  --tb-border-hi: rgba(255, 255, 255, 0.24);
  --tb-card-radius: 10px;
  --tb-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --tb-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;

  position: fixed;
  inset: 0;
  overflow: hidden;
  background: var(--tb-bg);
  color: var(--tb-ink);
  font-family: var(--tb-sans);
  user-select: none;
}

.tb-home .srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.tb-home .stage {
  position: fixed;
  inset: 0;
  overflow: hidden;
  background-color: var(--tb-bg);
  background-image: radial-gradient(ellipse 68% 46% at 50% -6%, var(--tb-wash-rgba) 0%, transparent 72%);
  touch-action: none;
}

.tb-home .fx-back {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  display: block;
}

.tb-home .world {
  position: fixed;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  z-index: 2;
  will-change: transform;
}

.tb-home .fx-front {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 6;
  pointer-events: none;
  display: block;
}

.tb-home .phys-tile {
  position: absolute;
  left: 0;
  top: 0;
  background: var(--tb-surface);
  border: 1px solid var(--tb-border);
  border-radius: var(--tb-card-radius);
  overflow: hidden;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 14px 32px rgba(0, 0, 0, 0.56);
  cursor: grab;
  will-change: transform;
  display: flex;
  flex-direction: column;
  touch-action: none;
  transition: box-shadow 0.16s ease, border-color 0.16s ease;
}

.tb-home .phys-tile:hover {
  border-color: rgba(255, 255, 255, 0.28);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    0 18px 40px rgba(0, 0, 0, 0.68);
}

.tb-home .phys-tile.is-grabbed {
  cursor: grabbing;
  border-color: rgba(255, 255, 255, 0.42);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.24),
    0 28px 56px rgba(0, 0, 0, 0.82);
}

.tb-home .phys-tile.is-hit {
  border-color: rgba(255, 255, 255, 0.65);
  transition: border-color 0.04s ease;
}

.tb-home .phys-tile.is-selected {
  border-color: rgba(241, 243, 248, 0.65);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    0 0 0 1px rgba(241, 243, 248, 0.24),
    0 18px 42px rgba(0, 0, 0, 0.72);
}

.tb-home .pt-thumb {
  flex: 1;
  min-height: 0;
  background: #0d0f15;
  overflow: hidden;
  position: relative;
}

.tb-home .pt-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  pointer-events: none;
}

.tb-home .pt-foot {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 22px 10px 8px;
  background: linear-gradient(to top, rgba(8, 9, 13, 0.94) 0%, rgba(8, 9, 13, 0.56) 58%, transparent 100%);
  display: flex;
  align-items: center;
  pointer-events: none;
}

.tb-home .pt-title {
  font-family: var(--tb-sans);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--tb-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tb-home .phys-puck {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 50%;
  background: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.45);
  box-shadow:
    0 0 0 1px rgba(8, 9, 12, 0.85),
    0 14px 34px rgba(0, 0, 0, 0.68);
  overflow: hidden;
  cursor: grab;
  will-change: transform;
  touch-action: none;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}

.tb-home .phys-puck:hover {
  border-color: #ffffff;
  box-shadow:
    0 0 0 1px rgba(8, 9, 12, 0.85),
    0 18px 40px rgba(0, 0, 0, 0.78);
}

.tb-home .phys-puck.is-grabbed {
  cursor: grabbing;
  border-color: #ffffff;
  box-shadow:
    0 0 0 1px rgba(8, 9, 12, 0.85),
    0 26px 52px rgba(0, 0, 0, 0.84);
}

.tb-home .phys-puck.is-hit {
  border-color: #ffffff;
  box-shadow:
    0 0 0 1px rgba(8, 9, 12, 0.85),
    0 0 26px rgba(241, 243, 248, 0.45);
}

.tb-home .phys-puck img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  background: #ffffff;
  filter: none;
  pointer-events: none;
}

.tb-home .tidy-controls {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0;
  transform: translateY(10px);
  pointer-events: none;
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.tb-home .tidy-controls.visible {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.tb-home .pill-btn {
  appearance: none;
  background: var(--tb-glass);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--tb-ink);
  font-family: var(--tb-mono);
  font-size: 0.72rem;
  font-weight: 500;
  padding: 8px 13px;
  border-radius: 10px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 10px 28px rgba(0, 0, 0, 0.5);
  transition: background 0.14s ease, border-color 0.14s ease, transform 0.1s ease;
}

.tb-home .pill-btn:hover {
  background: rgba(28, 32, 44, 0.92);
  border-color: rgba(255, 255, 255, 0.26);
}

.tb-home .pill-btn:active {
  transform: scale(0.96);
}

.tb-home .pill-btn.sound-btn {
  display: none;
}

.tb-home .tidy-controls.game-on .pill-btn.sound-btn {
  display: inline-flex;
}

.tb-home .score-hud {
  position: fixed;
  top: 16px;
  left: 16px;
  z-index: 40;
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: var(--tb-glass);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 9px 14px 8px;
  font-family: var(--tb-mono);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.07),
    0 10px 28px rgba(0, 0, 0, 0.45);
  opacity: 0;
  transform: translateY(-10px);
  pointer-events: none;
  transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.tb-home .score-hud.visible {
  opacity: 1;
  transform: translateY(0);
}

.tb-home .score-row {
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.tb-home .score-block {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.tb-home .score-lbl {
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--tb-muted);
}

.tb-home .score-num {
  font-size: 1.06rem;
  font-weight: 600;
  color: var(--tb-ink);
  font-variant-numeric: tabular-nums;
  display: inline-block;
  transition: transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.tb-home .score-num.bump {
  transform: scale(1.24);
}

.tb-home .score-sub {
  font-size: 0.78rem;
  color: var(--tb-muted);
  font-variant-numeric: tabular-nums;
}

.tb-home .score-combo {
  font-size: 0.76rem;
  font-weight: 600;
  color: #e5c47c;
  opacity: 0;
  transform: scale(0.85);
  transition: opacity 0.18s ease, transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.tb-home .score-combo.active {
  opacity: 1;
  transform: scale(1);
}

.tb-home .combo-track {
  height: 2px;
  width: 100%;
  background: rgba(255, 255, 255, 0.07);
  border-radius: 999px;
  overflow: hidden;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.tb-home .combo-track.active {
  opacity: 1;
}

.tb-home .combo-fill {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, rgba(229, 196, 124, 0.55), #e5c47c);
  transform-origin: left center;
}

.tb-home .sheet {
  position: fixed;
  top: 14px;
  right: 14px;
  bottom: 14px;
  width: 376px;
  max-width: calc(100vw - 28px);
  background: var(--tb-glass-strong);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.13);
  border-radius: 14px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 28px 64px rgba(0, 0, 0, 0.76);
  z-index: 70;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform: translateX(calc(100% + 28px));
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
  user-select: text;
}

.tb-home .sheet.is-open {
  transform: translateX(0);
}

.tb-home .sheet-bar {
  height: 3px;
  background: #cfd6e6;
  flex-shrink: 0;
}

.tb-home .sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.09);
  font-family: var(--tb-mono);
  font-size: 0.71rem;
  color: var(--tb-muted);
}

.tb-home .sheet-close {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.05);
  color: var(--tb-ink);
  width: 28px;
  height: 28px;
  border-radius: 7px;
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
}

.tb-home .sheet-close:hover {
  background: var(--tb-ink);
  color: var(--tb-bg);
  border-color: var(--tb-ink);
}

.tb-home .sheet-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tb-home .sheet-img {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 9px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0d0f15;
}

.tb-home .sheet-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tb-home .sheet-title {
  margin: 0;
  font-family: var(--tb-sans);
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: var(--tb-ink);
}

.tb-home .sheet-kind {
  margin: 4px 0 0;
  font-family: var(--tb-mono);
  font-size: 0.72rem;
  color: var(--tb-muted);
}

.tb-home .sheet-desc {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.56;
  color: var(--tb-body);
  white-space: pre-line;
}

.tb-home .social-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 2px;
}

.tb-home .social-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 11px 13px;
  border-radius: 9px;
  text-decoration: none;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.11);
  color: var(--tb-ink);
  font-size: 0.86rem;
  font-weight: 600;
  transition: background 0.14s ease, border-color 0.14s ease;
}

.tb-home .social-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.24);
}

.tb-home .social-btn-left {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.tb-home .social-icon {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  display: block;
  fill: currentColor;
}

.tb-home .social-handle {
  font-family: var(--tb-mono);
  font-size: 0.72rem;
  font-weight: 400;
  color: var(--tb-muted);
}

.tb-home .sheet-fact {
  padding: 11px 13px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 8px;
  font-family: var(--tb-mono);
  font-size: 0.74rem;
  line-height: 1.5;
  color: var(--tb-ink);
}

.tb-home .sheet-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tb-home .sheet-tag {
  font-family: var(--tb-mono);
  font-size: 0.68rem;
  color: var(--tb-body);
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
}

.tb-home .sheet-foot {
  padding: 14px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(11, 12, 16, 0.45);
  display: flex;
  gap: 8px;
}

.tb-home .btn-primary,
.tb-home .btn-secondary {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 600;
}

.tb-home .btn-primary {
  background: var(--tb-ink);
  color: #08090c;
  border: 1px solid var(--tb-ink);
}

.tb-home .btn-primary:hover {
  background: #ffffff;
}

.tb-home .btn-secondary {
  background: rgba(255, 255, 255, 0.05);
  color: var(--tb-ink);
  border: 1px solid var(--tb-border-hi);
}

.tb-home .btn-secondary:hover {
  background: rgba(255, 255, 255, 0.12);
}

.tb-home .puck-profile-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tb-home .puck-profile-head img {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid rgba(235, 240, 248, 0.8);
  background: #ffffff;
  filter: none;
}

@media (max-width: 760px) {
  .tb-home .tidy-controls {
    right: 10px;
    bottom: 10px;
  }
  .tb-home .score-hud {
    top: 10px;
    left: 10px;
    padding: 7px 10px;
  }
  .tb-home .sheet {
    top: auto;
    left: 8px;
    right: 8px;
    bottom: 8px;
    width: auto;
    max-height: 75dvh;
    transform: translateY(calc(100% + 24px));
  }
  .tb-home .sheet.is-open {
    transform: translateY(0);
  }
}
</style>
