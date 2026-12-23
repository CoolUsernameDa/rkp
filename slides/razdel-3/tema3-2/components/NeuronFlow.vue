<script setup>
import { computed } from 'vue'
import data from './pytorch_data.json'

const props = defineProps({
  step: { type: Number, default: 0 },
})

const neuron = data.neuron
const n1 = neuron.neuron1
const n2 = neuron.neuron2

const s = computed(() => Math.max(0, Math.min(3, props.step)))
const active = (n) => (s.value === 1 ? n === 1 : s.value === 2 ? true : false)
</script>

<template>
  <div class="nf">
    <div class="inputs" :class="{ on: s >= 0 }">
      <span class="lbl">вход x</span>
      <span v-for="(v, i) in neuron.x" :key="i" class="chip">x{{ i + 1 }} = {{ v }}</span>
    </div>

    <div class="neurons">
      <div class="neuron" :class="{ focus: active(1), dim: s === 1 && !active(1) }">
        <div class="ntitle">нейрон 1</div>
        <div class="line">
          <span class="w">w</span>
          <span v-for="(w, i) in n1.weights" :key="i" class="chip sm">{{ w }}</span>
        </div>
        <div class="line" v-if="s >= 1">
          <span v-for="(t, i) in n1.terms" :key="i" class="term">{{ t }}</span>
          <span class="op">сумма</span>
          <b>{{ n1.terms[0] + n1.terms[1] + n1.terms[2] }}</b>
        </div>
        <div class="line" v-if="s >= 1">
          <span class="op">+ смещение</span>
          <span class="chip sm">{{ n1.bias }}</span>
          <span class="eq">z = {{ n1.z }}</span>
        </div>
        <div class="line out" v-if="s >= 1">
          <span class="op">ReLU(z)</span>
          <b>{{ n1.activation }}</b>
        </div>
      </div>

      <div class="neuron" :class="{ focus: active(2), dim: s === 1 }">
        <div class="ntitle">нейрон 2</div>
        <div class="line">
          <span class="w">w</span>
          <span v-for="(w, i) in n2.weights" :key="i" class="chip sm">{{ w }}</span>
        </div>
        <template v-if="s >= 2">
          <div class="line">
            <span v-for="(t, i) in n2.terms" :key="i" class="term">{{ t }}</span>
            <span class="op">сумма</span>
            <b>{{ n2.terms[0] + n2.terms[1] + n2.terms[2] }}</b>
          </div>
          <div class="line">
            <span class="op">+ смещение</span>
            <span class="chip sm">{{ n2.bias }}</span>
            <span class="eq">z = {{ n2.z }}</span>
          </div>
          <div class="line out">
            <span class="op">ReLU(z)</span>
            <b>{{ n2.activation }}</b>
          </div>
        </template>
        <div v-else class="hidden-line">?</div>
      </div>
    </div>

    <div class="bottom" :class="{ on: s >= 2 }">
      <span class="lbl">выход слоя</span>
      <span class="outvec">[{{ neuron.neuron_outputs_after_relu.join(', ') }}]</span>
      <span class="muted">после ReLU</span>
    </div>

    <div class="note" v-if="s >= 3">
      Это слой из двух нейронов. Матрица весов имеет форму
      ({{ neuron.layer_weight_shape.join(', ') }}), смещение
      ({{ neuron.layer_bias_shape.join(', ') }}), а слой превращает вектор из 3 чисел
      в вектор из 2. В сквозной сети так же работают слои 4 → 8 и 8 → 3.
    </div>
  </div>
</template>

<style scoped>
.nf {
  font-size: 0.78em;
  display: flex;
  flex-direction: column;
  gap: 0.45em;
}
.inputs {
  display: flex;
  align-items: center;
  gap: 0.45em;
  opacity: 0.55;
}
.inputs.on { opacity: 1; }
.lbl {
  color: var(--c-muted);
  font-size: 0.82em;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.chip {
  display: inline-block;
  padding: 0.08em 0.42em;
  border: 1px solid var(--c-line);
  border-radius: 0.35em;
  background: var(--c-soft);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.chip.sm { font-size: 0.86em; }
.neurons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6em;
}
.neuron {
  border: 1.5px solid var(--c-line);
  border-radius: 0.5em;
  padding: 0.45em 0.6em;
  background: var(--c-paper);
  transition: opacity 0.2s, border-color 0.2s, background 0.2s;
  min-height: 8.3em;
}
.neuron.focus {
  border-color: var(--c-param);
  background: rgba(234, 88, 12, 0.06);
}
.neuron.dim { opacity: 0.45; }
.ntitle {
  font-weight: 700;
  font-size: 0.82em;
  color: var(--c-param);
  margin-bottom: 0.25em;
}
.line {
  display: flex;
  align-items: center;
  gap: 0.35em;
  flex-wrap: wrap;
  margin: 0.18em 0;
}
.w, .op { color: var(--c-muted); font-size: 0.85em; }
.term {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  background: rgba(234, 88, 12, 0.1);
  border-radius: 0.25em;
  padding: 0.02em 0.25em;
}
.eq { font-weight: 700; }
.line.out b { color: var(--c-ok); }
.hidden-line {
  color: var(--c-muted);
  opacity: 0.45;
  padding-top: 1.4em;
  text-align: center;
}
.bottom {
  display: flex;
  align-items: center;
  gap: 0.5em;
  opacity: 0.25;
  border-top: 1px dashed var(--c-line);
  padding-top: 0.35em;
}
.bottom.on { opacity: 1; }
.outvec {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 700;
  color: var(--c-ok);
}
.note {
  border-left: 3px solid var(--c-param);
  background: rgba(234, 88, 12, 0.07);
  padding: 0.35em 0.65em;
}
.muted { color: var(--c-muted); }
</style>
