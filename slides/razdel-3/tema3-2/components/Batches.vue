<script setup>
defineProps({ step: { type: Number, default: 0 } })
const done = [0, 1, 2, 75]
</script>
<template>
  <div class="bt"><i v-for="n in 75" :key="n" :class="{ on: n <= done[Math.min(step, 3)] }" /></div>
  <p>Обработано батчей: {{ done[Math.min(step, 3)] }} из 75</p>
</template>
<style scoped>
.bt { display: grid; grid-template-columns: repeat(15, 2rem); gap: .4rem; justify-content: center; }
i { height: 2rem; background: #e5e7eb; border-radius: 4px; transition: background .4s; } i.on { background: #2563eb; }
p { text-align: center; }
</style>
