<script setup>
defineProps({ step: { type: Number, default: 0 }, solo: Boolean })
const src = import.meta.env.BASE_URL + 'cat.jpg'
const bars = [['кошка', 99.6], ['курица', 0.3], ['собака', 0.1]]
</script>
<template>
  <div class="an">
    <img :src="src" alt="Фото кошки">
    <div v-if="!solo" class="bars" :style="{ opacity: step ? 1 : 0 }">
      <div v-for="([n, p]) in bars" :key="n" class="row">
        <span>{{ n }}</span>
        <div class="track"><div class="fill" :style="{ width: (step ? p : 0) + '%' }" /></div>
        <b>{{ p }}%</b>
      </div>
    </div>
  </div>
</template>
<style scoped>
.an { display: flex; gap: 3rem; align-items: center; justify-content: center; }
img { width: 15rem; height: 15rem; object-fit: cover; border-radius: 12px; }
.bars { width: 24rem; transition: opacity .3s; }
.row { display: grid; grid-template-columns: 5rem 1fr 4rem; gap: .8rem; align-items: center; margin: 1.2rem 0; }
.track { background: #f3f4f6; height: 1.4rem; border-radius: 4px; }
.fill { background: #2563eb; height: 100%; border-radius: 4px; transition: width .8s; }
</style>
