<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as pages } from './pages.data.ts'

const { page, site } = useData()

// Old versions are served under `/<version>/` (pages in `src/<version>/`), the latest version at the root.
const version = computed(() => page.value.relativePath.match(/^(v\d+)\//)?.[1])

// Same URL format as VitePress (and the `url` of `pages.data.ts`)
function toUrl(relativePath: string): string {
  return '/' + relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, site.value.cleanUrls ? '' : '.html')
}

// The same page in the latest version, or the introduction if it doesn't exist there
const latestLink = computed(() => {
  const url = toUrl(page.value.relativePath.replace(/^v\d+\//, ''))
  return withBase(pages.includes(url) ? url : toUrl('introduction.md'))
})
</script>

<template>
  <div v-if="version" class="warning custom-block version-warning">
    <p>
      You are reading the documentation for Goyave <strong>{{ version }}</strong>.
      <a :href="latestLink">Go to latest version.</a>
    </p>
  </div>
</template>

<style scoped>
.version-warning {
  margin-bottom: 2rem;
}
</style>