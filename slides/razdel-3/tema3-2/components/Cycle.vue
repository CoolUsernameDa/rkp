<script setup>
defineProps({ step: { type: Number, default: 0 } })
const c = [['1. Прямой проход', 'доля «кошка»', '0.81'], ['2. Ошибка', 'loss = −ln 0.81', '0.21'], ['3. Градиент', 'производные', '−0.17, 0, −0.04'], ['4. Шаг', 'новые веса', '2.17, −1, −0.96']]
</script>
<template>
  <div class="cy"><div v-for="([t, d, v], i) in c" :key="t" :class="{ on: step >= i }"><b>{{ t }}</b><p>{{ d }}</p><strong>{{ v }}</strong></div></div>
  <div class="back" :style="{ opacity: step >= 4 ? 1 : .1 }">↺ повторить с новыми весами и следующими фото</div>
</template>
<style scoped>
.cy { display: flex; gap: .8rem; margin-top: 2rem; }
.cy > div { flex: 1; border: 2px solid #e5e7eb; border-radius: 10px; padding: 1rem; text-align: center; opacity: .2; }
.cy > div.on { opacity: 1; border-color: #2563eb; } strong { color: #2563eb; }
.back { margin-top: 1rem; border: 2px dashed #2563eb; border-top: 0; border-radius: 0 0 20px 20px; padding: .8rem; text-align: center; color: #2563eb; }
</style>
