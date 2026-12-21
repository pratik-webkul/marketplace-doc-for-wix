<script setup>
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({ location: String })
const { theme, page } = useData()
const query = ref('')
const input = ref(null)
const results = ref(null)
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '')
const term = computed(() => normalize(query.value))
const matches = computed(() => {
  if (!term.value) return []
  const groups = [...theme.value.sidebar['/zenith/']]
  if (props.location !== 'sidebar') groups.push({ text: 'Navigation', items: theme.value.nav })
  return groups.map(group => ({
    text: group.text,
    items: group.items.filter(item =>
      normalize(group.text + ' ' + item.text).includes(term.value)
    )
  })).filter(group => group.items.length)
})

function href(link) {
  return link.startsWith('/') && !link.endsWith('/') ? link + '.html' : link
}
function reset() {
  query.value = ''
  input.value?.focus()
}
watch(() => page.value.relativePath, () => { query.value = '' })
</script>

<template>
  <div class="menu-filter" :class="['filter-' + location, { filtering: term }]"
       @keydown.esc.stop.prevent="reset">
    <label class="menu-search">
      <span class="vp-icon DocSearch-Search-Icon" aria-hidden="true"></span>
      <input ref="input" v-model="query" type="text" placeholder="Search menu"
             aria-label="Search menu" autocomplete="off"
             @keydown.down.prevent="results?.querySelector('a')?.focus()"
             @keydown.enter.prevent="results?.querySelector('a')?.click()" />
      <button v-if="query" type="button" aria-label="Clear menu search" @click="reset">×</button>
    </label>
    <div v-if="term" ref="results" class="menu-results" aria-live="polite">
      <p v-if="!matches.length">No matching menu items</p>
      <div v-for="group in matches" :key="group.text">
        <strong>{{ group.text }}</strong>
        <a v-for="item in group.items" :key="item.link" :href="href(item.link)"
           @click="query = ''">{{ item.text }}</a>
      </div>
    </div>
  </div>
</template>
