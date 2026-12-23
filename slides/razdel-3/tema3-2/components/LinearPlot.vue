<script setup>
const W = 360
const H = 250
const pad = { l: 34, r: 14, t: 14, b: 28 }
const xmin = -2.5
const xmax = 2.5
const ymin = -4
const ymax = 6
const px = (x) => pad.l + ((x - xmin) / (xmax - xmin)) * (W - pad.l - pad.r)
const py = (y) => H - pad.b - ((y - ymin) / (ymax - ymin)) * (H - pad.t - pad.b)
const points = [-2, -1, 0, 1, 2].map((x) => ({ x, y: 2 * x + 1 }))
const lineEnds = [
  { x: xmin, y: 2 * xmin + 1 },
  { x: xmax, y: 2 * xmax + 1 },
]
const xticks = [-2, -1, 0, 1, 2]
const yticks = [-3, -1, 1, 3, 5]
</script>

<template>
  <div class="lp">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="График линейной функции y = 2x + 1">
      <g v-for="t in xticks" :key="'x' + t">
        <line :x1="px(t)" :x2="px(t)" :y1="pad.t" :y2="H - pad.b" stroke="#efefef" stroke-width="1" />
        <text :x="px(t)" :y="H - 8" text-anchor="middle" class="axis">{{ t }}</text>
      </g>
      <g v-for="t in yticks" :key="'y' + t">
        <line :x1="pad.l" :x2="W - pad.r" :y1="py(t)" :y2="py(t)" stroke="#efefef" stroke-width="1" />
        <text :x="pad.l - 7" :y="py(t) + 3" text-anchor="end" class="axis">{{ t }}</text>
      </g>
      <line :x1="px(0)" :x2="px(0)" :y1="pad.t" :y2="H - pad.b" stroke="#b8b8b8" stroke-width="1.4" />
      <line :x1="pad.l" :x2="W - pad.r" :y1="py(0)" :y2="py(0)" stroke="#b8b8b8" stroke-width="1.4" />
      <line
        :x1="px(lineEnds[0].x)"
        :y1="py(lineEnds[0].y)"
        :x2="px(lineEnds[1].x)"
        :y2="py(lineEnds[1].y)"
        stroke="#ea580c"
        stroke-width="3"
      />
      <circle
        v-for="p in points"
        :key="p.x"
        :cx="px(p.x)"
        :cy="py(p.y)"
        r="4.5"
        fill="#ea580c"
        stroke="#fff"
        stroke-width="1.5"
      />
      <text :x="px(0)" :y="pad.t + 2" text-anchor="middle" class="axis">y</text>
      <text :x="W - pad.r" :y="py(0) - 5" text-anchor="end" class="axis">x</text>
    </svg>
  </div>
</template>

<style scoped>
.lp { width: 94%; margin: 0 auto; }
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
</style>
