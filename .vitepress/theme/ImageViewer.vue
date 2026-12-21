<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const dialog = ref(null)
const photo = ref(null)
const scale = ref(1)
const x = ref(0)
const y = ref(0)
const dragging = ref(false)
const pointers = new Map()

function open(event) {
  const target = event.target
  if (!(target instanceof Element) || !target.closest('.vp-doc')) return
  const image = target.closest('img') || target.closest('a')?.querySelector(':scope > img:only-child')
  if (!image || image.classList.contains('emoji')) return
  event.preventDefault()
  event.stopPropagation()
  reset()
  photo.value.src = image.currentSrc || image.src
  photo.value.alt = image.alt
  dialog.value.showModal()
}

function reset() {
  pointers.clear()
  dragging.value = false
  scale.value = 1
  x.value = y.value = 0
}

function move(left, top) {
  // Keep at least half of the original fitted frame in view on each axis.
  const limitX = (scale.value - 1) * photo.value.offsetWidth / 2
  const limitY = (scale.value - 1) * photo.value.offsetHeight / 2
  x.value = Math.max(-limitX, Math.min(limitX, left))
  y.value = Math.max(-limitY, Math.min(limitY, top))
}

function zoom(next, cx = innerWidth / 2, cy = innerHeight / 2) {
  const bounded = Math.max(1, Math.min(5, next))
  const ratio = bounded / scale.value
  scale.value = bounded
  // Keep the pixel under the pointer stationary as the image grows.
  move(x.value * ratio + (cx - innerWidth / 2) * (1 - ratio),
       y.value * ratio + (cy - innerHeight / 2) * (1 - ratio))
}

function start(event) {
  if (event.button !== 0 || pointers.size >= 2) return
  photo.value.setPointerCapture(event.pointerId)
  pointers.set(event.pointerId, event)
  dragging.value = true
}

function drag(event) {
  const old = pointers.get(event.pointerId)
  if (!old) return
  pointers.set(event.pointerId, event)
  const other = [...pointers.values()].find(p => p.pointerId !== event.pointerId)
  if (!other) {
    move(x.value + event.clientX - old.clientX, y.value + event.clientY - old.clientY)
    return
  }
  const distance = p => Math.hypot(p.clientX - other.clientX, p.clientY - other.clientY)
  if (distance(old) > 0) {
    zoom(scale.value * distance(event) / distance(old), other.clientX, other.clientY)
  }
}

function end(event) {
  pointers.delete(event.pointerId)
  dragging.value = pointers.size > 0
}

onMounted(() => document.addEventListener('click', open, true))
onUnmounted(() => document.removeEventListener('click', open, true))
watch(() => route.path, () => dialog.value?.close())
</script>

<template>
  <dialog ref="dialog" class="viewer" aria-label="Image viewer"
          @close="reset" @click.self="dialog.close()"
          @wheel.prevent="zoom(scale * Math.exp(-$event.deltaY * 0.002), $event.clientX, $event.clientY)">
    <img ref="photo" alt="" draggable="false"
         :class="{ zoomed: scale > 1, dragging }"
         :style="{ transform: 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')' }"
         @dblclick="zoom(scale > 1 ? 1 : 2, $event.clientX, $event.clientY)"
         @pointerdown="start" @pointermove="drag"
         @pointerup="end" @pointercancel="end" @lostpointercapture="end" />
    <div class="controls">
      <button aria-label="Zoom out" :disabled="scale <= 1" @click="zoom(scale - 0.5)">−</button>
      <button class="reset" aria-label="Reset zoom" title="Reset zoom" @click="reset">{{ Math.round(scale * 100) }}%</button>
      <button aria-label="Zoom in" :disabled="scale >= 5" @click="zoom(scale + 0.5)">+</button>
      <button aria-label="Close image" @click="dialog.close()">×</button>
    </div>
  </dialog>
</template>

<style>
html:has(.viewer[open]) { overflow: hidden }
.vp-doc img:not(.emoji) { cursor: zoom-in }
.viewer[open] {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  padding: 0;
  margin: 0;
  border: none;
  overflow: hidden;
  background: transparent;
  cursor: zoom-out;
}
.viewer::backdrop { background: rgb(5 12 17 / 92%) }
.viewer img {
  flex: none;
  max-width: 96%;
  max-height: calc(100% - 144px);
  touch-action: none;
  user-select: none;
  cursor: zoom-in;
}
.viewer img.zoomed { cursor: grab }
.viewer img.zoomed.dragging { cursor: grabbing }
.viewer .controls {
  position: absolute;
  top: 12px;
  display: flex;
  border-radius: 14px;
  padding: 4px;
  color: white;
  background: #142e34;
  cursor: default;
}
.viewer button { min-width: 44px; height: 44px; font-size: 24px; border-radius: 10px }
.viewer .reset { font-size: 14px; width: 64px }
.viewer button:hover:enabled { background: #066e64 }
.viewer button:disabled { opacity: .45; cursor: default }
</style>
