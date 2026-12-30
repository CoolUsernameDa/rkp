<script setup>
const W = 600
const H = 220
const pad = { l: 46, r: 18, t: 20, b: 36 }
const xmin = -2
const xmax = 3
const ymin = 0
const ymax = 3.4
const px = (x) => pad.l + ((x - xmin) / (xmax - xmin)) * (W - pad.l - pad.r)
const py = (y) => H - pad.b - ((y - ymin) / (ymax - ymin)) * (H - pad.t - pad.b)

const relu = (z) => Math.max(0, z)
const curve = Array.from({ length: 121 }, (_, i) => xmin + (i / 120) * (xmax - xmin))
  .map((z) => `${px(z).toFixed(1)},${py(relu(z)).toFixed(1)}`)
  .join(' ')
const xticks = [-2, -1, 0, 1, 2, 3]
const yticks = [0, 1, 2, 3]
const tick = (v) => String(v).replace('-', '−')
const p1 = { x: px(-0.6), y: py(0) }
const p2 = { x: px(2.1), y: py(2.1) }
</script>

<template>
  <div class="relu-plot">
    <svg viewBox="0 0 600 220" role="img" aria-label="График ReLU: при отрицательных z значение равно нулю, при положительных ReLU(z) равно z">
      <defs>
        <clipPath id="relu-plot-clip">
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

      <line :x1="pad.l" :x2="W - pad.r" :y1="py(0)" :y2="py(0)" stroke="#b8b8b8" stroke-width="1.4" />
      <line :x1="px(0)" :x2="px(0)" :y1="pad.t" :y2="H - pad.b" stroke="#b8b8b8" stroke-width="1.4" />

      <text :x="pad.l + 6" :y="pad.t + 11" class="axis">ReLU(z)</text>
      <text :x="W - pad.r" :y="py(0) - 7" text-anchor="end" class="axis">z</text>

      <g clip-path="url(#relu-plot-clip)">
        <polyline :points="curve" fill="none" stroke="var(--c-param)" stroke-width="3" stroke-linejoin="round" />
      </g>

      <line
        :x1="p2.x"
        :x2="p2.x"
        :y1="p2.y"
        :y2="py(0)"
        stroke="var(--c-param)"
        stroke-width="1"
        stroke-dasharray="3 3"
        opacity=".55"
      />
      <line
        :x1="p2.x"
        :x2="px(0)"
        :y1="p2.y"
        :y2="p2.y"
        stroke="var(--c-param)"
        stroke-width="1"
        stroke-dasharray="3 3"
        opacity=".55"
      />

      <circle :cx="p1.x" :cy="p1.y" r="5" fill="var(--c-param)" stroke="#fff" stroke-width="1.5" />
      <circle :cx="p2.x" :cy="p2.y" r="5" fill="var(--c-param)" stroke="#fff" stroke-width="1.5" />
      <text :x="p1.x" :y="p1.y - 13" text-anchor="middle" class="tag">−0.6 → 0</text>
      <text :x="p2.x - 10" :y="p2.y - 10" text-anchor="end" class="tag">2.1 → 2.1</text>
    </svg>
  </div>
</template>

<style scoped>
.relu-plot {
  width: 100%;
  max-width: 33rem;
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
  stroke-width: 3px;
  stroke-linejoin: round;
}
</style>
