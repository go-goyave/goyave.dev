<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, type DefaultTheme } from 'vitepress'
import VPNavMenuGroup from 'vitepress/dist/client/theme-default/components/VPNavMenuGroup.vue'

const props = defineProps<{
  // One entry per version. `activeMatch` decides which version the current page belongs to.
  items: (DefaultTheme.NavItemWithLink & { activeMatch: string })[]
  // Set by VitePress when the navbar is shown in the mobile menu
  screenMenu?: boolean
}>()

const route = useRoute()

const item = computed(() => ({
  text: props.items.find((version) => new RegExp(version.activeMatch).test(route.path))?.text,
  items: props.items,
}))
</script>

<template>
  <VPNavMenuGroup :item="item" :screen="screenMenu" />
</template>