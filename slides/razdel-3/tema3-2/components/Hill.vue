<script setup>
import { computed } from 'vue'

const props = defineProps({ step: { type: Number, default: 0 } })

const W = 600
const H = 260
const pad = { l: 46, r: 18, t: 30, b: 30 }
const xmin = -0.5
const xmax = 4.5
const ymax = 7
const px = (w) => pad.l + ((w - xmin) / (xmax - xmin)) * (W - pad.l - pad.r)
const py = (v) => H - pad.b - (v / ymax) * (H - pad.t - pad.b)
const loss = (w) => (w - 2) ** 2

const curve = Array.from({ length: 101 }, (_, i) => xmin + (i / 100) * (xmax - xmin))
  .map((w) => `${px(w).toFixed(1)},${py(loss(w)).toFixed(1)}`)
  .join(' ')

const ws = [0.5, 0.8, 1.04, 1.232]
const idx = computed(() => Math.min(Math.max(props.step, 0), ws.length - 1))
const wNow = computed(() => ws[idx.value])
const lossNow = computed(() => loss(wNow.value))

const xticks = [0, 1, 2, 3, 4]
const yticks = [0, 2, 4, 6]
const tick = (v) => String(v).replace('-', '−')
</script>

<template>
  <div class="hill">
    <svg viewBox="0 0 600 260" role="img" aria-label="Кривая ошибки и положение веса на ней">
      <g v-for="t in xticks" :key="'x' + t">
        <line :x1="px(t)" :x2="px(t)" :y1="pad.t" :y2="H - pad.b" stroke="#efefef" stroke-width="1" />
        <text :x="px(t)" :y="H - 10" text-anchor="middle" class="axis">{{ tick(t) }}</text>
      </g>
      <g v-for="t in yticks" :key="'y' + t">
        <line :x1="pad.l" :x2="W - pad.r" :y1="py(t)" :y2="py(t)" stroke="#efefef" stroke-width="1" />
        <text :x="pad.l - 8" :y="py(t) + 4" text-anchor="end" class="axis">{{ tick(t) }}</text>
      </g>

      <line :x1="px(0)" :x2="px(0)" :y1="pad.t" :y2="H - pad.b" stroke="#b8b8b8" stroke-width="1.4" />
      <line :x1="pad.l" :x2="W - pad.r" :y1="py(0)" :y2="py(0)" stroke="#b8b8b8" stroke-width="1.4" />

      <line
        :x1="px(2)"
        :x2="px(2)"
        :y1="pad.t"
        :y2="py(0)"
        stroke="var(--c-ok)"
        stroke-width="1"
        stroke-dasharray="3 3"
        opacity="0.55"
      />
      <text :x="px(2) + 6" :y="py(1.2)" class="min">минимум</text>

      <polyline :points="curve" fill="none" stroke="var(--c-grad)" stroke-width="3" stroke-linejoin="round" />

      <line
        :x1="px(wNow)"
        :x2="px(wNow)"
        :y1="py(lossNow)"
        :y2="py(0)"
        stroke="var(--c-param)"
        stroke-width="1"
        stroke-dasharray="3 3"
        opacity="0.55"
      />
      <circle
        :cx="px(wNow)"
        :cy="py(lossNow)"
        r="5.5"
        fill="var(--c-param)"
        stroke="#fff"
        stroke-width="1.5"
        style="transition: all 0.35s"
      />

      <text :x="pad.l" :y="18" class="axis">ошибка</text>
      <text :x="W - pad.r" :y="18" text-anchor="end" class="val">ошибка: {{ lossNow.toFixed(2) }}</text>
      <text :x="W - pad.r" :y="H - 10" text-anchor="end" class="axis">вес</text>
    </svg>
  </div>
</template>

<style scoped>
.hill {
  width: 100%;
  max-width: 43rem;
  margin: 0 auto;
}
svg {
  display: block;
  width: 100%;
  height: auto;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid var(--c-line);
  border-radius: 0.5em;
  padding: 0.15em;
}
.axis {
  font-size: 11px;
  fill: var(--c-muted);
  font-family: sans-serif;
}
.val {
  font-size: 11px;
  font-weight: 700;
  fill: var(--c-param);
  font-family: sans-serif;
}
.min {
  font-size: 10px;
  font-weight: 700;
  fill: var(--c-ok);
  font-family: sans-serif;
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 3px;
}
</style>
