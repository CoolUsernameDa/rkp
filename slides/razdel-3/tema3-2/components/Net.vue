<script setup>
const props = defineProps({ layers: Array, on: { type: Number, default: -1 }, vals: Array, w: Array, inputs: Array, out: Array })
const last = props.layers.length - 1
const X = l => 140 + l * (460 / last)
const Y = (l, i) => 140 + (i - (props.layers[l] - 1) / 2) * 70
</script>
<template>
  <svg role="img" aria-label="Схема сети: слои нейронов и связи между ними" viewBox="0 0 800 280" style="width:100%;max-height:15rem">
    <template v-for="l in last" :key="l">
      <template v-for="i in layers[l - 1]" :key="i">
        <line v-for="j in layers[l]" :key="j" :x1="X(l - 1)" :y1="Y(l - 1, i - 1)" :x2="X(l)" :y2="Y(l, j - 1)" :stroke="on === j - 1 ? '#2563eb' : '#868e9a'" :stroke-width="on === j - 1 ? 4 : 1.5" />
      </template>
    </template>
    <template v-if="w && on >= 0">
      <text v-for="(v, i) in w[on]" :key="i" :x="X(0) + 130" :y="Y(0, i) + (Y(1, on) - Y(0, i)) * .28 - 6" fill="#2563eb" font-weight="700">× {{ v }}</text>
    </template>
    <template v-for="(n, l) in layers" :key="l">
      <g v-for="i in n" :key="i">
        <circle :cx="X(l)" :cy="Y(l, i - 1)" r="29" :fill="l === last && on === i - 1 ? '#dbeafe' : '#fff'" stroke="#2563eb" stroke-width="3" />
        <text v-if="vals" :x="X(l)" :y="Y(l, i - 1) + 6" text-anchor="middle">{{ vals[l][i - 1] }}</text>
      </g>
    </template>
    <text v-for="(t, i) in inputs" :key="t" :x="X(0) - 40" :y="Y(0, i) + 6" text-anchor="end">{{ t }}</text>
    <text v-for="(t, i) in out" :key="t" :x="X(last) + 42" :y="Y(last, i) + 6">{{ t }}</text>
  </svg>
</template>
