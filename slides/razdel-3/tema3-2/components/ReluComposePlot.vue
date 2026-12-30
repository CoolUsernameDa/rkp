<script setup>
import { computed } from 'vue'

const props = defineProps({ step: { type: Number, default: 0 } })
const showBroken = computed(() => props.step >= 2)

const W = 600
const H = 230
const pad = { l: 44, r: 16, t: 18, b: 30 }
const xmin = -1.4
const xmax = 1.2
const ymin = -1
const ymax = 13
const px = (x) => pad.l + ((x - xmin) / (xmax - xmin)) * (W - pad.l - pad.r)
const py = (y) => H - pad.b - ((y - ymin) / (ymax - ymin)) * (H - pad.t - pad.b)

const straight = (x) => 6 * x + 7
const brokenPoints = `${px(xmin)},${py(4)} ${px(-0.5)},${py(4)} ${px(xmax)},${py(straight(xmax))}`
const xticks = [-1, 0, 1]
const yticks = [0, 4, 8, 12]
const tick = (v) => String(v).replace('-', '−')
const kinkY = py(4)
</script>

<template>
  <div class="compose-plot">
    <svg viewBox="0 0 600 230" role="img" aria-label="Два линейных слоя без активации дают прямую, с изломом — ломаную">
      <defs>
        <clipPath id="relu-compose-clip">
          <rect :x="pad.l" :y="pad.t" :width="W - pad.l - pad.r" :height="H - pad.t - pad.b" />
        </clipPath>
      </defs>

      <g v-for="t in xticks" :key="'x' + t">
        <line :x1="px(t)" :x2="px(t)" :y1="pad.t" :y2="H - pad.b" stroke="#efefef" stroke-width="1" />
        <text :x="px(t)" :y="H - 9" text-anchor="middle" class="axis">{{ tick(t) }}</text>
      </g>
      <g v-for="t in yticks" :key="'y' + t">
        <line :x1="pad.l" :x2="W - pad.r" :y1="py(t)" :y2="py(t)" stroke="#efefef" stroke-width="1" />
        <text :x="pad.l - 8" :y="py(t) + 4" text-anchor="end" class="axis">{{ tick(t) }}</text>
      </g>

      <line :x1="pad.l" :x2="W - pad.r" :y1="py(0)" :y2="py(0)" stroke="#b8b8b8" stroke-width="1.4" />
      <line :x1="px(0)" :x2="px(0)" :y1="pad.t" :y2="H - pad.b" stroke="#b8b8b8" stroke-width="1.4" />

      <text :x="pad.l + 6" :y="pad.t + 11" class="axis">z₂</text>
      <text :x="W - pad.r" :y="py(0) - 7" text-anchor="end" class="axis">x</text>

      <g clip-path="url(#relu-compose-clip)">
        <line
          :x1="px(xmin)"
          :y1="py(straight(xmin))"
          :x2="px(xmax)"
          :y2="py(straight(xmax))"
          :stroke="showBroken ? 'var(--c-muted)' : 'var(--c-param)'"
          :stroke-width="showBroken ? 2 : 3"
          :stroke-dasharray="showBroken ? '5 4' : undefined"
          stroke-linecap="round"
          opacity=".85"
        />
        <polyline
          v-if="showBroken"
          :points="brokenPoints"
          fill="none"
          stroke="var(--c-param)"
          stroke-width="3"
          stroke-linejoin="round"
          stroke-linecap="round"
        />
      </g>

      <template v-if="showBroken">
        <line
          :x1="px(-0.5)"
          :x2="px(-0.5)"
          :y1="kinkY"
          :y2="py(0)"
          stroke="var(--c-param)"
          stroke-width="1"
          stroke-dasharray="3 3"
          opacity=".55"
        />
        <circle :cx="px(-0.5)" :cy="kinkY" r="5" fill="var(--c-param)" stroke="#fff" stroke-width="1.5" />
        <text :x="px(-0.5)" :y="H - 9" text-anchor="middle" class="val-orange">−0.5</text>
        <text :x="pad.l + 10" :y="py(4) - 23" class="lbl-orange">с изломом: z₂ = 4</text>
        <text :x="pad.l + 10" :y="py(4) - 10" class="lbl-orange">при x ≤ −0.5</text>
        <text :x="112" :y="174" text-anchor="middle" class="lbl-muted" transform="rotate(-20.6 112 174)">прямая без активации</text>
        <text :x="px(0.5)" :y="py(straight(0.5)) - 9" class="lbl-orange">z₂ = 6x + 7</text>
      </template>
      <text v-else :x="px(0.5)" :y="py(straight(0.5)) - 9" class="lbl-orange">z₂ = 6x + 7</text>
    </svg>
  </div>
</template>

<style scoped>
.compose-plot {
  width: 100%;
  max-width: 31rem;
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
.lbl-orange,
.lbl-muted,
.val-orange {
  font-family: sans-serif;
  font-size: 11px;
  font-weight: 700;
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 3px;
  stroke-linejoin: round;
}
.lbl-orange,
.val-orange {
  fill: var(--c-param);
}
.lbl-muted {
  fill: var(--c-muted);
  font-weight: 400;
}
</style>
