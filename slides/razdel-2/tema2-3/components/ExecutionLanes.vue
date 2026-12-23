<script setup>
defineProps({
  step: { type: Number, default: 0 },
})
</script>

<template>
  <div class="lanes">
    <div class="axis">
      <span>один процесс</span>
      <span class="time">время →</span>
    </div>

    <div class="lane" :class="{ on: step >= 1 }">
      <div class="label">
        <span class="mode">def</span>
        <span class="sub">пул потоков</span>
      </div>
      <div class="track">
        <div class="bar a pool" style="grid-column: 4 / 10">A: sleep</div>
        <div class="bar b pool" style="grid-column: 6 / 12">B: sleep</div>
      </div>
      <div class="hint">A и B занимают два потока. Цикл свободен, пул ограничен.</div>
    </div>

    <div class="lane" :class="{ on: step >= 2 }">
      <div class="label">
        <span class="mode">async def</span>
        <span class="sub">await</span>
      </div>
      <div class="track">
        <div class="bar a await" style="grid-column: 4 / 10">A: await</div>
        <div class="bar b await" style="grid-column: 6 / 12">B: await</div>
      </div>
      <div class="hint">Пока A ждёт, цикл ведёт B. Ожидание не занимает поток.</div>
    </div>

    <div class="lane" :class="{ on: step >= 3 }">
      <div class="label">
        <span class="mode">async def</span>
        <span class="sub">time.sleep</span>
      </div>
      <div class="track two">
        <div class="bar a block" style="grid-column: 4 / 10; grid-row: 1">A: time.sleep</div>
        <div class="bar b waiting" style="grid-column: 6 / 10; grid-row: 2">B ждёт</div>
        <div class="bar b await" style="grid-column: 10 / 12; grid-row: 2">B</div>
      </div>
      <div class="hint">A удерживает цикл. B не может начать, пока A не вернёт управление.</div>
    </div>

    <div v-if="step >= 4" class="summary">
      <div><b class="ok">один запрос</b> - все три режима ждут одинаково</div>
      <div><b class="bad">группа</b> - различие в том, кто удерживает цикл и сколько потоков в пуле</div>
    </div>
  </div>
</template>

<style scoped>
.lanes {
  margin-top: 0.45em;
  font-size: 0.76em;
}
.axis {
  display: flex;
  justify-content: space-between;
  color: var(--c-muted);
  font-size: 0.78em;
  margin-bottom: 0.15em;
}
.time { font-style: italic; }
.lane {
  display: grid;
  grid-template-columns: 5.6em 1fr;
  grid-template-rows: auto auto;
  gap: 0.1em 0.6em;
  align-items: center;
  padding: 0.28em 0;
  border-top: 1px solid var(--c-line);
  opacity: 0.22;
  transition: opacity 0.25s;
}
.lane.on { opacity: 1; }
.label {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}
.mode {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 700;
}
.sub { font-size: 0.72em; color: var(--c-muted); }
.track {
  display: grid;
  grid-template-columns: repeat(20, 1fr);
  gap: 2px;
  height: 1.9em;
  background: repeating-linear-gradient(
    to right,
    rgba(128, 128, 128, 0.08) 0,
    rgba(128, 128, 128, 0.08) 1px,
    transparent 1px,
    transparent 5%
  );
  border-radius: 0.3em;
}
.track.two {
  height: 3.4em;
  grid-template-rows: 1fr 1fr;
  align-items: stretch;
}
.bar {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.78em;
  color: #fff;
  border-radius: 0.25em;
  white-space: nowrap;
  overflow: hidden;
}
.bar.pool { background: #64748b; }
.bar.await { background: var(--c-http); }
.bar.block { background: var(--c-bad); }
.bar.waiting {
  background: repeating-linear-gradient(
    45deg,
    rgba(185, 28, 28, 0.35) 0,
    rgba(185, 28, 28, 0.35) 5px,
    rgba(185, 28, 28, 0.12) 5px,
    rgba(185, 28, 28, 0.12) 10px
  );
  color: var(--c-bad);
}
.hint {
  grid-column: 2;
  color: var(--c-muted);
  font-size: 0.78em;
}
.summary {
  margin-top: 0.35em;
  border-left: 3px solid var(--c-wait);
  background: rgba(180, 83, 9, 0.08);
  padding: 0.35em 0.65em;
  display: flex;
  flex-direction: column;
  gap: 0.12em;
  font-size: 0.88em;
}
</style>
