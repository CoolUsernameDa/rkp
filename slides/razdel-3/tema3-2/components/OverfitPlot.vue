<script setup>
const W = 600
const H = 220
const pad = { l: 46, r: 88, t: 26, b: 42 }
const ymax = 1
const px = (e) => pad.l + ((e - 1) / 19) * (W - pad.l - pad.r)
const py = (v) => H - pad.b - (v / ymax) * (H - pad.t - pad.b)

const trainLoss = (e) => 0.08 + 0.91 * Math.exp(-(e - 1) / 6)
const valTail = Math.exp(-8 / 4.5)
const valLoss = (e) => {
  if (e <= 9) {
    const v = Math.exp(-(e - 1) / 4.5)
    return 0.42 + 0.46 * ((v - valTail) / (1 - valTail))
  }
  return 0.42 + 0.2 * Math.pow((e - 9) / 11, 1.1)
}

const toPath = (fn) => Array.from({ length: 77 }, (_, i) => 1 + (i / 76) * 19)
  .map((e) => `${px(e).toFixed(1)},${py(fn(e)).toFixed(1)}`)
  .join(' ')
const trainPath = toPath(trainLoss)
const valPath = toPath(valLoss)

const xticks = [1, 5, 10, 15, 20]
const yticks = [0, 0.25, 0.5, 0.75, 1]
const minVal = { e: 9, v: valLoss(9), x: px(9), y: py(valLoss(9)) }
const valEnd = valLoss(20)
const trainEnd = trainLoss(20)
</script>

<template>
  <div class="overfit-plot">
    <svg viewBox="0 0 600 220" role="img" aria-label="Схема переобучения: ошибка на обучении падает, на проверке после минимума растёт">
      <defs>
        <clipPath id="overfit-plot-clip">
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

      <text :x="pad.l + 4" :y="16" class="axis">loss (схема)</text>
      <text :x="(pad.l + W - pad.r) / 2" :y="H - 6" text-anchor="middle" class="axis">эпоха</text>

      <g clip-path="url(#overfit-plot-clip)">
        <polyline :points="valPath" fill="none" stroke="var(--c-grad)" stroke-width="3" stroke-linejoin="round" />
        <polyline :points="trainPath" fill="none" stroke="var(--c-param)" stroke-width="3" stroke-linejoin="round" />
      </g>

      <line
        :x1="minVal.x"
        :x2="minVal.x"
        :y1="pad.t"
        :y2="py(0)"
        stroke="var(--c-ok)"
        stroke-width="1"
        stroke-dasharray="3 3"
        opacity=".55"
      />
      <circle :cx="minVal.x" :cy="minVal.y" r="5" fill="var(--c-ok)" stroke="#fff" stroke-width="1.5" />
      <text :x="minVal.x + 8" :y="pad.t + 14" class="lbl-ok">проверка перестаёт падать</text>

      <text :x="W - pad.r + 8" :y="py(valEnd) + 4" class="lbl-val">проверка</text>
      <text :x="W - pad.r + 8" :y="py(trainEnd) + 4" class="lbl-train">обучение</text>
    </svg>
  </div>
</template>

<style scoped>
.overfit-plot {
  width: 100%;
  max-width: 34rem;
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
.lbl-val,
.lbl-train,
.lbl-ok {
  font-size: 11px;
  font-weight: 700;
  font-family: sans-serif;
}
.lbl-val {
  fill: var(--c-grad);
}
.lbl-train {
  fill: var(--c-param);
}
.lbl-ok {
  fill: var(--c-ok);
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 3px;
  stroke-linejoin: round;
}
</style>
