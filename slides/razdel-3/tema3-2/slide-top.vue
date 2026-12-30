<script setup>
import { useSlideContext } from '@slidev/client'
const fm = useSlideContext().$frontmatter
const names = ['Числа', 'Модель', 'Обучение', 'PyTorch']
</script>
<template>
  <nav v-if="fm.stage !== undefined" class="stage">
    <span v-for="(n, i) in names" :key="n" :class="{ on: i === fm.stage }">{{ n }}</span>
  </nav>
</template>
<style scoped>
.stage { position: absolute; top: 1rem; right: 3.5rem; display: flex; gap: 1.2rem; font-size: .75rem; color: #6b7280; }
.on { color: #1e40af; font-weight: 700; border-bottom: 2px solid #1e40af; }
</style>
