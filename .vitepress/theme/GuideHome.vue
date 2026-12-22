<script setup>
import { ref, onMounted, computed } from 'vue'
import { openSearch } from './openSearch'
import { useData } from 'vitepress'
import Storefront from './Storefront.vue'
import VideoGuides from './VideoGuides.vue'

const { theme } = useData()
const role = ref('Admin')
const guides = {
  Admin: [
    ['store', 'Set up your marketplace', 'Explore the dashboard and choose your store settings.', 'configuration/general-configration'],
    ['users', 'Manage sellers', 'Set up seller registration and account preferences.', 'configuration/seller-configuration'],
    ['percent', 'Set commissions', 'Choose how much you earn from each sale.', 'commission/overview'],
    ['box', 'Configure products', 'Control how sellers list products in your store.', 'configuration/product-configration'],
    ['wallet', 'Pay your sellers', 'Review balances and manage payouts.', 'payment/seller-payment'],
    ['mail', 'Set up email', 'Connect your email provider to send notifications.', 'mail-configuration/mail-smtp']
  ],
  Seller: [
    ['users', 'Join a marketplace', 'Create your account and get ready for approval.', 'seller/seller-guide'],
    ['box', 'List a product', 'Add photos, pricing and shipping details.', 'products/add-products'],
    ['upload', 'Upload products in bulk', 'Prepare a CSV file and import multiple listings.', 'products/add-products-via-CSV'],
    ['truck', 'Fulfill an order', 'Ship items and share tracking information.', 'order/order-fulfillment'],
    ['percent', 'Understand commissions', 'See how fees affect your share of a sale.', 'commission/commission-type'],
    ['wallet', 'Receive payments', 'Learn how the admin manages your payouts.', 'payment/seller-payment']
  ]
}
const icons = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  settings: 'M3 6h5m4 0h9M3 18h9m4 0h5M10 3a3 3 0 1 0 .01 0M14 15a3 3 0 1 0 .01 0',
  store: 'M4 11v10h16V11M9 21v-6h6v6M2 8l2-5h16l2 5v1a3.33 3.33 0 0 1-6.67 0 3.33 3.33 0 0 1-6.66 0A3.33 3.33 0 0 1 2 9z',
  users: 'M2 20v-2q0-5 7-5t7 5v2M9 3a4 4 0 1 0 .01 0M16 4q6 3 0 7m2 3q4 1 4 6',
  percent: 'M4 20L20 4M7 3.5a3.5 3.5 0 1 0 .01 0M17 13.5a3.5 3.5 0 1 0 .01 0',
  box: 'M12 2l10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10M7 4.5l10 5',
  wallet: 'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12q0 2 2 2h15V8m1 4h-5v4h5z',
  mail: 'M2 5h20v14H2zM2 6l10 8 10-8',
  upload: 'M3 15v6h18v-6M12 16V3m-6 6 6-6 6 6',
  truck: 'M3 17H2V5h12v12H8m6-9h4l4 5v4h-2m-6 0h1M6 15a2.5 2.5 0 1 0 .01 0M17.5 15a2.5 2.5 0 1 0 .01 0'
}
onMounted(() => {
  try {
    if (sessionStorage.getItem('marketplace-role') === 'Seller') role.value = 'Seller'
  } catch { /* Storage can be disabled in private browsing. */ }
})

function selectRole(name) {
  role.value = name
  try {
    sessionStorage.setItem('marketplace-role', name)
  } catch { /* Role selection still works for this visit. */ }
}

const metadata = {
  'Getting Started': ['store', 'Getting Started', 'Set up your Wix store and welcome your first sellers.'],
  Configuration: ['settings', 'Configuration', 'Customize registration, product settings, invoices and labels.'],
  Seller: ['users', 'Seller', 'Help sellers join your marketplace and review your terms.'],
  Product: ['box', 'Product', 'Add listings, import a CSV and organize collections.'],
  Order: ['truck', 'Order', 'Fulfill customer orders and share shipment tracking details.'],
  Commission: ['percent', 'Commission', 'Compare commission types and calculate each seller’s share.'],
  'Payment flow': ['wallet', 'Payment Flow', 'Manage balances and pay sellers with PayPal or RazorpayX.'],
  'Mail Configuration': ['mail', 'Mail Configuration', 'Connect your email account using SMTP or Google OAuth.']
}
const topics = computed(() => theme.value.sidebar['/zenith/'].map(group => {
  const key = group.text.trim()
  const [icon, title, description] = metadata[key] || ['grid', key, '']
  return { icon, title, description, items: group.items }
}))
const selected = ref('')
const active = computed(() => topics.value.find(topic => topic.title === selected.value))
const filter = ref('')
const visible = computed(() => {
  const search = filter.value.trim().toLowerCase()
  return topics.value.filter(t => t.title.toLowerCase().includes(search))
})
const panel = ref(null)
function show(title = '') {
  selected.value = title
  panel.value.focus({ preventScroll: true })
  if (panel.value.getBoundingClientRect().top < 70) panel.value.scrollIntoView()
}
</script>

<template>
  <main class="hub">
    <section class="welcome">
      <div class="badge">Multivendor Marketplace for Wix</div>
      <h1>Marketplace <span>Help Center</span></h1>
      <p>Find step-by-step guides for setting up your store, managing sellers and fulfilling orders.</p>
      <button class="find" aria-haspopup="dialog" @click="openSearch">
        <svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        Search all guides… <kbd>K</kbd>
      </button>
      <nav class="popular" aria-label="Popular guides">
        <span>Popular</span>
        <a href="/zenith/seller/seller-guide.html">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path :d="icons.users"/></svg>
          Seller signup
        </a>
        <a href="/zenith/products/add-products.html">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path :d="icons.box"/></svg>
          Add products
        </a>
        <a href="/zenith/payment/seller-payment.html">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path :d="icons.wallet"/></svg>
          Payouts
        </a>
        <a href="#video-guides">
          <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/></svg>
          Video guides
        </a>
      </nav>
    </section>

    <div class="directory">
      <nav aria-label="Guide categories" class="categories">
        <h2>Categories</h2>
        <label class="menu-search">
          <span class="vp-icon DocSearch-Search-Icon" aria-hidden="true"></span>
          <input v-model="filter" placeholder="Filter categories" aria-label="Filter categories" @keydown.esc="filter = ''" />
          <button v-if="filter" aria-label="Clear category filter" @click="filter = ''">×</button>
        </label>
        <button v-if="!filter.trim()" class="choice" :aria-pressed="!active" @click="show()">
          <svg viewBox="0 0 24 24"><path :d="icons.grid"/></svg>All topics
        </button>
        <button v-for="topic in visible" :key="topic.title" class="choice"
                :aria-pressed="topic === active" @click="show(topic.title)">
          <svg viewBox="0 0 24 24"><path :d="icons[topic.icon]"/></svg>{{ topic.title }}
        </button>
        <p v-if="!visible.length">No matching categories</p>
      </nav>
      <section class="directory-content" ref="panel" tabindex="-1" aria-live="polite">
        <select class="mobile-topics" :value="selected" aria-label="Guide categories" @change="show($event.target.value)">
          <option value="">All topics</option>
          <option v-for="topic in topics" :key="topic.title">{{ topic.title }}</option>
        </select>
        <template v-if="active">
          <button class="back" @click="show()">← All topics</button>
          <h2>{{ active.title }}</h2>
          <p>{{ active.description }}</p>
          <div class="cards">
            <a v-for="item in active.items" :key="item.link" class="topic"
               :href="item.link.endsWith('/') ? item.link : item.link + '.html'">
              <span class="symbol" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="icons[active.icon]"/></svg></span>
              <strong>{{ item.text }} <span aria-hidden="true">→</span></strong>
            </a>
          </div>
        </template>
        <template v-else>
          <h2>Browse by topic</h2>
          <div class="cards">
            <button v-for="topic in topics" :key="topic.title" class="topic" @click="show(topic.title)">
              <span class="symbol"><svg viewBox="0 0 24 24"><path :d="icons[topic.icon]"/></svg></span>
              <span class="count">{{ topic.items.length }} {{ topic.items.length === 1 ? 'guide' : 'guides' }}</span>
              <strong>{{ topic.title }} <span aria-hidden="true">→</span></strong>
              <span>{{ topic.description }}</span>
            </button>
          </div>
        </template>
      </section>
    </div>

    <VideoGuides />

    <section class="shortcuts">
      <div>
        <Storefront />
        <h2>Guides by role</h2>
        <div class="roles" role="group" aria-label="Choose your role">
          <button v-for="(_, name) in guides" :key="name" :aria-pressed="role === name" @click="selectRole(name)">{{ name }}</button>
        </div>
      </div>
      <div class="quick-links" aria-live="polite">
        <a v-for="[icon, title, detail, url] in guides[role]" :key="url" :href="'/zenith/' + url + '.html'">
          <svg viewBox="0 0 24 24"><path :d="icons[icon]"/></svg>
          <span><strong>{{ title }}</strong>{{ detail }}</span>
        </a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.hub { color: var(--vp-c-text-1); padding-bottom: 64px }
.welcome {
  padding: 48px 20px 40px;
  text-align: center;
  background: radial-gradient(ellipse at 50% 0%, var(--vp-c-bg) 0%, transparent 82%), var(--vp-c-brand-soft);
}
.badge { color: var(--vp-c-brand-1); font-size: 13px; font-weight: 650; letter-spacing: .04em }
h1 { margin: 12px 0; font-size: clamp(36px, 4.6vw, 60px); line-height: 1.1; letter-spacing: -.055em; font-weight: 750 }
h1 span, .popular a, .back { color: var(--vp-c-brand-1) }
p, .topic, .quick-links a { color: var(--vp-c-text-2); line-height: 1.6 }
svg:not(.market) { width: 21px; height: 21px; flex: none; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round }
.find, .popular, .choice, .quick-links a { display: flex; align-items: center; gap: 12px }
.find { background: var(--vp-c-bg); color: var(--vp-c-text-2); width: min(100%, 640px); margin: 26px auto 15px; border: 1px solid var(--vp-c-divider); padding: 18px 20px; border-radius: 14px; box-shadow: 0 6px 20px #124c4412 }
.find kbd { margin-left: auto; font-size: 12px; border: 1px solid var(--vp-c-divider); padding: 0 7px; border-radius: 6px }
.popular { justify-content: center; flex-wrap: wrap; gap: 8px; font-size: 13px; font-weight: 550 }
.popular span { margin-right: 4px; color: var(--vp-c-text-2) }
.popular a { display: inline-flex; justify-content: center; align-items: center; gap: 7px; min-height: 36px; padding: 5px 13px; border-radius: 24px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); transition: border-color .2s, box-shadow .2s }
.popular a svg { width: 16px; height: 16px }
.popular a:hover, .popular a:focus-visible { border-color: currentColor; box-shadow: 0 3px 10px #124c4414 }
.directory, .shortcuts { width: min(1140px, 92%); margin: 42px auto 0; display: grid; grid-template-columns: 252px 1fr; gap: 44px; align-items: start }
.categories { border: 1px solid var(--vp-c-divider); padding: 18px 14px; border-radius: 18px; position: sticky; top: 84px; max-height: calc(100vh - 104px); overflow: auto }
h2 { font-size: 26px; line-height: 1.3; letter-spacing: -.035em; font-weight: 680; margin-bottom: 20px }
.categories h2 { font-size: 18px; margin: 0 8px 16px }
.choice { width: 100%; border-radius: 9px; padding: 12px 10px; font-size: 14px; font-weight: 500; text-align: left }
.choice:hover, .quick-links a:hover { background: var(--vp-c-bg-alt) }
.choice[aria-pressed=true] { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 650 }
.directory-content { scroll-margin-top: 90px; outline: none }
.cards, .quick-links { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px }
.topic { border: 1px solid var(--vp-c-divider); border-radius: 16px; padding: 22px; text-align: left }
.topic { display: grid; grid-template-columns: 1fr auto; align-content: start; font-size: 14px }
.topic strong, .topic > span:last-child { grid-column: 1 / -1 }
.topic strong { font-size: 19px; letter-spacing: -.03em; margin: 14px 0 4px; color: var(--vp-c-text-1) }
.topic strong span { float: right; color: var(--vp-c-brand-1) }
.count { font-size: 13px; align-self: center }
.symbol { display: grid; place-items: center; width: 44px; height: 44px; background: #d7f6ed; color: #066e64; border-radius: 13px }
.topic:nth-child(4n+2) .symbol { color: #6543aa; background: #eee9ff }
.topic:nth-child(4n+3) .symbol { color: #aa5115; background: #fff0d9 }
.topic:nth-child(4n) .symbol { color: #275daf; background: #e5efff }
.topic:hover, .find:hover { border-color: var(--vp-c-brand-1); box-shadow: 0 6px 20px #124c4412 }
p + .cards { margin-top: 14px }
.back { margin-bottom: 18px; font-size: 14px }
.shortcuts { border-top: 1px solid var(--vp-c-divider); padding-top: 36px; align-items: center }
.shortcuts > div:first-child { text-align: center }
.market { width: 175px; margin: 0 auto 12px }
.roles { display: inline-flex; padding: 4px; background: var(--vp-c-bg-alt); border-radius: 12px }
.roles button { padding: 8px 20px; font-weight: 600; font-size: 14px; border-radius: 9px }
.roles button[aria-pressed=true] { background: var(--vp-c-brand-3); color: white }
.quick-links a { padding: 12px; font-size: 14px; border-radius: 12px }
.quick-links strong { display: block; color: var(--vp-c-text-1); font-size: 16px }
.quick-links svg { color: var(--vp-c-brand-1) }
.mobile-topics { display: none }
@media (max-width: 950px) {
  .categories { display: none }
  .directory, .shortcuts { grid-template-columns: 1fr; gap: 20px; margin-top: 26px }
  .mobile-topics { display: block; width: 100%; padding: 12px; margin-bottom: 20px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg); color: inherit; appearance: auto }
}
@media (max-width: 620px) {
  .welcome { padding: 32px 16px }
  .welcome p { font-size: 14px }
  .find kbd { display: none }
  .popular { display: grid; grid-template-columns: repeat(2, 1fr); max-width: 360px; margin: auto; font-size: 12px }
  .popular span { grid-column: 1 / -1; margin: 0 }
  .popular a { min-height: 40px; padding: 5px }
  .cards, .quick-links { grid-template-columns: 1fr; gap: 12px }
  .topic { padding: 16px }
  .topic strong { margin-top: 8px }
}
</style>
