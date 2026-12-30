<script setup>
import { ref, computed } from 'vue'

const w = ref(2)
const b = ref(1)

const W = 600
const H = 250
const pad = { l: 46, r: 18, t: 18, b: 30 }
const xmin = -3
const xmax = 3
const ymin = -8
const ymax = 8
const px = (x) => pad.l + ((x - xmin) / (xmax - xmin)) * (W - pad.l - pad.r)
const py = (y) => H - pad.b - ((y - ymin) / (ymax - ymin)) * (H - pad.t - pad.b)

const xticks = [-3, -2, -1, 0, 1, 2, 3]
const yticks = [-8, -4, 4, 8]
const lineEnds = computed(() => [
  { x: xmin, y: w.value * xmin + b.value },
  { x: xmax, y: w.value * xmax + b.value },
])
const num = (v) => String(Math.round(v * 100) / 100).replace('-', '−')
const tick = (v) => String(v).replace('-', '−')
</script>

<template>
  <div class="line">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="График прямой z = wx + b с настраиваемыми весом и смещением">
      <defs>
        <clipPath id="line-plot-clip">
          <rect :x="pad.l" :y="pad.t" :width="W - pad.l - pad.r" :height="H - pad.t - pad.b" />
        </clipPath>
      </defs>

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

      <text :x="pad.l + 6" :y="pad.t + 11" class="axis">z</text>
      <text :x="W - pad.r" :y="py(0) - 7" text-anchor="end" class="axis">x</text>

      <g clip-path="url(#line-plot-clip)">
        <line
          :x1="px(lineEnds[0].x)"
          :y1="py(lineEnds[0].y)"
          :x2="px(lineEnds[1].x)"
          :y2="py(lineEnds[1].y)"
          stroke="var(--c-param)"
          stroke-width="3"
          stroke-linecap="round"
        />
      </g>

      <circle :cx="px(0)" :cy="py(b)" r="5" fill="var(--c-param)" stroke="#fff" stroke-width="1.5" />
      <text :x="px(0) + 10" :y="py(b) - 9" class="tag">b = {{ num(b) }}</text>
    </svg>

    <div class="controls">
      <label class="ctrl">
        <span>вес w</span>
        <input v-model.number="w" class="viz-range" type="range" min="-3" max="3" step="0.5" aria-label="вес w">
        <b>{{ num(w) }}</b>
      </label>
      <label class="ctrl">
        <span>смещение b</span>
        <input v-model.number="b" class="viz-range" type="range" min="-4" max="4" step="1" aria-label="смещение b">
        <b>{{ num(b) }}</b>
      </label>
    </div>
  </div>
</template>

<style scoped>
.line {
  width: 100%;
  max-width: 30rem;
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
.tag {
  font-size: 11px;
  font-weight: 700;
  fill: var(--c-param);
  font-family: sans-serif;
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 4px;
  stroke-linejoin: round;
}
.controls {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  align-items: center;
  margin-top: 0.35rem;
  font-size: 0.86rem;
  color: var(--mute);
}
.ctrl {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}
.ctrl span {
  white-space: nowrap;
}
.ctrl input {
  width: 8.5rem;
}
.ctrl b {
  min-width: 2.2em;
  text-align: right;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
</style>
