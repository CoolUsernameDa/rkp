<script setup>
defineProps({ step: { type: Number, default: 0 } })
const items = [{ t: 'на границе тёмного и светлого', p: [0, 0, 1], r: 3 }, { t: 'на ровном светлом участке', p: [1, 1, 1], r: 0 }]
const W = [-1, 0, 1]
</script>
<template>
  <div class="row">
    <figure><div class="g"><span v-for="i in 9" :key="i" class="w">{{ W[(i - 1) % 3] }}</span></div><figcaption>веса нейрона</figcaption></figure>
    <figure v-for="(it, k) in items" :key="k" :style="{ opacity: step > k ? 1 : 0 }">
      <div class="g"><span v-for="i in 9" :key="i" :style="{ background: it.p[(i - 1) % 3] ? '#fff' : '#111', color: it.p[(i - 1) % 3] ? '#111' : '#fff' }">{{ it.p[(i - 1) % 3] }}</span></div>
      <figcaption>{{ it.t }}<br>сумма: <b>{{ it.r }}</b></figcaption>
    </figure>
  </div>
</template>
<style scoped>
.row { display: flex; gap: 3rem; justify-content: center; margin: 1rem 0; }
figure { margin: 0; text-align: center; font-size: .9rem; width: 11rem; }
.g { display: grid; grid-template-columns: repeat(3, 3rem); justify-content: center; gap: 2px; background: #9ca3af; padding: 2px; width: max-content; margin: 0 auto .5rem; }
.g span { height: 3rem; display: grid; place-items: center; }
.w { background: #dbeafe; }
</style>
