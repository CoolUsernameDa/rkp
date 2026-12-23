<script setup>
import { computed } from 'vue'
import { journeyNotes, journeyRows } from './apiData.js'

const props = defineProps({
  step: { type: Number, default: 0 },
})

const note = computed(() => journeyNotes[Math.min(props.step, journeyNotes.length - 1)])
const active = computed(() => {
  if (props.step === 2) return 'abc'
  if (props.step === 3) return 'missing'
  if (props.step === 4) return 'found'
  return ''
})
</script>

<template>
  <div class="rj">
    <div class="row head">
      <div>запрос</div>
      <div>маршрут</div>
      <div>разбор и проверка</div>
      <div>обработчик</div>
      <div>ответ</div>
    </div>

    <div
      v-for="row in journeyRows"
      :key="row.key"
      class="row body"
      :class="{ active: active === row.key, dim: active && active !== row.key }"
    >
      <div class="url">{{ row.url }}</div>
      <div class="cell route" :class="{ on: step >= 1 }">/notes/{note_id}</div>
      <div
        class="cell"
        :class="{ on: step >= 2, bad: step >= 2 && !row.parseOk, ok: step >= 2 && row.parseOk }"
      >{{ row.parse }}</div>
      <div
        class="cell"
        :class="{ on: step >= row.handlerStep, bad: step >= row.handlerStep && !row.handlerOk, ok: step >= row.handlerStep && row.handlerOk }"
      >{{ row.handler }}</div>
      <div
        class="cell code"
        :class="{ on: step >= row.responseStep, bad: step >= row.responseStep && !row.responseOk, ok: step >= row.responseStep && row.responseOk }"
      >{{ row.response }}</div>
    </div>

    <div class="note" :class="{ final: step >= 5 }">{{ note }}</div>
  </div>
</template>

<style scoped>
.rj {
  display: flex;
  flex-direction: column;
  gap: 0.32em;
  margin-top: 0.5em;
  font-size: 0.74em;
}
.row {
  display: grid;
  grid-template-columns: 1.45fr 1.05fr 1.35fr 1.15fr 0.55fr;
  gap: 0.45em;
  align-items: stretch;
}
.head {
  font-size: 0.8em;
  color: var(--c-muted);
  font-weight: 600;
  padding: 0 0.15em;
}
.body {
  border: 1.5px solid var(--c-line);
  border-radius: 0.45em;
  padding: 0.35em 0.35em;
  transition: opacity 0.2s, border-color 0.2s, background 0.2s;
}
.body.active {
  border-color: var(--c-http);
  background: rgba(37, 99, 235, 0.06);
}
.body.dim { opacity: 0.62; }
.url {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 700;
  display: flex;
  align-items: center;
  padding-left: 0.15em;
}
.cell {
  border-radius: 0.3em;
  background: rgba(128, 128, 128, 0.12);
  padding: 0.18em 0.4em;
  opacity: 0.25;
  transition: opacity 0.2s, background 0.2s;
  display: flex;
  align-items: center;
}
.cell.on { opacity: 1; }
.cell.route.on { background: rgba(37, 99, 235, 0.15); color: var(--c-http); }
.cell.ok.on { background: rgba(21, 128, 61, 0.15); color: var(--c-ok); }
.cell.bad.on { background: rgba(185, 28, 28, 0.14); color: var(--c-bad); }
.cell.code {
  justify-content: center;
  font-weight: 700;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.note {
  margin-top: 0.15em;
  border-left: 3px solid var(--c-http);
  background: rgba(37, 99, 235, 0.08);
  padding: 0.3em 0.65em;
  min-height: 2.2em;
}
.note.final {
  border-left-color: var(--c-bad);
  background: rgba(185, 28, 28, 0.07);
}
</style>
