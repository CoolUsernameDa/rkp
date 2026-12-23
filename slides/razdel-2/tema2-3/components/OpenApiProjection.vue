<script setup>
import { computed } from 'vue'

const props = defineProps({
  step: { type: Number, default: 0 },
})

const notes = [
  'Приложение объявляет маршруты, типы, модели и responses.',
  'Из объявлений FastAPI собирает документ /openapi.json.',
  'Swagger UI и ReDoc читают этот документ. Они не запускают обработчики.',
  'Обычный HTTP-запрос идёт другой ветвью. Обработчик, затем ответ.',
  '422 появляется из описания входа. Предметный 404 в документ сам не попадает.',
  'responses={404: ...} добавляет описание. Работа обработчика от этого не меняется.',
]
const note = computed(() => notes[Math.min(props.step, notes.length - 1)])
</script>

<template>
  <div class="op">
    <div class="appbox">
      <span class="tag doc">приложение</span>
      <span class="decl">маршруты · типы · модели · responses</span>
    </div>

    <div class="split">
      <div class="down" :class="{ on: step >= 1 }">↓</div>
      <div class="down" :class="{ on: step >= 3 }">↓</div>
    </div>

    <div class="branches">
      <div class="branch desc">
        <div class="cap">описание</div>
        <div class="box spec" :class="{ on: step >= 1 }">
          <span class="mono">/openapi.json</span>
          <span class="ver">openapi: 3.1.0</span>
        </div>
        <div class="down" :class="{ on: step >= 2 }">↓</div>
        <div class="docs" :class="{ on: step >= 2 }">
          <span class="pill doc">/docs</span>
          <span class="pill doc">/redoc</span>
        </div>
      </div>

      <div class="branch run">
        <div class="cap">исполнение</div>
        <div class="box" :class="{ on: step >= 3 }">HTTP-запрос</div>
        <div class="down" :class="{ on: step >= 3 }">↓</div>
        <div class="box" :class="{ on: step >= 3 }">обработчик</div>
        <div class="down" :class="{ on: step >= 3 }">↓</div>
        <div class="box resp" :class="{ on: step >= 3 }">HTTP-ответ</div>
      </div>
    </div>

    <div class="badges" :class="{ on: step >= 4 }">
      <span class="badge auto">422: из описания входа</span>
      <span class="badge" :class="step >= 5 ? 'added' : 'missing'">
        404: {{ step >= 5 ? 'объявлен через responses' : 'нет в описании' }}
      </span>
    </div>

    <div class="note" :class="{ final: step >= 5 }">{{ note }}</div>
  </div>
</template>

<style scoped>
.op {
  margin-top: 0.45em;
  font-size: 0.74em;
}
.appbox {
  display: flex;
  align-items: center;
  gap: 0.6em;
  border: 1.5px solid var(--c-doc);
  border-radius: 0.5em;
  padding: 0.4em 0.7em;
  background: rgba(124, 58, 237, 0.05);
}
.decl {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 600;
}
.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2em;
  margin: 0.05em 0;
}
.split .down { justify-self: center; }
.branches {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2em;
  align-items: start;
}
.branch {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.15em;
}
.cap {
  font-size: 0.72em;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--c-muted);
  font-weight: 700;
  margin-bottom: 0.1em;
}
.box {
  border: 1.5px solid var(--c-line);
  border-radius: 0.4em;
  padding: 0.35em 0.6em;
  text-align: center;
}
.spec {
  border-color: var(--c-doc);
  display: flex;
  flex-direction: column;
  gap: 0.05em;
}
.ver {
  font-size: 0.72em;
  color: var(--c-muted);
}
.docs {
  display: flex;
  justify-content: center;
  gap: 0.5em;
}
.pill {
  border: 1.5px solid var(--c-line);
  border-radius: 2em;
  padding: 0.15em 0.7em;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.pill.doc {
  border-color: rgba(124, 58, 237, 0.5);
  color: var(--c-doc);
}
.resp { border-color: var(--c-ok); }
.down {
  text-align: center;
  color: var(--c-doc);
  opacity: 0.15;
  line-height: 1.1;
}
.down.on { opacity: 1; }
.run .down { color: var(--c-http); }
.box, .pill, .docs { opacity: 0.25; transition: opacity 0.2s; }
.box.on, .docs.on { opacity: 1; }
.docs.on .pill { opacity: 1; }
.badges {
  display: flex;
  gap: 0.6em;
  justify-content: center;
  margin-top: 0.4em;
  opacity: 0;
  transition: opacity 0.2s;
}
.badges.on { opacity: 1; }
.badge {
  font-size: 0.8em;
  border-radius: 2em;
  padding: 0.15em 0.8em;
  border: 1.5px solid var(--c-line);
}
.badge.auto {
  border-color: rgba(37, 99, 235, 0.5);
  background: rgba(37, 99, 235, 0.08);
  color: var(--c-http);
}
.badge.missing {
  border-style: dashed;
  border-color: var(--c-bad);
  color: var(--c-bad);
}
.badge.added {
  border-color: var(--c-ok);
  background: rgba(21, 128, 61, 0.08);
  color: var(--c-ok);
}
.note {
  margin-top: 0.45em;
  border-left: 3px solid var(--c-doc);
  background: rgba(124, 58, 237, 0.08);
  padding: 0.3em 0.65em;
  min-height: 2.1em;
}
.note.final {
  border-left-color: var(--c-ok);
  background: rgba(21, 128, 61, 0.07);
}
</style>
