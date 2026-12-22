<script setup>
import { computed, ref, onMounted } from 'vue'

const videos = [
  ['vdvnhMSFX7s', 'Add sellers as an admin'],
  ['ftMuliv-1tU', 'Add products to your marketplace'],
  ['E_WmbE3uVJg', 'Prepare a bulk product upload vis CSV'],
  ['HZdiQWclnwA', 'Process an order'],
  ['5tk5tlFRprw', 'Set marketplace commissions'],
  ['Jk6C7CpX_I8', 'Pay your sellers'],
]
const index = ref(0)
const paused = ref(true)
const playing = ref(false)
const cards = computed(() => [-2, -1, 0, 1, 2].map(offset => {
  const position = (index.value + offset + videos.length) % videos.length
  const [id, title] = videos[position]
  return { id, title, offset, position }
}))

function move(step) {
  playing.value = false
  index.value = (index.value + step + videos.length) % videos.length
}

function setPaused(value) {
  paused.value = value
  if (!value) playing.value = false
}

function select(offset) {
  setPaused(true)
  if (offset) move(offset)
  else playing.value = true
}

onMounted(() => setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches))
</script>

<template>
  <section id="video-guides" class="videos" aria-label="Multivendor video guides" aria-roledescription="carousel">
    <header>
      <h2>Video guides</h2>
      <button class="toggle" @click="setPaused(!paused)">
        <span aria-hidden="true">{{ paused ? '▶' : 'Ⅱ' }}</span>
        {{ paused ? 'Resume slideshow' : 'Pause slideshow' }}
      </button>
    </header>
    <div class="stage" @focusin="setPaused(true)">
      <div v-for="card in cards" :key="card.id" class="card" :data-offset="card.offset"
           :inert="Math.abs(card.offset) > 1">
        <iframe v-if="playing && !card.offset" :title="card.title"
                :src="'https://www.youtube-nocookie.com/embed/' + card.id + '?autoplay=1'"
                allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen />
        <button v-else class="poster" @click="select(card.offset)"
                :aria-label="(card.offset < 0 ? 'Previous video, ' : card.offset ? 'Next video, ' : 'Play ') + card.title">
          <img :src="'https://i.ytimg.com/vi/' + card.id + '/hqdefault.jpg'" alt="" loading="lazy">
          <span v-if="!card.offset" class="play" aria-hidden="true">▶</span>
        </button>
        <small>{{ card.offset < 0 ? 'Previous' : card.offset ? 'Up next' : playing ? 'Now playing' : 'Featured' }}</small>
        <strong>{{ card.title }}</strong>
      </div>
    </div>
    <div class="controls">
      <button aria-label="Previous video" @click="move(-1)">←</button>
      <span :aria-live="paused ? 'polite' : 'off'">{{ index + 1 }} / {{ videos.length }}</span>
      <div class="track" aria-hidden="true">
        <div v-if="!playing" :key="index" class="progress" :class="{ paused }" @animationend="move(1)"></div>
      </div>
      <button aria-label="Next video" @click="move(1)">→</button>
    </div>
  </section>
</template>

<style scoped>
.videos { width: min(1140px, 92%); margin: 42px auto 0 }
header, .controls, .toggle { display: flex; align-items: center; gap: 12px }
header { justify-content: space-between; flex-wrap: wrap; margin-bottom: 24px }
h2 { font-size: 26px; font-weight: 680; letter-spacing: -.035em; line-height: 1.3 }
.stage { position: relative; overflow: hidden; padding-top: 30.375%; padding-bottom: 102px }
.card { position: absolute; top: 0; left: 23%; width: 54%; text-align: center; transition: top .55s, left .55s, width .55s, transform .55s, opacity .4s }
.card:not([data-offset="0"]) { width: 21%; transform: translateY(min(90px, 7vw)) }
.card[data-offset="-1"] { left: 0 }
.card[data-offset="1"] { left: 79% }
.card[data-offset="-2"] { left: -23%; opacity: 0 }
.card[data-offset="2"] { left: 102%; opacity: 0 }
.poster, iframe { display: grid; place-items: center; position: relative; width: 100%; aspect-ratio: 16/9; height: auto; border: 0; border-radius: 16px; overflow: hidden; background: #0b3037 }
.poster:focus-visible { outline-offset: -4px }
.poster img { position: absolute; width: 100%; height: 100%; object-fit: cover; transition: filter .25s }
.poster:hover img { filter: brightness(.8) }
.play { position: relative; background: white; color: #066e64; border-radius: 50%; width: 60px; line-height: 60px; font-size: 22px; box-shadow: 0 4px 22px #0004 }
small, strong { display: block }
small { color: var(--vp-c-brand-1); font-size: 12px; font-weight: 650; margin: 12px 0 3px; line-height: 18px }
strong { font-size: 15px; line-height: 1.3; font-weight: 620; text-wrap: balance }
.card[data-offset="0"] strong { font-size: 20px; letter-spacing: -.025em }
.controls { margin: 0 auto; width: min(410px, 100%); font-size: 14px; font-variant-numeric: tabular-nums }
.controls span { min-width: 50px; text-align: center }
.track { flex: 1; height: 5px; background: var(--vp-c-divider); border-radius: 8px; overflow: hidden }
.progress { height: 100%; background: var(--vp-c-brand-1); transform-origin: left; animation: fill 5s linear both }
.paused { animation-play-state: paused }
@keyframes fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.toggle, .controls button { color: var(--vp-c-brand-1); font-weight: 600; border: 1px solid var(--vp-c-divider); border-radius: 24px; height: 42px }
.toggle { padding: 0 16px; font-size: 14px }
.controls button { flex: 0 0 42px; font-size: 20px }
.controls button:hover, .toggle:hover { background: var(--vp-c-brand-soft) }
@media (max-width: 760px) {
  .stage { padding-top: 84%; padding-bottom: 210px }
  .card { left: 0; width: 100% }
  .card:not([data-offset="0"]) { width: 48%; top: calc(51.75vw + 92px); transform: none }
  .card[data-offset="0"] strong { font-size: 17px }
  .card[data-offset="1"] { left: 52% }
  .card[data-offset="-2"] { left: -52% }
  strong { font-size: 13px }
  small { margin-top: 7px }
  .poster { border-radius: 10px }
}
@media (prefers-reduced-motion: reduce) {
  .card { transition: none }
}
</style>
