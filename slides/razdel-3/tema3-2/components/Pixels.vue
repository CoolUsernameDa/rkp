<script setup>
import { ref, onMounted } from 'vue'
const props = defineProps({ step: { type: Number, default: 0 }, rgb: Boolean, x: { type: Number, default: 108 }, y: { type: Number, default: 90 } })
const src = import.meta.env.BASE_URL + 'cat.jpg'
const px = ref([])
const failed = ref(false)
const names = ['красный', 'зелёный', 'синий']
onMounted(() => {
  const im = new Image()
  im.onload = () => {
    const c = document.createElement('canvas')
    c.width = c.height = 224
    const g = c.getContext('2d')
    g.drawImage(im, 0, 0, 224, 224)
    const d = g.getImageData(props.x, props.y, 6, 6).data
    px.value = Array.from({ length: 36 }, (_, i) => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]])
  }
  im.onerror = () => { failed.value = true }
  im.src = src
})
const shade = (v, k) => k === null ? `rgb(${v},${v},${v})` : `rgb(${[0, 1, 2].map(j => j === k ? v : 0)})`
const gray = p => Math.round((p[0] + p[1] + p[2]) / 3)
</script>
<template>
  <p v-if="failed">Нет файла public/cat.jpg</p>
  <div v-else class="wrap">
    <div class="photo">
      <img :src="src" alt="Фото кошки, отмечен увеличенный участок">
      <i v-show="step > 0" :style="{ left: x / 2.24 + '%', top: y / 2.24 + '%' }" />
    </div>
    <template v-if="!rgb">
      <div class="grid" :style="{ opacity: step > 0 ? 1 : 0 }">
        <span v-for="(p, i) in px" :key="i" :style="{ background: shade(gray(p), null), color: gray(p) > 130 ? '#000' : '#fff' }">{{ step > 1 ? gray(p) : '' }}</span>
      </div>
    </template>
    <template v-else>
      <figure v-for="(n, k) in names" :key="n" :style="{ opacity: step > k ? 1 : 0 }">
        <div class="grid small"><span v-for="(p, i) in px" :key="i" :style="{ background: shade(p[k], k) }">{{ p[k] }}</span></div>
        <figcaption>{{ n }}</figcaption>
      </figure>
    </template>
  </div>
</template>
<style scoped>
.wrap { display: flex; gap: 1.5rem; align-items: center; justify-content: center; }
.photo { position: relative; width: 12rem; height: 12rem; flex: none; }
.photo img { width: 100%; height: 100%; }
.photo i { position: absolute; width: 2.7%; height: 2.7%; outline: 3px solid #2563eb; }
.grid { display: grid; grid-template-columns: repeat(6, 2.6rem); }
.grid span { height: 2.6rem; display: grid; place-items: center; font-size: .8rem; }
.grid.small { grid-template-columns: repeat(6, 2rem); }
.small span { height: 2rem; font-size: .7rem; font-weight: 700; color: #fff; text-shadow: 0 0 3px #000, 0 0 3px #000; }
figure { margin: 0; text-align: center; font-size: .8rem; }
</style>
