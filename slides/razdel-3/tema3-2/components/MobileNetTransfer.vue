<script setup>
import { computed } from 'vue'
import data from './pytorch_data.json'

const props = defineProps({
  step: { type: Number, default: 0 },
})

const m = data.mobilenet
const s = computed(() => Math.max(0, Math.min(4, props.step)))
const fmt = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')
</script>

<template>
  <div class="mt">
    <div class="scheme">
      <div class="block base" :class="{ locked: s >= 1 }">
        <div class="bhead">
          <span class="kicker">features</span>
          <span v-if="s >= 1" class="lock">заморожено</span>
        </div>
        <div class="body">свёрточная основа</div>
        <div class="small">изучает края, текстуры, формы</div>
        <div class="out">выход: 1280 признаков</div>
      </div>

      <div class="arrow">→</div>

      <div class="block head" :class="{ replaced: s >= 2, train: s >= 3 }">
        <div class="bhead">
          <span class="kicker">classifier</span>
          <span v-if="s >= 3" class="train-tag">учится</span>
        </div>
        <template v-if="s < 2">
          <div class="body mono">Dropout(0.2)</div>
          <div class="body mono">Linear(1280, 1000)</div>
          <div class="small">1000 классов ImageNet</div>
        </template>
        <template v-else>
          <div class="body mono">Dropout(0.3)</div>
          <div class="body mono new">Linear(1280, 3)</div>
          <div class="small">3 класса задачи</div>
        </template>
      </div>

      <div class="arrow">→</div>

      <div class="block outblock" :class="{ on: s >= 4 }">
        <div class="bhead"><span class="kicker">выход</span></div>
        <div class="body mono">logits (1, 3)</div>
        <div class="small" v-if="s >= 4">сырые оценки, softmax дальше</div>
      </div>
    </div>

    <div class="stats">
      <div class="stat" :class="{ on: s >= 0, active: s === 0 }">
        <div class="k">всего параметров</div>
        <div class="v">{{ fmt(m.total_stock_params) }}</div>
        <div class="small">исходная голова на 1000 классов</div>
      </div>
      <div class="stat" :class="{ on: s >= 1, active: s === 1 }">
        <div class="k">заморожено</div>
        <div class="v">{{ fmt(m.frozen_params) }}</div>
        <div class="small">requires_grad = False</div>
      </div>
      <div class="stat" :class="{ on: s >= 2, active: s === 2 }">
        <div class="k">всего после замены</div>
        <div class="v">{{ fmt(m.total_new_params) }}</div>
        <div class="small">основа + новая голова</div>
      </div>
      <div class="stat" :class="{ on: s >= 3, active: s === 3 }">
        <div class="k">обучается</div>
        <div class="v ok">{{ fmt(m.trainable_new_params) }}</div>
        <div class="small">только новая голова</div>
      </div>
    </div>

    <div class="note" v-if="s < 2">
      Предобученная MobileNetV2 уже умеет выделять признаки. Последний слой
      отвечает за 1000 классов ImageNet.
    </div>
    <div class="note" v-else-if="s < 4">
      Замораживаем основу, чтобы не переучивать 2,2 миллиона параметров.
      Заменяем классификатор на свой: из 1280 признаков получаем 3 оценки.
      Обучаемых параметров остаётся {{ fmt(m.trainable_new_params) }}.
    </div>
    <div class="note" v-else>
      Вход (1, 3, 224, 224) проходит основу и новую голову, на выходе логиты
      формы ({{ m.output_shape.join(', ') }}). Дальше softmax даст вероятности.
    </div>
  </div>
</template>

<style scoped>
.mt {
  font-size: 0.75em;
  display: flex;
  flex-direction: column;
  gap: 0.45em;
}
.scheme {
  display: grid;
  grid-template-columns: 1.35fr auto 1.25fr auto 0.8fr;
  gap: 0.35em;
  align-items: stretch;
}
.block {
  border: 1.5px solid var(--c-line);
  border-radius: 0.5em;
  padding: 0.4em 0.55em;
  background: var(--c-paper);
  display: flex;
  flex-direction: column;
  gap: 0.18em;
  transition: border-color 0.2s, background 0.2s, opacity 0.2s;
}
.block.base.locked {
  border-color: var(--c-data);
  background: rgba(8, 145, 178, 0.07);
}
.block.head.replaced { border-color: var(--c-param); }
.block.head.train { background: rgba(234, 88, 12, 0.07); }
.block.outblock { opacity: 0.35; }
.block.outblock.on { opacity: 1; border-color: var(--c-ok); background: rgba(21, 128, 61, 0.05); }
.bhead { display: flex; align-items: center; justify-content: space-between; gap: 0.4em; }
.kicker {
  font-size: 0.72em;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--c-muted);
  font-weight: 700;
}
.lock, .train-tag {
  font-size: 0.78em;
  border-radius: 1em;
  padding: 0.05em 0.45em;
  font-weight: 700;
}
.lock { background: rgba(8, 145, 178, 0.14); color: var(--c-data); }
.train-tag { background: rgba(234, 88, 12, 0.15); color: var(--c-param); }
.body { font-size: 0.92em; }
.body.new { color: var(--c-param); font-weight: 700; }
.small { font-size: 0.78em; color: var(--c-muted); }
.out { font-size: 0.82em; font-weight: 700; color: var(--c-data); }
.arrow { align-self: center; color: var(--c-muted); font-size: 1.05em; }
.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.4em;
}
.stat {
  border: 1px solid var(--c-line);
  border-radius: 0.42em;
  padding: 0.3em 0.45em;
  opacity: 0.35;
  transition: opacity 0.2s, border-color 0.2s, background 0.2s;
}
.stat.on { opacity: 0.85; }
.stat.active { opacity: 1; border-color: var(--c-param); background: rgba(234, 88, 12, 0.06); }
.k { font-size: 0.74em; color: var(--c-muted); }
.v { font-size: 1.15em; font-weight: 700; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.v.ok { color: var(--c-ok); }
.note {
  border-left: 3px solid var(--c-data);
  background: rgba(8, 145, 178, 0.07);
  padding: 0.35em 0.6em;
  line-height: 1.3;
}
</style>
