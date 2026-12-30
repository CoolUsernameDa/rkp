---
theme: default
title: 3.2 PyTorch - тензоры, цикл обучения, сохранение модели
info: |
  Тема 3.2. PyTorch: тензоры, автодифференцирование, модель nn.Module,
  данные и DataLoader, цикл обучения, сохранение весов и предобученная MobileNetV2.
colorSchema: light
fonts:
  sans: Golos Text
  mono: JetBrains Mono
transition: fade
mdc: true
routerMode: hash
layout: cover
---

# 3.2. PyTorch: тензоры, цикл обучения, сохранение модели

Как программа учится узнавать, кто на фотографии

---
layout: center
class: text-center
---

# Кто на фотографии?

<Answer solo />

Кошка, курица или собака

---
layout: default
---

# Почему не написать правило

Обычная программа работает по правилам, которые задал программист.

<v-clicks>

- «Есть уши и хвост»: подходит и кошке, и собаке.
- Кошка свернулась клубком: ушей и лап не видно.
- Свет, ракурс и фон каждый раз меняют числа в пикселях.

</v-clicks>

<div v-click class="sum">Поэтому правило подбирается по примерам: программе показывают много подписанных фото. Такую программу называют <b>моделью</b>, здесь это нейросеть.</div>

---
clicks: 1
---

# Ответ модели

<Answer :step="$clicks" />

<div v-click="1" class="big">Модель даёт оценку каждому варианту</div>

---
layout: default
---

# План на сегодня

<div class="row4"><div v-click><h3>1. Числа</h3><p>как фото хранится в программе</p></div><div v-click><h3>2. Модель</h3><p>как из чисел получается ответ</p></div><div v-click><h3>3. Обучение</h3><p>как модель исправляет ошибки</p></div><div v-click><h3>4. PyTorch</h3><p>как это записать и сохранить</p></div></div>

<div v-click class="sum">Начинаем с первого вопроса: что программа видит вместо фотографии?</div>

---
clicks: 2
stage: 0
---

# Фото состоит из пикселей

<Pixels :step="$clicks" />

<div v-click="2" class="big">Пиксель задаётся числами: 0 тёмный, 255 яркий</div>

---
clicks: 3
stage: 0
---

# У цветного фото три таблицы чисел

<Pixels rgb :step="$clicks" />

<div v-click="3" class="big">Один пиксель: три числа</div>

---
stage: 0
---

# Тензор: числа, уложенные по осям

<div class="row4">
  <div v-click><Sheets /><p>число</p></div>
  <div v-click><Sheets :cols="5" /><p>строка</p></div>
  <div v-click><Sheets :rows="5" :cols="5" /><p>таблица</p></div>
  <div v-click><Sheets :rows="5" :cols="5" :depth="3" /><p>цветное фото</p></div>
</div>

<div v-click class="big">В PyTorch все они называются тензорами</div>

---
layout: default
stage: 0
---

# Формы: фото и батч

Размеры тензора по осям называют **формой**. Модель получает сразу несколько фото: это **батч**.

<div class="row4"><div><Sheets :rows="5" :cols="5" :depth="3" /><p>одно фото<br><code>(3, 224, 224)</code></p></div><div v-click><div style="display:flex;gap:1rem"><Sheets :rows="4" :cols="4" :depth="3" /><Sheets :rows="4" :cols="4" :depth="3" /><Sheets :rows="4" :cols="4" :depth="3" /></div><p>батч из 16 фото<br><code>(16, 3, 224, 224)</code></p></div></div>

<div v-click class="sum">Цвета, высота, ширина. В батче первой идёт ось с номером фото.</div>

---
clicks: 5
stage: 1
---

# От тензора к ответу

Фото это 150 528 чисел, а нужны три оценки. Сеть идёт к ним по шагам. На каждом шаге числа описывают всё более крупные детали.

<Pipeline :step="$clicks" />

<div v-click="5" class="sum">Каждое число на следующем шаге вычисляют нейроны. Разберём последний переход: из признаков в оценку.</div>

---
layout: default
stage: 1
---

# Признаки: что подать на вход

**Признак** это число, описывающее объект. У настоящей сети их 1280 и названий у них нет. В примере три понятных признака от 0 до 1.

| фото | острые уши | перья | длинная морда |
|---|---|---|---|
| кошка | **0.9** | **0** | **0.2** |
| курица | 0 | 1 | 0.1 |
| собака | 0.4 | 0 | 0.9 |

<div v-click class="sum">Эти три числа заменяют 1280 признаков настоящей сети. Как из них получить оценку?</div>

---
layout: default
stage: 1
---

# Вес: насколько важен признак

Задача одного нейрона: оценить, похоже ли фото на кошку. **Вес** показывает, как признак влияет на эту оценку.

<v-clicks>

| признак | вес | смысл |
|---|---|---|
| острые уши | **+2** | сильный довод за кошку |
| перья | **−1** | довод против |
| длинная морда | **−1** | довод против |

</v-clicks>

<div v-click class="sum">Знак веса задаёт направление влияния, величина задаёт силу. Теперь соберём из весов и признаков один ответ.</div>

---
clicks: 4
stage: 1
---

# Нейрон: умножить, сложить, сдвинуть

<Neuron :step="$clicks" />

<div v-if="$clicks === 0">Три признака кошки поступают на вход.</div>
<div v-if="$clicks === 1">Синяя связь: вес положительный, оранжевая: отрицательный.</div>
<div v-if="$clicks === 2">0.9 · 2 + 0 · (−1) + 0.2 · (−1) = <b>1.6</b></div>
<div v-if="$clicks === 3">1.6 + 0.5 = <b>2.1</b>. Добавленное число называется <b>смещением</b>.</div>
<div v-if="$clicks === 4">Результат проходит через <b>активацию</b> ReLU и остаётся равным 2.1.</div>

<div class="sum">Нейрон принимает несколько чисел и выдаёт одно. Разберём две его части: сумму и активацию.</div>

---
layout: default
stage: 1
class: dense
---

# Нейрон в обозначениях

<div style="font-size:.8em">

| знак | что это | у нейрона «кошка» |
|---|---|---|
| `x₁, x₂, x₃` | входы: признаки фото | 0.9, 0, 0.2 |
| `w₁, w₂, w₃` | веса: по одному на вход | 2, −1, −1 |
| `b` | смещение: добавка к сумме | 0.5 |
| `z` | взвешенная сумма | 2.1 |
| `a` | выход после активации | 2.1 |

</div>


<div v-click class="big">

`z = w₁·x₁ + w₂·x₂ + w₃·x₃ + b`, затем активация `a = ReLU(z)`

</div>

<div v-click class="sum">Входы меняются с каждым фото. Веса и смещение принадлежат модели, вместе это её <b>параметры</b>.</div>

---
layout: default
stage: 1
---

# Сумма нейрона это линейная функция

При одном входе нейрон без активации считает `z = w·x + b`. Вес задаёт наклон, смещение сдвигает прямую.

<Line />

<div class="sum">

С тремя входами формула та же. После суммы нейрон применяет ещё одну функцию. Зачем?

</div>

---
layout: default
stage: 1
---

# Почему одной линейной функции мало

Два нейрона подряд без активации: `z₁ = 2x + 1`, затем `z₂ = 3·z₁ + 4`.

<ReluComposePlot :step="$clicks" />

<div v-click="1">

`z₂ = 3(2x + 1) + 4 = 6x + 7`: снова прямая.

</div>

<div v-click="3" class="sum">

Нужна функция с изломом между нейронами. Самая распространённая: **ReLU**.

</div>

---
layout: default
stage: 1
---

# ReLU: отрицательное превращается в ноль

`ReLU(z)` равен `z`, если `z` больше нуля, и нулю в остальных случаях.

<ReluPlot />

<div class="sum">

ReLU это активация: правило, которое применяют к сумме. Она и даёт нужный излом.

</div>

---
layout: default
stage: 1
---

# Тот же нейрон, другие фото

Возьмём нейрон «кошка» и таблицу признаков. Веса и смещение остаются прежними, меняются только признаки.

| фото | взвешенная сумма + смещение | после ReLU |
|---|---|---|
| кошка | 1.6 + 0.5 = 2.1 | **2.1** |
| курица | −1.1 + 0.5 = −0.6 | <span v-click>**0**</span> |
| собака | −0.1 + 0.5 = 0.4 | <span v-click>**0.4**</span> |

<div v-click class="sum">Чем больше выход, тем сильнее фото похоже на то, что ищет нейрон.</div>

---
layout: default
stage: 1
---

# Проверьте сами

<Neuron play />

<div class="sum">Задание: подберите веса так, чтобы нейрон сильнее всего отвечал на курицу. Один нейрон ищет один класс, а классов три.</div>

---
clicks: 3
stage: 1
---

# Слой: несколько нейронов на одних входах

У каждого класса свой нейрон со своими весами. Вместе они образуют **слой**. Пример: фото кошки.

<Net :layers="[3, 3]" :on="$clicks - 1" :vals="[[0.9, 0, 0.2], [2.1, -0.9, 0.4]]" :w="[[2, -1, -1], [-1, 2, 0], [0, -1, 2]]" :inputs="['уши', 'перья', 'морда']" :out="['кошка', 'курица', 'собака']" />

<div style="font-size:.85rem">Веса и смещения: кошка [2, −1, −1], 0.5; курица [−1, 2, 0], 0; собака [0, −1, 2], 0.</div>

<div class="sum">Выходной слой даёт три оценки без ReLU. Их называют <b>логиты</b>.</div>

---
clicks: 3
stage: 1
---

# Softmax: из оценок в проценты

Оценки 2.1, −0.9 и 0.4 трудно читать: есть отрицательные, сумма не равна 100%.

<Softmax :step="$clicks" />

<div v-click="3" class="sum">

Формула трёх шагов: $p_k=e^{z_k}/\sum_j e^{z_j}$, где $e\approx 2.718$. Наши веса заданы вручную и дают 81%, обученная модель в начале лекции дала 99.6%.

</div>

---
layout: default
stage: 1
---

# Сеть: слои друг за другом

Выходы одного слоя становятся входами следующего. Промежуточный слой называют **скрытым**. Значения в нём и на выходе здесь для иллюстрации.

<Net :layers="[3, 4, 3]" :vals="[[0.9, 0, 0.2], [0.7, 0, 0.5, 1.1], [1.8, -0.6, 0.3]]" :inputs="['уши', 'перья', 'морда']" :out="['кошка', 'курица', 'собака']" />

<div class="sum">Скрытый слой составляет из простых признаков новые, выходной по ним даёт оценки. Вычисление от входа к выходу называется <b>прямым проходом</b>.</div>

---
clicks: 3
stage: 1
---

# Откуда берутся признаки

Тот же нейрон можно приложить к кусочку фото 3×3: входами `x` будут яркости пикселей.

<Patch :step="$clicks" />

<div v-click="3" class="sum">Нейрон с такими весами находит вертикальную границу. Его прикладывают ко всему фото, а следующие слои собирают из границ части и признаки.</div>

---
layout: default
stage: 1
---

# Остановка: нейрон, слой, сеть

1. Нейрон: взвешенная сумма, смещение, активация.
2. Слой: несколько нейронов на одних входах.
3. Сеть: слои друг за другом.

Признаки [0, 1, 0], веса [2, −1, −1], смещение 0.5. Что выдаст нейрон после ReLU?

<div v-click>

**0**, потому что сумма равна −0.5.

</div>

<div v-click class="sum">Softmax превращает оценки в доли. Веса в примерах заданы вручную: откуда их берёт настоящая сеть?</div>

---
layout: default
stage: 2
---

# До обучения веса случайные

Фото кошки, те же признаки, но веса пока не подобраны.

| класс | оценка | доля |
|---|---|---|
| кошка | 0.2 | 18% |
| курица | 0.1 | 16% |
| собака | 1.5 | **66%** |

<div v-click class="big">Модель отвечает «собака»</div>

<div v-click class="sum">Чтобы исправить веса, нужно измерить, насколько ответ плох.</div>

---
layout: default
stage: 2
class: dense
---

# Ошибка это одно число

**Функция потерь** (loss) берёт долю правильного класса $p$: $\;L=-\ln p$

$\ln$ это натуральный логарифм. Важно поведение: при $p$ около 1 штраф около 0, при $p$ около 0 штраф большой.

<LossPlot />

<div v-click class="sum">Уверенный верный ответ даёт маленький loss. Обучение уменьшает это число.</div>

---
layout: default
stage: 2
class: dense
---

# Средняя ошибка

Одного фото мало: веса должны подходить всем. Считают среднее по $N$ примерам.

$$L_{\text{ср}}=\frac{1}{N}\sum_{i=1}^{N}L_i$$

| фото | доля верного класса | $L_i$ |
|---|---|---|
| кошка | 0.81 | 0.21 |
| курица | 0.70 | 0.36 |
| собака | 0.18 | 1.71 |

<div v-click="1" class="big">

$L_{\text{ср}}=(0.21+0.36+1.71)/3=0.76$

</div>

<div v-click="2" class="sum">Цель обучения: подобрать веса, при которых средняя ошибка мала.</div>

---
layout: default
stage: 2
---

# Подвигайте веса кошки

<Scores :truth="0" />

<div class="sum">Найдите веса, при которых ошибка меньше 0.15. Почему вес «перья» ничего не меняет? Ручной подбор трёх весов возможен, а тысяч весов уже нет.</div>

---
layout: default
stage: 2
---

# Куда менять вес

Считать $-\ln p$ вместе с softmax долго, поэтому принцип разберём на квадрате разности и одном весе: вход `x = 1`, нужный выход 2, ошибка `(z − 2)²`, где `z = w·x`.

| вес `w` | выход `z` | ошибка |
|---|---|---|
| 0.5 | 0.5 | 2.25 |
| <span v-click="1">0.6</span> | <span v-click="1">0.6</span> | <span v-click="1">1.96</span> |
| <span v-click="2">0.4</span> | <span v-click="2">0.4</span> | <span v-click="2">2.56</span> |

<div v-click="3" class="sum">При увеличении веса ошибка падает, при уменьшении растёт. Это направление вычисляет производная.</div>

---
layout: default
stage: 2
class: dense
---

# Производная: куда и насколько круто

**Производная** $\frac{dL}{dw}$ показывает, насколько изменится ошибка при малом изменении веса.

$$\frac{dL}{dw}\approx\frac{L(0.51)-L(0.50)}{0.01}=\frac{2.22-2.25}{0.01}\approx-3$$

<div v-click="1">

Точная формула для $L=(wx-2)^2$:

$$\frac{dL}{dw}=2(wx-2)\cdot x=2\cdot(0.5-2)\cdot 1=-3$$

</div>

<div v-click="2" class="sum">Минус: вес надо увеличить. Число 3: ошибка здесь меняется втрое быстрее веса.</div>

---
layout: default
stage: 2
---

# Шаг против производной

Вес сдвигают против производной, то есть вниз по ошибке. Число `lr` (learning rate) задаёт размер шага.

<div class="big">

$w_{new}=w-lr\cdot\frac{dL}{dw}$

</div>

<div v-click="1" class="big">

0.5 − 0.1 · (−3) = **0.8**

</div>

<div v-click="2" class="sum">Ошибка уменьшилась с 2.25 до 1.44. Один шаг не доводит вес до цели.</div>

---
clicks: 3
stage: 2
---

# Шаг за шагом

<Hill :step="$clicks" />

<div class="sum">Каждый шаг: посчитать производную заново и сдвинуть вес. Ближе к минимуму склон положе и шаги короче.</div>

---
layout: default
stage: 2
---

# Размер шага

Старт тот же: `w = 0.5`, производная −3, ошибка 2.25.

| `lr` | новый вес | ошибка | что произошло |
|---|---|---|---|
| 0.1 | 0.8 | 1.44 | движение к цели |
| <span v-click="1">0.5</span> | <span v-click="1">2.0</span> | <span v-click="1">0</span> | <span v-click="1">точное попадание в этом примере</span> |
| <span v-click="2">1.1</span> | <span v-click="2">3.8</span> | <span v-click="2">3.24</span> | <span v-click="2">перескок, стало хуже</span> |

<div v-click="3" class="sum">Маленький шаг учит медленно, слишком большой уводит от минимума.</div>

---
layout: default
stage: 2
class: dense
---

# Градиент: производные по всем весам

Вернёмся к нейрону «кошка». Производную по одному весу при неизменных остальных называют **частной**, все вместе это **градиент** $\nabla L$.

Для softmax и loss $-\ln p$: $\;\frac{\partial L}{\partial w_i}=(p-1)\cdot x_i,\quad\frac{\partial L}{\partial b}=p-1\quad$ (фото кошки, $p=0.81$)

| параметр | расчёт | производная |
|---|---|---|
| $w_1$, уши | −0.19 · 0.9 | <span v-click="1">**−0.17**</span> |
| $w_2$, перья | −0.19 · 0 | <span v-click="1">0</span> |
| $w_3$, морда | −0.19 · 0.2 | <span v-click="1">−0.04</span> |
| $b$ | −0.19 | <span v-click="1">−0.19</span> |

<div v-click="2" class="sum">Признак, равный нулю, не влиял на ответ, поэтому его вес сейчас не меняется.</div>

---
layout: default
stage: 2
class: dense
---

# Шаг нейрона «кошка»

Каждый параметр сдвигают по своей производной. Для наглядности берём крупный шаг $lr=1,$ веса других нейронов не меняем.

| параметр | было | стало |
|---|---|---|
| $w_1$ | 2 | <span v-click="1">**2.17**</span> |
| $w_2$ | −1 | <span v-click="1">−1</span> |
| $w_3$ | −1 | <span v-click="1">−0.96</span> |
| $b$ | 0.5 | <span v-click="1">0.69</span> |

<div v-click="2" class="big">

доля «кошка»: 0.81 → **0.86**, ошибка: 0.21 → **0.15**

</div>

<div v-click="3" class="sum">

Вычислить градиент и сдвинуть параметры против него: это и есть **градиентный спуск**.

</div>

---
clicks: 4
stage: 2
---

# Обучение это повторяющийся круг

Один круг на нейроне «кошка». У всей модели делается то же самое для всех параметров сразу.

<Cycle :step="$clicks" />

---
clicks: 3
stage: 2
---

# Батч и эпоха

Один шаг делают по средней ошибке **батча** из 16 фото. **Эпоха** это проход по всем 1200 фото.

<Batches :step="$clicks" />

<div class="sum">1200 ÷ 16 = 75 шагов за одну эпоху.</div>

---
layout: default
stage: 2
---

# Проверка на других фото

Ещё 300 фото в обучении не участвуют. На них проверяют, узнаёт ли модель новое.

<OverfitPlot />

<div v-click class="sum">

Ошибка на обучении падает, а на проверке растёт: модель запоминает примеры. Это называется **переобучением**.

</div>

---
layout: default
stage: 2
---

# Остановка: как модель учится

1. Softmax даёт доли, loss измеряет ошибку.
2. Градиент состоит из производных, градиентный спуск меняет веса против него.
3. Батч даёт один шаг, эпоха проходит все фото.

Производная по весу равна +4, `lr = 0.1`, вес 1.0. Каким станет вес?

<div v-click>

**0.6**: 1.0 − 0.1 · 4.

</div>

<div v-click class="sum">Всё это посчитано вручную. Как поручить расчёт PyTorch?</div>

---
layout: center
class: text-center
stage: 3
---

# Часть 2. PyTorch

Всё посчитанное вручную теперь записывается в коде.

<div class="big">Начинаем с данных: фото → тензор → батч</div>

---
stage: 3
---

# Фото превращается в тензор

`Resize` приводит фото к размеру 224×224, `ToTensor` переводит числа 0…255 в диапазон 0…1.

```python {1-3|4-7|8-9|all}
from PIL import Image
from torchvision import transforms
img = Image.open("public/cat.jpg").convert("RGB")
to_tensor = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])
x = to_tensor(img)
print(x.shape)
```

<div v-click>

```text
torch.Size([3, 224, 224])
```

</div>

<div v-click>3 цвета, 224 строки, 224 столбца</div>

---
stage: 3
---

# Модель принимает пачку фото

Пачка называется **батч**. `unsqueeze(0)` добавляет ось для номера фото.

```python
x = x.unsqueeze(0)
print(x.shape)
```

<div v-click>

```text
torch.Size([1, 3, 224, 224])
```

</div>

<div v-click class="big">Какая форма у батча из 16 фото?</div>

<div v-click class="big"><code>(16, 3, 224, 224)</code></div>

---
layout: default
stage: 3
---

# Нейрон «кошка» на тензорах

Признаки и веса это тензоры. `@` перемножает пары чисел и складывает.
```python
import torch
x = torch.tensor([0.9, 0.0, 0.2])
w = torch.tensor([2.0, -1.0, -1.0])
b = 0.5
z = w @ x + b
print(torch.relu(z))
```
<div v-click>

```text
tensor(2.1000)
```

</div>

<div class="big">

Тот же расчёт: $z=\sum_i w_i x_i+b$, затем ReLU

</div>

---
layout: default
stage: 3
---

# Softmax и ошибка в коде

`CrossEntropyLoss` сама делает softmax и считает $-\ln p$. Ей подают логиты и номер класса.
```python
from torch import nn
logits = torch.tensor([[2.1, -0.9, 0.4]])
target = torch.tensor([0])          # 0 это кошка
print(logits.softmax(dim=1))
print(nn.CrossEntropyLoss()(logits, target))
```
<div v-click>

```text
tensor([[0.8114, 0.0404, 0.1482]])
tensor(0.2090)
```

</div>

<div v-click class="sum">

Те же 81% и ошибка 0.21

</div>

---
layout: default
stage: 3
---

# backward считает производную

`requires_grad=True` просит запоминать действия с `w`. `backward()` проходит по ним назад.
```python
w = torch.tensor(0.5, requires_grad=True)
loss = (w * 1 - 2) ** 2
loss.backward()
print(w.grad)
```
<div v-click>

```text
tensor(-3.)
```

</div>

<div v-click class="sum">

Это $\frac{dL}{dw}=2(wx-2)\cdot x=-3$ из расчёта вручную

</div>

---
layout: default
clicks: 2
stage: 3
---

# Вычислительный граф строится на лету

Прямой проход сохраняет историю операций. `backward()` идёт по ним назад и считает производные.

<AutogradGraph :step="$clicks" />

---
layout: default
stage: 3
---

# Шаг градиентного спуска в коде

`no_grad()` отключает запоминание, пока меняется сам вес.
```python
with torch.no_grad():
    w -= 0.1 * w.grad
w.grad = None          # стереть старый градиент
```

<div class="big">

$w_{new}=0.5-0.1\cdot(-3)=0.8$

</div>


<div v-click class="sum">

Без очистки следующий `backward()` прибавит новый градиент к старому. При обучении модели это делает `zero_grad()`

</div>

---
layout: default
stage: 3
---

# Слой: nn.Linear

`nn.Linear(3, 3)` это слой из трёх нейронов. Веса и смещения он создаёт сам, случайными.
```python
layer = nn.Linear(3, 3)
print(layer.weight.shape, layer.bias.shape)
```
<div v-click>

```text
torch.Size([3, 3]) torch.Size([3])
```

</div>
<div class="row4"><div><Sheets :rows="3" :cols="3" /><p>9 весов</p></div><div><Sheets :rows="3" /><p>3 смещения</p></div></div>

---
layout: default
stage: 3
---

# Сеть: nn.Module

Слои объявляют в `__init__`, порядок вычислений описывают в `forward`.
```python {3-6|7-8|all}
class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.hidden = nn.Linear(3, 4)
        self.out = nn.Linear(4, 3)

    def forward(self, x):
        return self.out(torch.relu(self.hidden(x)))
```

<div v-click class="sum">

Это сеть 3 → 4 → 3 из первой части, 31 параметр. Готовые сети в PyTorch устроены так же: это классы `nn.Module`.

</div>

---
layout: default
stage: 3
---

# Готовая сеть: MobileNetV2

Путь «пиксели → детали → части → 1280 признаков» уже обучен на большом наборе фото.
<Freeze />

<div v-click class="sum">

Обучить нужно только голову: 1280 · 3 + 3 = 3843 параметра

</div>

---
layout: default
stage: 3
---

# Загружаем сеть

`torchvision.models` хранит готовые сети. `weights` выбирает обученные веса.
```python
from torchvision import models
model = models.mobilenet_v2(
    weights=models.MobileNet_V2_Weights.DEFAULT)
print(model.classifier)
```
<div v-click>

```text
Sequential(
  (0): Dropout(p=0.2, inplace=False)
  (1): Linear(in_features=1280, out_features=1000, bias=True)
)
```

</div>

<div v-click class="big">

Внизу 1000 классов. Нужно 3.

</div>

---
layout: default
stage: 3
---

# Меняем голову

`Linear(1280, 3)` получает 1280 чисел и выдаёт 3. `Dropout` при обучении случайно скрывает часть чисел.
```python
from torch import nn
model.classifier = nn.Sequential(
    nn.Dropout(0.3),
    nn.Linear(1280, 3),
)
```

---
layout: default
stage: 3
---

# Замораживаем основу

`requires_grad = False` запрещает менять параметр при обучении.
```python
for p in model.features.parameters():
    p.requires_grad = False
```
<div v-click class="sum">

Часть слоёв основы обновляет свои статистики даже без градиента. При обучении это отключают вызовом `model.features.eval()`.

</div>

---
layout: default
stage: 3
---

# Данные лежат в папках

```text
dataset/
  train/  cat/ chicken/ dog/     1200 фото
  val/    cat/ chicken/ dog/      300 фото
```

<div class="big">

Имя папки это правильный ответ

</div>


<div v-click class="big">

train для обучения, val для проверки

</div>

---
layout: default
stage: 3
---

# Числа, к которым привыкла сеть

К `Resize` и `ToTensor` добавляется `Normalize`: он вычитает среднее и делит на разброс. Значения взяты из данных, на которых обучалась сеть.
```python
tf = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225]),
])
```

---
layout: default
stage: 3
---

# ImageFolder читает папки

`ImageFolder` выдаёт пару: фото после `tf` и номер класса.
```python
from torchvision import datasets
train_ds = datasets.ImageFolder("dataset/train", transform=tf)
val_ds = datasets.ImageFolder("dataset/val", transform=tf)
print(train_ds.classes)
```
<div v-click>

```text
['cat', 'chicken', 'dog']
```

</div>

<div v-click class="big">

Номера идут по алфавиту: 0, 1, 2

</div>

---
layout: default
stage: 3
---

# DataLoader собирает батчи

`batch_size` задаёт размер пачки, `shuffle` перемешивает фото.
```python
from torch.utils.data import DataLoader
train_dl = DataLoader(train_ds, batch_size=16, shuffle=True)
val_dl = DataLoader(val_ds, batch_size=16)
xb, yb = next(iter(train_dl))
print(xb.shape, yb.shape)
```
<div v-click>

```text
torch.Size([16, 3, 224, 224]) torch.Size([16])
```

</div>

---
layout: default
stage: 3
---

# Остановка: модель и данные

1. MobileNetV2 даёт признаки, новая голова даёт 3 оценки.
2. Имя папки задаёт класс.
3. `DataLoader` выдаёт батчи.

Какая форма у выхода модели для батча из 16 фото?

<div v-click class="sum">

`(16, 3)`: по три оценки на каждое фото

</div>

---
layout: default
stage: 3
---

# Три инструмента обучения

| в первой части | в PyTorch |
|---|---|
| прямой проход | `model(xb)` |
| средняя ошибка | `CrossEntropyLoss` |
| градиент | `loss.backward()` |
| шаг против градиента | `optimizer.step()` |
```python
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.classifier.parameters(), lr=1e-3)
```

<div v-click class="sum">

`Adam` это градиентный спуск, который сам подстраивает размер шага

</div>

---
layout: default
stage: 3
---

# Один шаг обучения

```python {1|2|3|4|5|all}
optimizer.zero_grad()            # стереть старый градиент
logits = model(xb)               # прямой проход
loss = criterion(logits, yb)     # средняя ошибка батча
loss.backward()                  # градиент
optimizer.step()                 # новые веса
```

<div class="sum">

`backward()` считает градиенты, веса меняет только `optimizer.step()`

</div>

---
layout: default
stage: 3
---

# Цикл обучения

```python {1-4|5-10|11|all}
for epoch in range(5):
    model.train()
    model.features.eval()        # основа не меняется
    total = 0
    for xb, yb in train_dl:
        optimizer.zero_grad()
        loss = criterion(model(xb), yb)
        loss.backward()
        optimizer.step()
        total += loss.item()
    print(epoch, total / len(train_dl))
```

<div v-click class="sum">

Печатается средняя ошибка за эпоху, она должна уменьшаться

</div>

---
layout: default
stage: 3
---

# Проверка на новых фото

`eval()` включает режим проверки, `no_grad()` отключает расчёт градиентов.
```python
def accuracy(model, dl):
    model.eval()
    correct = 0
    with torch.no_grad():
        for xb, yb in dl:
            pred = model(xb).argmax(dim=1)
            correct += (pred == yb).sum().item()
    return correct / len(dl.dataset)
```

<div v-click class="big">

Доля верных ответов называется accuracy

</div>

---
layout: default
stage: 3
---

# Реальный прогон: как падает ошибка

Маленькая учебная сеть `4 → 8 → 3` на 120 числовых примерах (60 на проверке). 20 эпох, `Adam`, `lr=0.01`, `batch_size=16`, seed 42.

<LossCurve />

<div v-click class="sum">

Минимум ошибки на проверке — на 9-й эпохе. Дальше она растёт, а ошибка на обучении продолжает падать: модель подстраивается под примеры.

</div>

---
layout: default
stage: 3
---

# Сохраняем лучшие веса

`state_dict()` это словарь «имя параметра: числа». Файл переписывают, когда результат на проверке улучшился.
```python
best = 0                    # один раз, до цикла

# в конце каждой эпохи, внутри цикла
acc = accuracy(model, val_dl)
if acc > best:
    best = acc
    torch.save(model.state_dict(), "model.pt")
```

<div v-click class="sum">

Так в файле остаются веса лучшей эпохи.

</div>

---
layout: default
stage: 3
---

# Загружаем веса

Сначала та же сеть с той же головой, затем числа из файла.
```python
state = torch.load("model.pt", map_location="cpu",
                   weights_only=True)
model.load_state_dict(state)
model.eval()
```

---
layout: default
stage: 3
---

# Ответ по новому фото

```python
img = Image.open("public/cat.jpg").convert("RGB")
x = tf(img).unsqueeze(0)
model.eval()
with torch.no_grad():
    probs = model(x).softmax(dim=1)
print(probs.round(decimals=4))
print(train_ds.classes[probs.argmax().item()])
```
<div v-click>

```text
tensor([[0.9956, 0.0034, 0.0010]])
cat
```

</div>

<div v-click class="big">

Те же 99.6% кошки, что и в начале лекции

</div>

---
layout: default
---

# Найдите ошибку

В цикле обучения спрятались три ошибки.

```python
model.eval()
for xb, yb in train_dl:
    logits = model(xb)
    loss = criterion(torch.softmax(logits, dim=1), yb)
    loss.backward()
    optimizer.step()
```

<div class="sum">

Подсказка: режим модели, обнуление градиентов и то, что ожидает `CrossEntropyLoss`.

</div>

---
layout: default
---

# Разбор

1. `model.eval()` на обучении. Нужен `model.train()`.
2. Нет `optimizer.zero_grad()`. Градиенты прошлых батчей копятся.
3. `softmax` до `CrossEntropyLoss`. Нужны логиты.

```python
model.train()
model.features.eval()   # основа не меняется
for xb, yb in train_dl:
    optimizer.zero_grad()
    loss = criterion(model(xb), yb)
    loss.backward()
    optimizer.step()
```

<div v-click class="sum">

Порядок `backward()` и `step()` был верным. Замороженной основе нужен `features.eval()`, иначе BatchNorm меняет статистики.

</div>

---
layout: default
---

# Конспект

| идея | код |
|---|---|
| фото это числа | `ToTensor` |
| нейроны и слои | `nn.Linear`, `ReLU` |
| ошибка | `CrossEntropyLoss` |
| градиентный спуск | `backward`, `step` |
| сохранить знания | `state_dict` |

---
layout: center
---

# Самостоятельно

Соберите сеть `4 → 6 → 3`, возьмите 120 случайных примеров с 4 признаками и 3 классами и обучите её две эпохи.

1. Сохраните `state_dict` в файл и загрузите его в новую модель с той же архитектурой.
2. Проверьте, что максимальное расхождение весов равно нулю.
3. Объясните, что изменится, если убрать `optimizer.zero_grad()` и подать в `CrossEntropyLoss` вероятности после `softmax`.

---
layout: end
---

# Вопросы
