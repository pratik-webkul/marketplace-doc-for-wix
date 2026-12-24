<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { videos } from './videos.mjs'

const count = videos.length
const index = ref(0)
const current = computed(() => videos[index.value])
const wrap = i => (i + count) % count
const cards = computed(() => {
  const offsets = count >= 3 ? [-1, 0, 1] : count === 2 ? [0, 1] : [0]
  return offsets.map(offset => ({ ...videos[wrap(index.value + offset)], offset }))
})

const direction = ref('forward')
const hovered = ref(false)
const keyboard = ref(false)
const paused = ref(false)
const interacting = ref(false)
const hidden = ref(true)
const loaded = ref(false)
const player = ref(null)
const stopped = computed(() => paused.value || interacting.value || hidden.value || hovered.value || keyboard.value)
const cycle = ref(0)

function move(step) {
  if (step) {
    direction.value = step > 0 ? 'forward' : 'backward'
    interacting.value = false
    loaded.value = false
    index.value = wrap(index.value + step)
  }
  cycle.value++
}

function select(i) {
  const distance = wrap(i - index.value)
  move(distance > count / 2 ? distance - count : distance)
}

function toggle() {
  if (interacting.value) {
    interacting.value = false
    paused.value = false
  } else {
    paused.value = !paused.value
  }
}

function visibility() {
  hidden.value = document.hidden
}

// Clicking inside a cross-origin player transfers focus to its browsing context.
function checkPlayer() {
  if (document.activeElement === player.value) interacting.value = true
}

onMounted(() => {
  paused.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  visibility()
  document.addEventListener('visibilitychange', visibility)
  window.addEventListener('blur', checkPlayer)
})
onUnmounted(() => {
  document.removeEventListener('visibilitychange', visibility)
  window.removeEventListener('blur', checkPlayer)
})
</script>

<template>
  <section v-if="count" id="video-guides" aria-labelledby="video-heading" aria-roledescription="carousel"
           @focusin="keyboard = $event.target.matches(':focus-visible')" @focusout="keyboard = false"
           @pointerdown="keyboard = false" @keydown="keyboard = true">
    <header>
      <h2 id="video-heading">Video guides</h2>
      <button v-if="count > 1" class="toggle" @click="toggle">
        <span aria-hidden="true">{{ paused || interacting ? '▶' : 'Ⅱ' }}</span>
        {{ paused || interacting ? 'Resume slideshow' : 'Pause slideshow' }}
      </button>
    </header>
    <div class="stage" :class="direction">
      <TransitionGroup name="slide" move-class="positioned">
        <div v-for="card in cards" :key="card.id" class="card" :data-offset="card.offset">
          <img :src="'https://i.ytimg.com/vi/' + card.id + '/hqdefault.jpg'" loading="lazy" alt="">
          <button v-if="card.offset" class="preview" @click="move(card.offset)"
                  :aria-label="(card.offset < 0 ? 'Previous video, ' : 'Next video, ') + card.title">
            <span>{{ card.title }}</span>
          </button>
        </div>
      </TransitionGroup>
      <!-- Keep the player outside the leaving cards so even a long jump removes it immediately. -->
      <div class="player" @pointerenter="hovered = $event.pointerType === 'mouse'" @pointerleave="hovered = false">
        <iframe :key="current.id" :class="{ loaded }" @load="loaded = true" ref="player"
                :src="'https://www.youtube-nocookie.com/embed/' + current.id" :title="current.title"
                loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen />
      </div>
    </div>
    <div v-if="count > 1" class="timeline" aria-hidden="true">
      <div :key="cycle" class="elapsed" :class="{ stopped }" @animationend="move(1)" />
    </div>
    <div class="details" :aria-live="stopped ? 'polite' : 'off'" aria-atomic="true">
      <small>{{ index + 1 }} of {{ count }}</small>
      <h3>{{ current.title }}</h3>
      <p>{{ current.description }}</p>
      <a :href="'https://www.youtube.com/watch?v=' + current.id" target="_blank" rel="noopener noreferrer">
        Watch on YouTube <span aria-hidden="true">↗</span>
      </a>
    </div>
    <nav v-if="count > 1" aria-label="Video navigation">
      <button class="arrow" aria-label="Previous video" @click="move(-1)">←</button>
      <div class="dots">
        <button v-for="(video, i) in videos" :key="video.id" :aria-current="i === index"
                :aria-label="'Video ' + (i + 1) + ', ' + video.title" @click="select(i)" />
      </div>
      <button class="arrow" aria-label="Next video" @click="move(1)">→</button>
    </nav>
  </section>
</template>

<style scoped>
section {
  --center: 62%;
  --side: 37%;
  --motion: 580ms cubic-bezier(.22, .7, .25, 1);
  width: min(1240px, 94%);
  margin: 42px auto 0;
  scroll-margin-top: 90px;
  padding: clamp(20px, 3vw, 40px);
  border-radius: 18px;
  background: linear-gradient(120deg, var(--vp-c-bg), color-mix(in srgb, var(--vp-c-brand-soft) 60%, var(--vp-c-bg)));
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
}
header, nav, .dots, .toggle { display: flex; align-items: center; gap: 12px }
header { justify-content: space-between; margin-bottom: 26px; flex-wrap: wrap }
h2 { font-size: 26px; font-weight: 680; letter-spacing: -.035em; line-height: 1.3 }
.stage { position: relative; isolation: isolate; --slide: 40% }
.stage.backward { --slide: -40% }
.stage::before { content: ''; display: block; width: var(--center); aspect-ratio: 16 / 9 }
.card, .player {
  position: absolute;
  overflow: hidden;
  border-radius: 14px;
  top: 0;
  left: calc((100% - var(--center)) / 2);
  width: var(--center);
  height: 100%;
}
.card {
  z-index: 2;
  background: var(--vp-c-bg-alt);
  box-shadow: 0 14px 32px #041c2940, 0 3px 8px #041c2926;
  transition-property: left, top, width, height, transform, opacity, filter, box-shadow;
  transition-duration: 580ms;
  transition-timing-function: cubic-bezier(.22, .7, .25, 1);
}
/* CSS positions the cards directly. Disable Vue's additional move transform. */
.positioned { transition: none }
.card:not([data-offset="0"]) {
  z-index: 1;
  top: 11%;
  height: 78%;
  width: var(--side);
  filter: saturate(.75) brightness(.9);
  box-shadow: 0 7px 18px #041c2929;
}
[data-offset="-1"] { left: 1%; transform: perspective(900px) rotateY(15deg) }
[data-offset="1"] { left: calc(99% - var(--side)); transform: perspective(900px) rotateY(-15deg) }
.stage .slide-enter-from, .stage .slide-leave-to { opacity: 0; transform: translateX(var(--slide)) scale(.8) }
.stage .slide-leave-to { transform: translateX(calc(-1 * var(--slide))) scale(.8) }
.stage .slide-leave-active { pointer-events: none; z-index: 0 }
.card img, iframe, .preview { display: block; width: 100%; height: 100%; border: 0 }
.card img { object-fit: cover }
.preview {
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 30%, #030e1dd9);
  color: white;
  display: flex;
  align-items: end;
  padding: 5%;
  font-weight: 650;
  line-height: 1.3;
  font-size: clamp(13px, 1.3vw, 17px);
  text-align: left;
}
.preview span { width: 45%; text-wrap: balance }
[data-offset="1"] .preview { justify-content: end; text-align: right }
.card:has(.preview:hover), .card:focus-within { filter: none }
.player { z-index: 3 }
iframe { opacity: 0; transition: opacity .2s ease .48s }
iframe.loaded { opacity: 1 }
.timeline {
  position: relative;
  width: var(--center);
  height: 4px;
  margin: 16px auto 0;
  border-radius: 4px;
  overflow: hidden;
  background: color-mix(in srgb, var(--vp-c-brand-1) 18%, transparent);
}
.elapsed {
  height: 100%;
  background: var(--vp-c-brand-1);
  transform-origin: left;
  animation: fill 5s linear both;
}
.elapsed.stopped { animation-play-state: paused }
@keyframes fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.details { margin: 10px auto 18px; max-width: 64ch; text-align: center }
small, a, button { color: var(--vp-c-brand-1); font-size: 14px; font-weight: 600 }
small { font-variant-numeric: tabular-nums }
h3 { font-size: clamp(20px, 2vw, 26px); font-weight: 680; line-height: 1.25; letter-spacing: -.025em; margin-top: 5px }
p { font-size: 15px; color: var(--vp-c-text-2); line-height: 1.5; min-height: 3em; margin: 8px 0 }
a:hover { text-decoration: underline }
nav, .dots { justify-content: center }
.dots { gap: 0; flex-wrap: wrap }
.dots button { width: 26px; height: 36px; display: grid; place-items: center; border-radius: 12px }
.dots button::before { content: ''; width: 8px; height: 8px; background: var(--vp-c-text-3); border-radius: 8px; transition: width var(--motion) }
.dots button:hover::before, .dots [aria-current=true]::before { background: var(--vp-c-brand-1) }
.dots [aria-current=true]::before { width: 18px }
.arrow, .toggle { height: 40px; border-radius: 20px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg) }
.arrow { flex: 0 0 40px; font-size: 21px }
.toggle { padding: 0 14px; gap: 8px }
.arrow:hover, .toggle:hover { border-color: currentColor; background: var(--vp-c-brand-soft) }
:is(button, a):focus-visible { outline: 3px solid var(--vp-c-brand-1); outline-offset: 2px }
.preview:focus-visible { outline-offset: -5px; outline-color: white }
@media (max-width: 759px) {
  section { --center: 76%; --side: 24%; padding: 18px 8px; margin-top: 26px }
  header { padding: 0 6px; margin-bottom: 18px }
  h2 { font-size: 22px }
  .preview span { display: none }
  .toggle { font-size: 12px; padding: 0 10px }
  .timeline { margin-top: 12px }
  nav { gap: 6px }
}
@media (max-width: 540px) {
  h3 { min-height: 2.5em }
  p { min-height: 4.5em }
}
@media (max-width: 370px) {
  p { min-height: 6em }
  header { justify-content: center }
}
@media (prefers-reduced-motion: reduce) {
  .card, iframe, .dots button::before { transition: none }
}
</style>
