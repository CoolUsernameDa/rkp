<script setup>
import { ref, computed } from 'vue'

const props = defineProps({ truth: { type: Number, default: -1 } })
const x = [0.9, 0, 0.2]
const w = ref([2, -1, -1])
const s = computed(() => [w.value.reduce((a, v, i) => a + v * x[i], 0.5), -0.9, 0.4])
const p = computed(() => {
  const e = s.value.map(Math.exp)
  const t = e[0] + e[1] + e[2]
  return e.map((v) => v / t)
})
const names = ['кошка', 'курица', 'собака']
const num = (v) => String(Math.round(v * 100) / 100).replace('-', '−')
</script>

<template>
  <div class="scores">
    <div class="controls">
      <label v-for="(v, i) in x" :key="i" class="sl">
        <span class="sl-name">признак {{ v }} × вес</span>
        <input
          v-model.number="w[i]"
          class="viz-range"
          type="range"
          min="-2"
          max="2"
          step="0.5"
          :aria-label="`вес для признака ${v}`"
        >
        <b>{{ num(w[i]) }}</b>
      </label>
    </div>

    <div class="out">
      <div v-for="(n, k) in names" :key="n" class="res">
        <div class="res-head">
          <span class="cls">{{ n }}</span>
          <span class="res-sum">сумма {{ s[k].toFixed(1) }}</span>
          <b class="pct">{{ Math.round(p[k] * 100) }}%</b>
        </div>
        <div class="track"><i :style="{ width: p[k] * 100 + '%' }" /></div>
      </div>
      <div v-if="props.truth >= 0" class="loss">
        ошибка: <b>{{ (-Math.log(p[props.truth])).toFixed(2) }}</b>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scores {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 2rem;
  align-items: center;
  width: 100%;
  max-width: 52rem;
  margin: 0.2rem auto 0;
  padding: 0.75em 1em;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid var(--c-line);
  border-radius: 0.5em;
  font-size: 0.86rem;
}
.controls {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.sl {
  display: grid;
  grid-template-columns: 10.5rem minmax(0, 1fr) 2.2rem;
  gap: 0.55rem;
  align-items: center;
  color: var(--mute);
}
.sl-name {
  white-space: nowrap;
}
.sl input {
  width: 100%;
}
.sl b {
  text-align: right;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.out {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.res-head {
  display: grid;
  grid-template-columns: 4.2rem 1fr auto;
  gap: 0.5rem;
  align-items: baseline;
  font-size: 0.92em;
}
.cls {
  color: var(--ink);
  font-weight: 600;
}
.res-sum {
  color: var(--mute);
}
.pct {
  min-width: 2.7em;
  text-align: right;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.track {
  height: 0.5rem;
  margin-top: 0.15rem;
  border-radius: 3px;
  background: #eef2f7;
  overflow: hidden;
}
.track i {
  display: block;
  height: 100%;
  border-radius: 3px;
  background: #2563eb;
  transition: width 0.15s ease;
}
.loss {
  margin-top: 0.1rem;
  padding-top: 0.45rem;
  border-top: 1px dashed var(--c-line);
  color: var(--mute);
}
.loss b {
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
</style>
