<script setup>
import data from './pytorch_data.json'

const h = data.training.history
const n = h.train_loss.length
const W = 600
const H = 236
const pad = { l: 46, r: 14, t: 24, b: 40 }
const ymax = 1.05

const px = (i) => pad.l + 12 + (i / (n - 1)) * (W - pad.l - pad.r - 24)
const py = (v) => H - pad.b - (v / ymax) * (H - pad.t - pad.b)

const points = (arr) =>
  arr.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ')

const train = points(h.train_loss)
const val = points(h.val_loss)

const xticks = [1, 5, 10, 15, 20]
const yticks = [0, 0.25, 0.5, 0.75, 1]

const minValIdx = h.val_loss.indexOf(Math.min(...h.val_loss))
const minVal = { x: px(minValIdx), y: py(h.val_loss[minValIdx]) }
const lastValAcc = h.val_acc[n - 1]
const fmt = (v) => v.toFixed(2)
const pct = (v) => (v * 100).toFixed(1) + '%'
</script>

<template>
  <div class="lc">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="График ошибки по эпохам: обучение падает, проверка после девятой эпохи растёт">
      <defs>
        <clipPath id="loss-curve-clip">
          <rect :x="pad.l" :y="pad.t" :width="W - pad.l - pad.r" :height="H - pad.t - pad.b" />
        </clipPath>
      </defs>

      <g v-for="e in xticks" :key="'x' + e">
        <line :x1="px(e - 1)" :x2="px(e - 1)" :y1="pad.t" :y2="H - pad.b" stroke="#efefef" stroke-width="1" />
        <text :x="px(e - 1)" :y="H - 22" text-anchor="middle" class="axis">{{ e }}</text>
      </g>
      <g v-for="t in yticks" :key="'y' + t">
        <line :x1="pad.l" :x2="W - pad.r" :y1="py(t)" :y2="py(t)" stroke="#efefef" stroke-width="1" />
        <text :x="pad.l - 8" :y="py(t) + 4" text-anchor="end" class="axis">{{ t }}</text>
      </g>

      <line :x1="pad.l" :x2="W - pad.r" :y1="py(0)" :y2="py(0)" stroke="#b8b8b8" stroke-width="1.4" />
      <line :x1="pad.l" :x2="pad.l" :y1="pad.t" :y2="py(0)" stroke="#b8b8b8" stroke-width="1.4" />

      <text :x="pad.l + 6" :y="15" class="axis">loss</text>
      <text :x="(pad.l + W - pad.r) / 2" :y="H - 5" text-anchor="middle" class="axis">эпоха</text>

      <g clip-path="url(#loss-curve-clip)">
        <polyline :points="val" fill="none" stroke="var(--c-grad)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
        <polyline :points="train" fill="none" stroke="var(--c-param)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
        <circle v-for="(v, i) in h.val_loss" :key="'va' + i" :cx="px(i)" :cy="py(v)" r="2.7" fill="var(--c-grad)" stroke="#fff" stroke-width="1" />
        <circle v-for="(v, i) in h.train_loss" :key="'tr' + i" :cx="px(i)" :cy="py(v)" r="2.7" fill="var(--c-param)" stroke="#fff" stroke-width="1" />
      </g>

      <circle :cx="minVal.x" :cy="minVal.y" r="5" fill="var(--c-ok)" stroke="#fff" stroke-width="1.5" />
      <text :x="minVal.x + 9" :y="minVal.y - 8" class="mark">эпоха {{ minValIdx + 1 }}</text>
    </svg>

    <div class="side">
      <div class="legend"><i class="line train"></i>обучение</div>
      <div class="legend"><i class="line val"></i>проверка</div>
      <div class="stat">
        <span>ошибка, обучение</span>
        <b>{{ fmt(h.train_loss[0]) }} → {{ fmt(h.train_loss[n - 1]) }}</b>
      </div>
      <div class="stat">
        <span>ошибка, проверка</span>
        <b>{{ fmt(h.val_loss[0]) }} → {{ fmt(h.val_loss[n - 1]) }}</b>
      </div>
      <div class="stat">
        <span>доля верных, проверка</span>
        <b>{{ pct(lastValAcc) }}</b>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lc {
  display: flex;
  gap: 1.3rem;
  align-items: center;
  width: 100%;
  max-width: 50rem;
  margin: 0 auto;
  font-size: 0.78em;
}
svg {
  display: block;
  width: 70%;
  height: auto;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid var(--c-line);
  border-radius: 0.5em;
  padding: 0.15em;
}
.side {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.35em;
}
.legend {
  display: flex;
  align-items: center;
  gap: 0.4em;
  font-size: 0.92em;
}
.line {
  display: inline-block;
  width: 1.5em;
  height: 3px;
  border-radius: 2px;
}
.line.train { background: var(--c-param); }
.line.val { background: var(--c-grad); }
.stat {
  display: flex;
  flex-direction: column;
  border-bottom: 1px dashed var(--c-line);
  padding: 0.18em 0;
}
.stat span {
  font-size: 0.78em;
  color: var(--c-muted);
}
.stat b {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.95em;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.axis {
  font-size: 11px;
  fill: var(--c-muted);
  font-family: sans-serif;
}
.mark {
  font-size: 11px;
  font-weight: 700;
  fill: var(--c-ok);
  font-family: sans-serif;
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 3px;
  stroke-linejoin: round;
}
</style>
