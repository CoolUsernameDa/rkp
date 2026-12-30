<script setup>
defineProps({ rows: { type: Number, default: 1 }, cols: { type: Number, default: 1 }, depth: { type: Number, default: 1 } })
</script>
<template>
  <div class="sh" :style="{ marginRight: depth * 10 + 'px' }">
    <div v-for="d in depth" :key="d" class="g" :style="{ gridTemplateColumns: `repeat(${cols}, 18px)`, marginTop: d > 1 ? `calc(${-rows * 20}px + 10px)` : 0, marginLeft: (d - 1) * 10 + 'px' }">
      <i v-for="c in rows * cols" :key="c" />
    </div>
  </div>
</template>
<style scoped>
.sh { display: inline-block; }
.g { display: grid; gap: 2px; width: max-content; position: relative; }
.g i { width: 18px; height: 18px; background: #2563eb; outline: 1px solid #fff; border-radius: 2px; }
</style>
