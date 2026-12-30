<script setup>
defineProps({ step: { type: Number, default: 0 } })
const n = ['кошка', 'курица', 'собака']
const cols = [['1. оценки', ['2.1', '−0.9', '0.4'], [70, 0, 13]], ['2. делаем положительными', ['8.2', '0.4', '1.5'], [82, 4, 15]], ['3. делим на сумму 10.1', ['81%', '4%', '15%'], [81, 4, 15]]]
</script>
<template>
  <div class="sm">
    <div v-for="([t, v, w], c) in cols" :key="t" :style="{ opacity: step >= c ? 1 : .08 }">
      <b>{{ t }}</b>
      <div v-for="(name, i) in n" :key="name" class="r"><span>{{ name }}</span><i :style="{ width: w[i] * .9 + 'px' }" /><em>{{ v[i] }}</em></div>
    </div>
  </div>
</template>
<style scoped>
.sm { display: flex; gap: 1.5rem; margin: 1.5rem 0; }
.sm > div { flex: 1; transition: opacity .4s; }
.r { display: flex; align-items: center; gap: .5rem; margin: .8rem 0; } span { width: 4.5rem; } i { height: 1.1rem; background: #2563eb; border-radius: 3px; } em { font-style: normal; font-weight: 700; }
</style>
