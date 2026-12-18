<script setup>
import DefaultTheme from 'vitepress/theme'
import VersionWarning from './VersionWarning.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #doc-before>
      <VersionWarning />
    </template>
    <template #sidebar-nav-before>
      <div class="become-sponsor">
        <a
          href="https://github.com/sponsors/System-Glitch/"
          rel="nofollow"
          target="_blank"
        >
          Become a Sponsor
        </a>
      </div>
    </template>
  </Layout>
</template>