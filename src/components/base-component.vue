<template>
  <div class="base-component">
    <slot />
  </div>
</template>

<script setup lang="ts">
// Props 定义
interface Props {
  title?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  title: '',
  disabled: false
})
</script>

<style scoped lang="scss">
.base-component {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
