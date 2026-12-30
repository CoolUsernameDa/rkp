<script setup>
defineProps({ step: { type: Number, default: 0 } })
const caps = [['пиксели', 'яркости от 0 до 1'], ['детали', 'границы и пятна'], ['части', 'ухо, глаз, нос'], ['признаки', '1280 чисел'], ['оценки', 'по одной на класс']]
</script>
<template>
  <div class="pp">
    <div v-for="([t, d], i) in caps" :key="t" :style="{ opacity: step >= i ? 1 : .12 }">
      <svg viewBox="0 0 100 100">
        <g v-if="i === 0"><rect v-for="n in 25" :key="n" :x="(n - 1) % 5 * 20" :y="Math.floor((n - 1) / 5) * 20" width="19" height="19" fill="#2563eb" :opacity=".15 + (n * 7 % 10) / 12" /></g>
        <path v-if="i === 1" d="M10 70L45 15M55 20h35M20 90h50M75 45v40" stroke="#2563eb" stroke-width="7" fill="none" />
        <g v-if="i === 2" stroke="#2563eb" stroke-width="4" fill="none"><path d="M10 55L28 10L48 52Z" /><circle cx="72" cy="30" r="16" /><circle cx="72" cy="30" r="5" /><path d="M35 72h30L50 92Z" /></g>
        <g v-if="i === 3"><text v-for="(v, k) in ['0.90', '0.00', '0.20', '⋮']" :key="k" x="50" :y="22 + k * 24" text-anchor="middle" style="font-size:18px">{{ v }}</text></g>
        <g v-if="i === 4" fill="#2563eb"><rect x="10" y="10" width="80" height="18" /><rect x="10" y="42" width="6" height="18" /><rect x="10" y="74" width="16" height="18" /></g>
      </svg>
      <b>{{ t }}</b><small>{{ d }}</small>
    </div>
  </div>
</template>
<style scoped>
.pp { display: flex; gap: 1rem; margin: 1.5rem 0; }
.pp > div { flex: 1; text-align: center; border: 2px solid #e5e7eb; border-radius: 10px; padding: .8rem; transition: opacity .3s; }
svg { width: 100%; height: 7rem; } small { display: block; color: #6b7280; }
</style>
