<script setup>
const W = 600
const H = 214
const pad = { l: 46, r: 16, t: 18, b: 42 }
const ymax = 5
const px = (p) => pad.l + p * (W - pad.l - pad.r)
const py = (l) => H - pad.b - (l / ymax) * (H - pad.t - pad.b)
const loss = (p) => -Math.log(p)

const curve = Array.from({ length: 201 }, (_, i) => 0.01 + (i / 200) * 0.99)
  .map((p) => `${px(p).toFixed(1)},${py(loss(p)).toFixed(1)}`)
  .join(' ')
const xticks = [0, 0.25, 0.5, 0.75, 1]
const yticks = [0, 1, 2, 3, 4]
const bad = { p: 0.18, x: px(0.18), y: py(loss(0.18)), l: loss(0.18) }
const good = { p: 0.81, x: px(0.81), y: py(loss(0.81)), l: loss(0.81) }
</script>

<template>
  <div class="loss-plot">
    <svg viewBox="0 0 600 214" role="img" aria-label="График штрафа минус логарифм p: при p около нуля штраф большой, при p около единицы близок к нулю">
      <defs>
        <clipPath id="loss-plot-clip">
          <rect :x="pad.l" :y="pad.t" :width="W - pad.l - pad.r" :height="H - pad.t - pad.b" />
        </clipPath>
      </defs>

      <g v-for="t in xticks" :key="'x' + t">
        <line :x1="px(t)" :x2="px(t)" :y1="pad.t" :y2="H - pad.b" stroke="#efefef" stroke-width="1" />
        <text :x="px(t)" :y="H - 23" text-anchor="middle" class="axis">{{ t }}</text>
      </g>
      <g v-for="t in yticks" :key="'y' + t">
        <line :x1="pad.l" :x2="W - pad.r" :y1="py(t)" :y2="py(t)" stroke="#efefef" stroke-width="1" />
        <text :x="pad.l - 8" :y="py(t) + 4" text-anchor="end" class="axis">{{ t }}</text>
      </g>

      <line :x1="pad.l" :x2="W - pad.r" :y1="py(0)" :y2="py(0)" stroke="#b8b8b8" stroke-width="1.4" />
      <line :x1="pad.l" :x2="pad.l" :y1="pad.t" :y2="H - pad.b" stroke="#b8b8b8" stroke-width="1.4" />

      <text :x="W - pad.r" :y="pad.t + 11" text-anchor="end" class="axis">штраф −ln p</text>
      <text :x="(pad.l + W - pad.r) / 2" :y="H - 6" text-anchor="middle" class="axis">доля правильного класса p</text>

      <g clip-path="url(#loss-plot-clip)">
        <polyline :points="curve" fill="none" stroke="var(--c-grad)" stroke-width="3" stroke-linejoin="round" />
      </g>

      <line
        :x1="bad.x"
        :x2="bad.x"
        :y1="bad.y"
        :y2="py(0)"
        stroke="var(--c-bad)"
        stroke-width="1"
        stroke-dasharray="3 3"
        opacity=".55"
      />
      <line
        :x1="pad.l"
        :x2="bad.x"
        :y1="bad.y"
        :y2="bad.y"
        stroke="var(--c-bad)"
        stroke-width="1"
        stroke-dasharray="3 3"
        opacity=".55"
      />
      <circle :cx="bad.x" :cy="bad.y" r="5" fill="var(--c-bad)" stroke="#fff" stroke-width="1.5" />
      <text :x="bad.x + 12" :y="bad.y - 7" class="lbl-bad">p = 0.18, штраф {{ bad.l.toFixed(2) }}</text>

      <line
        :x1="good.x"
        :x2="good.x"
        :y1="good.y"
        :y2="py(0)"
        stroke="var(--c-ok)"
        stroke-width="1"
        stroke-dasharray="3 3"
        opacity=".55"
      />
      <circle :cx="good.x" :cy="good.y" r="5" fill="var(--c-ok)" stroke="#fff" stroke-width="1.5" />
      <text :x="W - pad.r" :y="good.y - 14" text-anchor="end" class="lbl-ok">
        p = 0.81, штраф {{ good.l.toFixed(2) }}
      </text>
    </svg>
  </div>
</template>

<style scoped>
.loss-plot {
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
.lbl-bad,
.lbl-ok {
  font-size: 11px;
  font-weight: 700;
  font-family: sans-serif;
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 3px;
  stroke-linejoin: round;
}
.lbl-bad {
  fill: var(--c-bad);
}
.lbl-ok {
  fill: var(--c-ok);
}
</style>
