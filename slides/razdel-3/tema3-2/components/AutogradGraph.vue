<script setup>
import { computed } from 'vue'
import data from './pytorch_data.json'

const props = defineProps({
  step: { type: Number, default: 0 },
})

const g = data.autograd.simple_graph
const s = computed(() => Math.max(0, Math.min(2, props.step)))
</script>

<template>
  <div class="ag">
    <div class="graph">
      <div class="col inputs">
        <div class="node param">
          <span class="nm">w</span>
          <b>{{ g.w }}</b>
          <span class="g" v-if="s >= 1">grad {{ g.grad_w }}</span>
        </div>
        <div class="node">
          <span class="nm">x</span>
          <b>{{ g.x }}</b>
        </div>
        <div class="node param">
          <span class="nm">b</span>
          <b>{{ g.b }}</b>
          <span class="g" v-if="s >= 1">grad {{ g.grad_b }}</span>
        </div>
      </div>

      <div class="arrow fwd" :class="{ on: s >= 0 }">
        <span>вперёд</span>
        <div class="line"></div>
      </div>

      <div class="col mid">
        <div class="node op">
          <span class="nm">z</span>
          <b>{{ g.z }}</b>
          <span class="calc">w * x + b</span>
        </div>
        <div class="node op">
          <span class="nm">loss</span>
          <b>{{ g.loss }}</b>
          <span class="calc">(z - y)^2, y = {{ g.target }}</span>
        </div>
      </div>

      <div class="arrow back" :class="{ on: s >= 1 }">
        <span>назад</span>
        <div class="line"></div>
      </div>

      <div class="col result" :class="{ on: s >= 2 }">
        <div class="node ok">
          <span class="nm">шаг SGD</span>
          <span>lr = {{ g.lr }}</span>
          <span class="small">w: {{ g.w }} → {{ g.w_after }}</span>
          <span class="small">b: {{ g.b }} → {{ g.b_after }}</span>
        </div>
        <div class="node good">
          <span class="nm">loss после шага</span>
          <b>{{ g.loss_after }}</b>
        </div>
      </div>
    </div>

    <div class="note" v-if="s === 0">
      Прямой проход сохраняет историю операций. Веса w и b помечены
      <span class="mono">requires_grad=True</span>.
    </div>
    <div class="note back-note" v-else-if="s === 1">
      <span class="mono">loss.backward()</span> прошёл по графу назад и записал
      производные в <span class="mono">w.grad</span> и <span class="mono">b.grad</span>.
      Веса при этом ещё не изменились.
    </div>
    <div class="note ok-note" v-else>
      Оптимизатор сдвинул веса против градиента. Ошибка на том же примере
      упала с {{ g.loss }} до {{ g.loss_after }}.
    </div>
  </div>
</template>

<style scoped>
.ag {
  font-size: 0.76em;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
}
.graph {
  display: grid;
  grid-template-columns: 1.05fr 0.55fr 1.35fr 0.55fr 1.35fr;
  align-items: center;
  gap: 0.35em;
}
.col { display: flex; flex-direction: column; gap: 0.35em; }
.node {
  border: 1.5px solid var(--c-line);
  border-radius: 0.42em;
  padding: 0.28em 0.45em;
  background: var(--c-paper);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.08em;
}
.node b { font-size: 1.12em; }
.node.param { border-color: var(--c-param); background: rgba(234, 88, 12, 0.06); }
.node.op { border-color: var(--c-grad); background: rgba(124, 58, 237, 0.06); }
.node.ok { border-color: var(--c-ok); background: rgba(21, 128, 61, 0.06); }
.node.good b { color: var(--c-ok); }
.nm {
  font-size: 0.78em;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--c-muted);
}
.calc, .small { font-size: 0.78em; color: var(--c-muted); }
.g {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.82em;
  color: var(--c-grad);
}
.result { opacity: 0.25; transition: opacity 0.2s; }
.result.on { opacity: 1; }
.arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15em;
  color: var(--c-muted);
  font-size: 0.78em;
}
.arrow .line {
  width: 100%;
  height: 2px;
  background: var(--c-line);
  position: relative;
}
.arrow.fwd.on .line { background: var(--c-param); }
.arrow.fwd.on .line::after {
  content: "▶";
  position: absolute;
  right: -0.15em;
  top: -0.72em;
  color: var(--c-param);
  font-size: 0.9em;
}
.arrow.back.on .line { background: var(--c-grad); }
.arrow.back.on .line::before {
  content: "◀";
  position: absolute;
  left: -0.15em;
  top: -0.72em;
  color: var(--c-grad);
  font-size: 0.9em;
}
.note {
  border-left: 3px solid var(--c-param);
  background: rgba(234, 88, 12, 0.07);
  padding: 0.3em 0.6em;
}
.note.back-note {
  border-left-color: var(--c-grad);
  background: rgba(124, 58, 237, 0.07);
}
.note.ok-note {
  border-left-color: var(--c-ok);
  background: rgba(21, 128, 61, 0.07);
}
</style>
