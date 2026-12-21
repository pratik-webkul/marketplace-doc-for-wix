<script setup>
import DefaultTheme from 'vitepress/theme'
import { onMounted, computed } from 'vue'
import { useData } from 'vitepress'
import ImageViewer from './ImageViewer.vue'
import MenuSearch from './MenuSearch.vue'

const { theme, page } = useData()
const section = computed(() => {
  const path = '/' + page.value.relativePath.replace(/(index)?\.md$/, '')
  return theme.value.sidebar['/zenith/'].find(group =>
    group.items.some(item => item.link === path)
  )?.text
})

const { Layout } = DefaultTheme

onMounted(() => {
  if (!document.getElementById('google-translate-script')) {
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages:'af,sq,ar,hy,az,eu,be,bn,bs,bg,ca,ceb,ny,zh-CN,zh-TW,hr,cs,da,nl,en,eo,et,tl,fi,fr,gl,ka,de,el,gu,ht,ha,haw,he,hi,hmn,hu,is,id,ga,it,ja,jw,kn,kk,km,ko,ku,ky,lo,la,lv,lt,lb,mk,mg,ms,ml,mt,mi,mr,mn,my,ne,no,ps,fa,pl,pt,pa,ro,ru,sm,gd,sr,st,sn,sd,si,sk,sl,so,es,su,sw,sv,tg,ta,te,th,tr,uk,ur,uz,vi,cy,xh,yi,yo,zu',
          layout:
            window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        'google_translate_element'
      )
    }

    const script = document.createElement('script')
    script.id = 'google-translate-script'
    script.src =
      'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
    script.async = true

    document.body.appendChild(script)
  }
})
</script>

<template>
  <ImageViewer />
  <Layout>
    <template #nav-screen-content-before><MenuSearch location="mobile" /></template>
    <template #sidebar-nav-before><MenuSearch location="sidebar" /></template>
    <template #doc-before>
      <nav class="guide-trail" aria-label="Breadcrumb">
        <a href="/">All guides</a>
        <span v-if="section">{{ section }}</span>
      </nav>
    </template>
    <template #nav-bar-content-after>
      <div id="google_translate_element"></div>
    </template>
  </Layout>
</template>