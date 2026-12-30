<script setup>
import { ref, computed } from 'vue'

const props = defineProps({ step: { type: Number, default: 4 }, play: Boolean })
const names = ['острые уши', 'перья', 'длинная морда']
const x = ref([0.9, 0, 0.2])
const w = ref([2, -1, -1])
const b = ref(0.5)

const z = computed(() => x.value.reduce((sum, v, i) => sum + v * w.value[i], 0) + b.value)
const f = (n) => String(Math.round(n * 100) / 100).replace('-', '−')

const centers = [40, 115, 190]
const circle = { cx: 468, cy: 115, r: 44 }
const lineColor = (i) => (props.step < 1 ? '#868e9a' : w.value[i] < 0 ? '#c2410c' : '#2563eb')
const lineWidth = (i) => (props.step < 1 ? 2 : 1 + Math.abs(w.value[i]) * 2.5)
const weightY = (i) => {
  const y0 = centers[i]
  const atLabel = y0 + ((250 - 216) / (432 - 216)) * (circle.cy - y0)
  return atLabel - 7
}
</script>

<template>
  <div class="neuron">
    <svg viewBox="0 0 800 230" role="img" aria-label="Схема нейрона: три входа, веса, сумма и выход">
      <g v-for="(n, i) in names" :key="n">
        <line
          x1="216"
          :y1="centers[i]"
          x2="432"
          :y2="circle.cy"
          :stroke="lineColor(i)"
          :stroke-width="lineWidth(i)"
          stroke-linecap="round"
        />
        <rect x="10" :y="centers[i] - 22" width="206" height="44" rx="8" fill="#f8fafc" stroke="var(--c-line)" stroke-width="1.5" />
        <text x="24" :y="centers[i] + 5" class="inp">
          <tspan class="iname">{{ n }}</tspan>
          <tspan class="ival" dx="7">{{ f(x[i]) }}</tspan>
        </text>
        <text
          v-if="props.step >= 1"
          x="250"
          :y="weightY(i)"
          :fill="w[i] < 0 ? '#c2410c' : '#2563eb'"
          class="weight"
        >вес {{ f(w[i]) }}</text>
      </g>

      <circle :cx="circle.cx" :cy="circle.cy" :r="circle.r" fill="#fff" stroke="#2563eb" stroke-width="3" />
      <text
        :x="circle.cx"
        :y="circle.cy + 6"
        text-anchor="middle"
        :class="props.step >= 2 ? 'sumval' : 'sigma'"
      >{{ props.step >= 2 ? f(props.step >= 3 ? z : z - b) : 'Σ' }}</text>
      <text v-if="props.step >= 3" :x="circle.cx" :y="circle.cy + circle.r + 20" text-anchor="middle" class="hint">
        смещение {{ f(b) }}
      </text>

      <g v-if="props.step >= 4">
        <line x1="512" y1="115" x2="648" y2="115" stroke="#6b7280" stroke-width="2.5" stroke-linecap="round" />
        <text x="580" y="103" text-anchor="middle" class="relu">ReLU</text>
        <text x="670" y="124" class="out">{{ f(Math.max(0, z)) }}</text>
      </g>
    </svg>

    <div v-if="play" class="play">
      <div class="play-grid">
        <div v-for="(n, i) in names" :key="n" class="feat">
          <div class="fname">{{ n }}</div>
          <label class="row">
            <span>вход</span>
            <input
              v-model.number="x[i]"
              class="viz-range"
              type="range"
              min="0"
              max="1"
              step="0.1"
              :aria-label="`признак: ${n}`"
            >
            <b>{{ f(x[i]) }}</b>
          </label>
          <label class="row">
            <span>вес</span>
            <input
              v-model.number="w[i]"
              class="viz-range"
              type="range"
              min="-2"
              max="2"
              step="0.5"
              :aria-label="`вес: ${n}`"
            >
            <b :class="w[i] < 0 ? 'neg' : 'pos'">{{ f(w[i]) }}</b>
          </label>
        </div>
      </div>
      <label class="bias">
        <span>смещение</span>
        <input v-model.number="b" class="viz-range" type="range" min="-2" max="2" step="0.5" aria-label="смещение">
        <b>{{ f(b) }}</b>
      </label>
    </div>
  </div>
</template>

<style scoped>
.neuron {
  width: 100%;
}
svg {
  display: block;
  width: 100%;
  max-width: 50rem;
  height: auto;
  margin: 0 auto;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid var(--c-line);
  border-radius: 0.5em;
  padding: 0.15em;
}
.inp {
  font-family: sans-serif;
}
.iname {
  font-size: 13px;
  fill: var(--c-muted);
}
.ival {
  font-size: 14px;
  font-weight: 700;
  fill: var(--c-ink);
}
.weight {
  font-size: 12px;
  font-weight: 700;
  font-family: sans-serif;
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 4px;
  stroke-linejoin: round;
}
.sigma {
  font-size: 20px;
  font-weight: 700;
  fill: #2563eb;
  font-family: sans-serif;
}
.sumval {
  font-size: 18px;
  font-weight: 700;
  fill: var(--c-ink);
  font-family: sans-serif;
  font-variant-numeric: tabular-nums;
}
.hint {
  font-size: 12px;
  fill: var(--c-muted);
  font-family: sans-serif;
}
.relu {
  font-size: 12px;
  fill: var(--c-muted);
  font-family: sans-serif;
}
.out {
  font-size: 24px;
  font-weight: 700;
  fill: var(--c-ink);
  font-family: sans-serif;
  font-variant-numeric: tabular-nums;
}
.play {
  max-width: 50rem;
  margin: 0.45rem auto 0;
  font-size: 0.8rem;
}
.play-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem 0.8rem;
}
.feat {
  border: 1px solid var(--c-line);
  border-radius: 0.4em;
  padding: 0.3em 0.55em 0.25em;
  background: #fff;
}
.fname {
  margin-bottom: 0.12rem;
  color: var(--mute);
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
}
.row {
  display: grid;
  grid-template-columns: 2.4rem minmax(0, 1fr) 2.1rem;
  gap: 0.35rem;
  align-items: center;
  margin: 0.1rem 0;
  color: var(--mute);
}
.row input {
  width: 100%;
}
.row b,
.bias b {
  text-align: right;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.pos {
  color: #2563eb !important;
}
.neg {
  color: #c2410c !important;
}
.bias {
  display: grid;
  grid-template-columns: 4.4rem minmax(0, 15rem) 2.2rem;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  margin: 0.4rem auto 0;
  color: var(--mute);
}
.bias input {
  width: 100%;
}
</style>
