<script setup>
import { computed } from 'vue'
import data from './pytorch_data.json'

const h = data.training.history
const n = h.train_loss.length
const W = 560
const H = 210
const pad = { l: 42, r: 14, t: 14, b: 28 }
const maxY = 1.1
const xy = (i, v) => {
  const x = pad.l + (i / (n - 1)) * (W - pad.l - pad.r)
  const y = H - pad.b - (v / maxY) * (H - pad.t - pad.b)
  return [x, y]
}
const points = (arr) => arr.map((v, i) => xy(i, v).map((z) => z.toFixed(1)).join(',')).join(' ')
const train = computed(() => points(h.train_loss))
const val = computed(() => points(h.val_loss))
const ticks = [0, 0.25, 0.5, 0.75, 1.0, 1.1]
const epochTicks = [1, 5, 10, 15, 20]
const lastValAcc = h.val_acc[h.val_acc.length - 1]
</script>

<template>
  <div class="lc">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="График loss по эпохам">
      <g v-for="t in ticks" :key="t">
        <line :x1="pad.l" :x2="W - pad.r" :y1="xy(0, t)[1]" :y2="xy(0, t)[1]" stroke="#d8d8d8" stroke-width="1" />
        <text :x="pad.l - 8" :y="xy(0, t)[1] + 4" text-anchor="end" class="axis">{{ t }}</text>
      </g>
      <g v-for="e in epochTicks" :key="e">
        <text :x="xy(e - 1, 0)[0]" :y="H - 8" text-anchor="middle" class="axis">{{ e }}</text>
      </g>
      <polyline :points="train" fill="none" stroke="#ea580c" stroke-width="3" stroke-linejoin="round" />
      <polyline :points="val" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linejoin="round" />
      <circle
        v-for="(v, i) in h.train_loss"
        :key="'tr' + i"
        :cx="xy(i, v)[0]"
        :cy="xy(i, v)[1]"
        r="2.6"
        fill="#ea580c"
      />
      <circle
        v-for="(v, i) in h.val_loss"
        :key="'va' + i"
        :cx="xy(i, v)[0]"
        :cy="xy(i, v)[1]"
        r="2.6"
        fill="#7c3aed"
      />
    </svg>
    <div class="side">
      <div class="legend"><i class="line train"></i> train_loss</div>
      <div class="legend"><i class="line val"></i> val_loss</div>
      <div class="stat">
        <span>эпох</span>
        <b>{{ n }}</b>
      </div>
      <div class="stat">
        <span>train_loss</span>
        <b>{{ h.train_loss[0] }} → {{ h.train_loss[n - 1] }}</b>
      </div>
      <div class="stat">
        <span>val_loss</span>
        <b>{{ h.val_loss[0] }} → {{ h.val_loss[n - 1] }}</b>
      </div>
      <div class="stat">
        <span>val_acc</span>
        <b>{{ lastValAcc }}</b>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lc {
  display: flex;
  gap: 0.9em;
  align-items: center;
  font-size: 0.76em;
}
svg {
  width: 62%;
  height: auto;
  background: #fff;
  border: 1px solid var(--c-line);
  border-radius: 0.5em;
  padding: 0.25em;
}
.axis { font-size: 10px; fill: var(--c-muted); font-family: sans-serif; }
.side { display: flex; flex-direction: column; gap: 0.3em; flex: 1; }
.legend { display: flex; align-items: center; gap: 0.35em; font-size: 0.9em; }
.line { display: inline-block; width: 1.4em; height: 3px; border-radius: 2px; }
.line.train { background: #ea580c; }
.line.val { background: #7c3aed; }
.stat {
  display: flex;
  flex-direction: column;
  border-bottom: 1px dashed var(--c-line);
  padding: 0.18em 0;
}
.stat span { font-size: 0.76em; color: var(--c-muted); }
.stat b { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.95em; }
</style>
