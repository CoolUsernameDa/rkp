<script setup>
const W = 420
const H = 270
const pad = { l: 42, r: 16, t: 18, b: 34 }
const xmin = 0
const xmax = 5.5
const ymax = 10
const px = (w) => pad.l + ((w - xmin) / (xmax - xmin)) * (W - pad.l - pad.r)
const py = (l) => H - pad.b - (l / ymax) * (H - pad.t - pad.b)
const loss = (w) => (w - 2) ** 2

// Кривая Loss(w) = (w - 2)^2 в пределах графика
const curve = []
for (let w = 2 - Math.sqrt(ymax); w <= 2 + Math.sqrt(ymax) + 1e-9; w += 0.05) {
  if (w < xmin || w > xmax) continue
  curve.push([px(w), py(loss(w))])
}
const curvePoints = curve.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')

// Шаги градиентного спуска: w_new = w - lr * 2(w - 2), lr = 0.25, старт w = 5
const steps = [5, 3.5, 2.75, 2.375, 2.1875]
const stepPoints = steps.map((w) => ({ w, loss: loss(w), x: px(w), y: py(loss(w)) }))
const labels = ['старт: 9', '2.25', '0.56', '', '']
const labelPos = [
  { dx: -4, dy: -12, anchor: 'end' },
  { dx: -8, dy: -6, anchor: 'end' },
  { dx: 2, dy: -12, anchor: 'middle' },
  { dx: 0, dy: 0, anchor: 'middle' },
  { dx: 0, dy: 0, anchor: 'middle' },
]
const xticks = [0, 1, 2, 3, 4, 5]
const yticks = [0, 2.5, 5, 7.5, 10]
</script>

<template>
  <div class="dp">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="График градиентного спуска по параболе">
      <g v-for="t in xticks" :key="'x' + t">
        <line :x1="px(t)" :x2="px(t)" :y1="pad.t" :y2="H - pad.b" stroke="#efefef" stroke-width="1" />
        <text :x="px(t)" :y="H - 10" text-anchor="middle" class="axis">{{ t }}</text>
      </g>
      <g v-for="t in yticks" :key="'y' + t">
        <line :x1="pad.l" :x2="W - pad.r" :y1="py(t)" :y2="py(t)" stroke="#efefef" stroke-width="1" />
        <text :x="pad.l - 7" :y="py(t) + 3" text-anchor="end" class="axis">{{ t }}</text>
      </g>
      <line :x1="pad.l" :x2="W - pad.r" :y1="H - pad.b" :y2="H - pad.b" stroke="#b8b8b8" stroke-width="1.4" />
      <line :x1="pad.l" :x2="pad.l" :y1="pad.t" :y2="H - pad.b" stroke="#b8b8b8" stroke-width="1.4" />
      <polyline :points="curvePoints" fill="none" stroke="#7c3aed" stroke-width="3" />
      <line
        :x1="px(2)"
        :x2="px(2)"
        :y1="py(0)"
        :y2="py(0) + 5"
        stroke="#15803d"
        stroke-width="2"
      />
      <text :x="px(2)" :y="py(0) + 18" text-anchor="middle" class="min">минимум w = 2</text>
      <g v-for="(p, i) in stepPoints" :key="i">
        <line
          :x1="p.x"
          :x2="p.x"
          :y1="p.y"
          :y2="py(0)"
          stroke="#ea580c"
          stroke-width="1"
          stroke-dasharray="3 3"
          opacity="0.55"
        />
        <circle :cx="p.x" :cy="p.y" :r="i === 0 ? 5 : 4.2" fill="#ea580c" stroke="#fff" stroke-width="1.4" />
        <text
          v-if="labels[i]"
          :x="p.x + labelPos[i].dx"
          :y="p.y + labelPos[i].dy"
          :text-anchor="labelPos[i].anchor"
          class="lbl"
        >{{ labels[i] }}</text>
      </g>
      <text :x="W - pad.r" :y="H - 10" text-anchor="end" class="axis">вес w</text>
      <text :x="pad.l + 6" :y="pad.t + 10" class="axis">ошибка Loss</text>
    </svg>
  </div>
</template>

<style scoped>
svg {
  width: 100%;
  height: auto;
  background: #fff;
  border: 1px solid var(--c-line);
  border-radius: 0.5em;
  padding: 0.2em;
}
.axis {
  font-size: 11px;
  fill: var(--c-muted);
  font-family: sans-serif;
}
.lbl {
  font-size: 11px;
  fill: #ea580c;
  font-weight: 700;
  font-family: sans-serif;
}
.min {
  font-size: 11px;
  fill: #15803d;
  font-weight: 700;
  font-family: sans-serif;
}
</style>
