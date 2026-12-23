<script setup>
import { computed } from 'vue'
import data from './pytorch_data.json'

const props = defineProps({
  step: { type: Number, default: 0 },
})

const t = data.training
const fs = t.first_step
const s = computed(() => Math.max(0, Math.min(5, props.step)))

const stages = [
  { n: 1, name: 'zero_grad', sub: 'очистить старые градиенты' },
  { n: 2, name: 'forward', sub: 'xb → модель → логиты' },
  { n: 3, name: 'loss', sub: 'логиты и метки → число' },
  { n: 4, name: 'backward', sub: 'градиенты по параметрам' },
  { n: 5, name: 'step', sub: 'оптимизатор меняет веса' },
]
const activeStage = computed(() => s.value)
const isDone = (n) => s.value >= n
const isCurrent = (n) => s.value === n
</script>

<template>
  <div class="ts">
    <div class="topline">
      <span class="pill">xb {{ fs.batch_shape.join('×') }}</span>
      <span class="pill">yb {{ fs.labels_shape.join('×') }}, {{ fs.labels_dtype.replace('torch.', '') }}</span>
      <span class="pill grad">модель 4 → 8 → 3</span>
    </div>

    <div class="track">
      <div
        v-for="st in stages"
        :key="st.n"
        class="stage"
        :class="{ done: isDone(st.n), current: isCurrent(st.n) }"
      >
        <div class="num">{{ st.n }}</div>
        <div class="name mono">{{ st.name }}</div>
        <div class="sub">{{ st.sub }}</div>
      </div>
    </div>

    <div class="detail">
      <div v-if="s === 0" class="box">
        Начало шага. В батче {{ fs.batch_shape[0] }} примеров с 4 признаками,
        у каждого есть номер класса.
      </div>
      <div v-else-if="s === 1" class="box">
        <span class="mono">optimizer.zero_grad()</span> обнуляет градиенты прошлого шага.
        На первом шаге они и так пустые, но привычка нужна с первого шага.
      </div>
      <div v-else-if="s === 2" class="box">
        <span class="mono">logits = model(xb)</span> превращает батч
        {{ fs.batch_shape.join('×') }} в логиты {{ fs.logits_shape.join('×') }}:
        по три оценки на каждый объект.
      </div>
      <div v-else-if="s === 3" class="box">
        <span class="mono">loss = criterion(logits, yb)</span> сравнивает логиты с метками.
        На этом батче loss = <b>{{ fs.loss_before }}</b>.
      </div>
      <div v-else-if="s === 4" class="box">
        <span class="mono">loss.backward()</span> заполняет градиенты. Первые четыре
        градиента веса <span class="mono">fc1.weight[0]</span>:
        <span class="mono">[{{ fs.grad_w_first.join(', ') }}]</span>.
      </div>
      <div v-else class="box">
        <span class="mono">optimizer.step()</span> обновляет веса. Вес
        <span class="mono">fc1.weight[0][0]</span>:
        {{ fs.w_first_before[0] }} → <b>{{ fs.w_first_after[0] }}</b>.
        Loss на том же батче: {{ fs.loss_before }} → <b class="ok">{{ fs.loss_after }}</b>.
        Норма всех параметров: {{ fs.param_norm_before }} → {{ fs.param_norm_after }}.
      </div>
    </div>

    <div class="legend">
      <span><i class="dot fwd"></i>поток данных вперёд</span>
      <span><i class="dot back"></i>поправка назад</span>
      <span class="muted">шаг {{ s }} из 5</span>
    </div>
  </div>
</template>

<style scoped>
.ts {
  font-size: 0.76em;
  display: flex;
  flex-direction: column;
  gap: 0.45em;
}
.topline { display: flex; gap: 0.45em; flex-wrap: wrap; }
.pill {
  border-radius: 1em;
  padding: 0.12em 0.55em;
  background: var(--c-soft);
  border: 1px solid var(--c-line);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.9em;
}
.pill.grad { border-color: var(--c-grad); color: var(--c-grad); }
.track {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.4em;
}
.stage {
  border: 1.5px solid var(--c-line);
  border-radius: 0.45em;
  padding: 0.35em 0.4em;
  background: var(--c-paper);
  opacity: 0.42;
  transition: opacity 0.2s, border-color 0.2s, background 0.2s, transform 0.2s;
  position: relative;
}
.stage.done { opacity: 0.9; }
.stage.current {
  opacity: 1;
  border-color: var(--c-param);
  background: rgba(234, 88, 12, 0.08);
  transform: translateY(-0.1em);
}
.num {
  width: 1.35em;
  height: 1.35em;
  border-radius: 50%;
  background: var(--c-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.82em;
  margin-bottom: 0.15em;
}
.stage.done .num { background: var(--c-param); color: #fff; }
.stage.current .num { background: var(--c-param); color: #fff; }
.name { font-weight: 700; font-size: 0.9em; }
.sub { color: var(--c-muted); font-size: 0.74em; line-height: 1.15; margin-top: 0.1em; }
.detail { min-height: 3.5em; }
.box {
  border-left: 3px solid var(--c-param);
  background: rgba(234, 88, 12, 0.07);
  padding: 0.35em 0.65em;
  line-height: 1.3;
}
.box b.ok, .ok { color: var(--c-ok); }
.legend {
  display: flex;
  gap: 0.9em;
  align-items: center;
  color: var(--c-muted);
  font-size: 0.8em;
}
.dot { display: inline-block; width: 0.55em; height: 0.55em; border-radius: 50%; margin-right: 0.3em; }
.dot.fwd { background: var(--c-param); }
.dot.back { background: var(--c-grad); }
.muted { margin-left: auto; }
</style>
