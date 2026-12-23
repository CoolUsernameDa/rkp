<script setup>
import { computed } from 'vue'
import data from './pytorch_data.json'

const props = defineProps({
  step: { type: Number, default: 0 },
})

const im = data.images
const s = computed(() => Math.max(0, Math.min(4, props.step)))
</script>

<template>
  <div class="dp">
    <div class="steps">
      <div class="step" :class="{ on: s >= 0, curr: s === 0 }">
        <div class="kicker">1. файл</div>
        <div class="mono path">{{ im.sample.path }}</div>
        <div class="small">класс {{ im.sample.class_name }}, label {{ im.sample.label }}</div>
      </div>
      <div class="arrow">→</div>
      <div class="step" :class="{ on: s >= 1, curr: s === 1 }">
        <div class="kicker">2. ToTensor</div>
        <div class="mono">{{ im.sample.raw_tensor_shape.join('×') }}</div>
        <div class="small">float32, {{ im.sample.raw_min }}..{{ im.sample.raw_max }}</div>
      </div>
      <div class="arrow">→</div>
      <div class="step" :class="{ on: s >= 2, curr: s === 2 }">
        <div class="kicker">3. Resize + Normalize</div>
        <div class="mono">{{ im.sample.normalized_shape.join('×') }}</div>
        <div class="small">224×224, mean ImageNet</div>
      </div>
      <div class="arrow">→</div>
      <div class="step" :class="{ on: s >= 3, curr: s === 3 }">
        <div class="kicker">4. DataLoader</div>
        <div class="mono">xb {{ im.train_batch_shuffled.x_shape.join('×') }}</div>
        <div class="small">yb ({{ im.train_batch_shuffled.y_first8.length }} из батча)</div>
      </div>
    </div>

    <div class="panel" v-if="s === 0">
      <div class="folder">
        <div class="mono">dataset/{{ 'train' }}/</div>
        <div class="classes">
          <div v-for="(c, i) in im.classes" :key="c" class="cls">
            <span class="mono">{{ c }}</span>
            <span class="small">index {{ i }}</span>
          </div>
        </div>
        <div class="small">
          train: {{ im.train_len }} изображений, {{ im.train_per_class[0] }} на класс;
          val: {{ im.val_len }}, {{ im.val_per_class[0] }} на класс
        </div>
      </div>
    </div>

    <div class="panel" v-else-if="s === 1">
      Исходная картинка имеет размер {{ im.sample.original_size.join('×') }}.
      <span class="mono">ToTensor()</span> меняет порядок осей на
      (каналы, высота, ширина) и переводит байты 0..255 в числа от 0 до 1.
    </div>

    <div class="panel" v-else-if="s === 2">
      <span class="mono">Resize((224, 224))</span> приводит картинку к размеру, который
      ждёт MobileNetV2. <span class="mono">Normalize</span> вычитает среднее и делит
      на стандартное отклонение по каналам:
      mean = [{{ im.transforms.mean.join(', ') }}],
      std = [{{ im.transforms.std.join(', ') }}].
    </div>

    <div class="panel" v-else-if="s === 3">
      Батч из DataLoader:
      <span class="mono">xb {{ im.train_batch_shuffled.x_shape.join('×') }}</span>,
      метки <span class="mono">{{ im.train_batch_shuffled.y_first8.join(', ') }}</span>.
      Имена классов:
      <span v-for="(n, i) in im.train_batch_shuffled.class_names_first8" :key="i" class="cls sm">{{ n }}</span>.
      При shuffle=True классы перемешаны.
    </div>

    <div class="panel aug" v-else>
      <div class="cols">
        <div>
          <div class="kicker">train: с аугментацией</div>
          <ul class="tight">
            <li v-for="t in im.transforms.train" :key="t" class="mono">{{ t }}</li>
          </ul>
        </div>
        <div>
          <div class="kicker">val: без случайности</div>
          <ul class="tight">
            <li v-for="t in im.transforms.val" :key="t" class="mono">{{ t }}</li>
          </ul>
        </div>
      </div>
      <div class="small">Случайные повороты и цвет меняют только обучающие примеры.</div>
    </div>
  </div>
</template>

<style scoped>
.dp {
  font-size: 0.76em;
  display: flex;
  flex-direction: column;
  gap: 0.45em;
}
.steps {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
  gap: 0.25em;
  align-items: stretch;
}
.step {
  border: 1.5px solid var(--c-line);
  border-radius: 0.45em;
  padding: 0.35em 0.45em;
  background: var(--c-paper);
  opacity: 0.45;
  transition: opacity 0.2s, border-color 0.2s, background 0.2s;
}
.step.on { opacity: 1; }
.step.curr { border-color: var(--c-data); background: rgba(8, 145, 178, 0.07); }
.arrow { align-self: center; color: var(--c-muted); font-size: 1.05em; }
.kicker {
  font-size: 0.7em;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--c-muted);
  font-weight: 700;
}
.path { word-break: break-all; }
.small { font-size: 0.8em; color: var(--c-muted); }
.panel {
  border-left: 3px solid var(--c-data);
  background: rgba(8, 145, 178, 0.07);
  padding: 0.38em 0.65em;
  line-height: 1.3;
  min-height: 3.2em;
}
.folder { display: flex; flex-direction: column; gap: 0.25em; }
.classes { display: flex; gap: 0.4em; flex-wrap: wrap; }
.cls {
  display: inline-flex;
  gap: 0.35em;
  align-items: baseline;
  border: 1px solid var(--c-line);
  border-radius: 0.35em;
  background: var(--c-paper);
  padding: 0.1em 0.4em;
  margin-right: 0.2em;
}
.cls.sm { font-size: 0.85em; }
.cls .small { font-size: 0.85em; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0.7em; }
.tight { margin: 0.15em 0 0.25em 1.1em; padding: 0; }
.tight li { margin: 0.05em 0; font-size: 0.88em; }
</style>
