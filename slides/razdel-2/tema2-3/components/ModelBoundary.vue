<script setup>
import { computed } from 'vue'
import { noteCreate, notePublic, storedNote } from './apiData.js'

const props = defineProps({
  step: { type: Number, default: 0 },
})

const notes = [
  'У каждой модели своя роль. Поля совпадают только частично.',
  'Хранилище добавляет id. internal_flag - служебное поле, клиенту оно не нужно.',
  'response_model=NotePublic оставляет в ответе только публичные поля.',
  'Публичная схема обещает клиенту форму ответа. Всё, чего в ней нет, в ответ не попадает.',
  'Если обязательное поле ответа потеряется, FastAPI вернёт 500. Контракт нарушен на стороне сервера.',
]
const note = computed(() => notes[Math.min(props.step, notes.length - 1)])
</script>

<template>
  <div class="mb">
    <div class="flow">
      <div class="card in">
        <div class="cap">
          <span class="name">{{ noteCreate.title }}</span>
          <span class="tag">{{ noteCreate.caption }}</span>
        </div>
        <div v-for="field in noteCreate.fields" :key="field.name" class="field">
          <span class="fname">{{ field.name }}</span>
          <span class="ftype">{{ field.type }}</span>
          <span class="fnote">{{ field.note }}</span>
        </div>
      </div>

      <div class="arrow" :class="{ on: step >= 1 }">
        <div class="alabel">id</div>
        <div class="line">→</div>
      </div>

      <div class="card store">
        <div class="cap">
          <span class="name">{{ storedNote.title }}</span>
          <span class="tag">внутри сервера</span>
        </div>
        <div
          v-for="field in storedNote.fields"
          :key="field.name"
          class="field"
          :class="{
            born: step >= 1 && field.name === 'id',
            internal: field.name === 'internal_flag',
            cut: step >= 3 && field.name === 'internal_flag',
          }"
        >
          <span class="fname">{{ field.name }}</span>
          <span class="ftype">{{ field.type }}</span>
          <span class="fnote">{{ field.note }}</span>
        </div>
      </div>

      <div class="arrow" :class="{ on: step >= 2 }">
        <div class="alabel">response_model</div>
        <div class="line">→</div>
      </div>

      <div class="card out" :class="{ live: step >= 3 }">
        <div class="cap">
          <span class="name">{{ notePublic.title }}</span>
          <span class="tag http">{{ notePublic.caption }}</span>
        </div>
        <div
          v-for="field in notePublic.fields"
          :key="field.name"
          class="field"
          :class="{ live: step >= 3 }"
        >
          <span class="fname">{{ field.name }}</span>
          <span class="ftype">{{ field.type }}</span>
          <span class="fnote">{{ field.note }}</span>
        </div>
      </div>
    </div>

    <div class="note" :class="{ bad: step >= 4 }">{{ note }}</div>
  </div>
</template>

<style scoped>
.mb {
  margin-top: 0.55em;
  font-size: 0.76em;
}
.flow {
  display: grid;
  grid-template-columns: 1fr 0.55fr 1fr 0.85fr 1fr;
  gap: 0.25em;
  align-items: stretch;
}
.card {
  border: 1.5px solid var(--c-line);
  border-radius: 0.5em;
  padding: 0.45em 0.55em;
  background: var(--c-paper);
  min-height: 9.2em;
}
.card.out.live {
  border-color: var(--c-http);
  background: rgba(37, 99, 235, 0.05);
}
.cap {
  display: flex;
  flex-direction: column;
  gap: 0.1em;
  margin-bottom: 0.35em;
}
.name {
  font-weight: 700;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.95em;
}
.field {
  display: grid;
  grid-template-columns: 1.2fr 0.55fr 1.5fr;
  gap: 0.25em;
  align-items: baseline;
  padding: 0.12em 0.25em;
  border-radius: 0.25em;
  transition: background 0.2s, opacity 0.2s;
}
.field.born { background: rgba(37, 99, 235, 0.14); }
.field.internal .fname { color: var(--c-wait); }
.field.cut {
  background: rgba(185, 28, 28, 0.09);
  opacity: 0.55;
  text-decoration: line-through;
}
.field.live { background: rgba(37, 99, 235, 0.09); }
.fname {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 700;
  font-size: 0.86em;
}
.ftype {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: var(--c-muted);
  font-size: 0.78em;
}
.fnote {
  color: var(--c-muted);
  font-size: 0.72em;
}
.arrow {
  opacity: 0.2;
  transition: opacity 0.2s;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}
.arrow.on { opacity: 1; }
.alabel {
  font-size: 0.62em;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: var(--c-http);
  font-weight: 700;
  line-height: 1.2;
}
.line {
  font-size: 1.5em;
  color: var(--c-http);
  line-height: 1;
}
.note {
  margin-top: 0.45em;
  border-left: 3px solid var(--c-http);
  background: rgba(37, 99, 235, 0.08);
  padding: 0.35em 0.65em;
  min-height: 2.1em;
}
.note.bad {
  border-left-color: var(--c-bad);
  background: rgba(185, 28, 28, 0.07);
}
</style>
