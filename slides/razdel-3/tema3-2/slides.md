---
theme: default
title: 3.2 PyTorch - тензоры, цикл обучения, сохранение модели
info: |
  Тема 3.2. PyTorch: тензоры, автодифференцирование, модель nn.Module,
  данные и DataLoader, цикл обучения, сохранение весов и предобученная MobileNetV2.
transition: fade
mdc: true
routerMode: hash
layout: cover
---

# 3.2. PyTorch: тензоры, цикл обучения, сохранение модели

От нейрона и функции потерь до обученной модели и предобученной MobileNetV2

---
layout: default
---

# Правило для картинки не написать

Попробуйте описать словами, как отличить кошку от собаки на любом фото.
Уши, хвост, усы? На одном снимке животное спит клубком, на другом виден только силуэт.

<div class="cards c3">
  <div class="card"><h3>кошка</h3><p>усы, уши, хвост, но всё это выглядит по-разному</p></div>
  <div class="card"><h3>курица</h3><p>гребешок и перья видны не на каждом снимке</p></div>
  <div class="card"><h3>собака</h3><p>ракурс и порода дают сотни вариантов</p></div>
</div>

<div class="note">Нужна функция, которая сама подбирает параметры по размеченным примерам. Этим и занимается нейросеть.</div>

---
layout: default
---

# Картинка для компьютера - это числа

На экране мы видим кошку. Внутри программы та же картинка хранится как таблица чисел:
яркость каждого пикселя по красному, зелёному и синему каналу.

<div class="two">
<div>

<div class="pixgrid">
  <div class="pixcell" style="background:rgb(128,128,128)">128</div>
  <div class="pixcell" style="background:rgb(131,131,131)">131</div>
  <div class="pixcell" style="background:rgb(131,131,131)">131</div>
  <div class="pixcell" style="background:rgb(128,128,128)">128</div>
  <div class="pixcell" style="background:rgb(118,118,118)">118</div>
  <div class="pixcell" style="background:rgb(134,134,134)">134</div>
  <div class="pixcell" style="background:rgb(144,144,144)">144</div>
  <div class="pixcell" style="background:rgb(141,141,141)">141</div>
  <div class="pixcell" style="background:rgb(123,123,123)">123</div>
  <div class="pixcell" style="background:rgb(128,128,128)">128</div>
  <div class="pixcell" style="background:rgb(122,122,122)">122</div>
  <div class="pixcell" style="background:rgb(110,110,110)">110</div>
  <div class="pixcell" style="background:rgb(129,129,129)">129</div>
  <div class="pixcell" style="background:rgb(125,125,125)">125</div>
  <div class="pixcell" style="background:rgb(124,124,124)">124</div>
  <div class="pixcell" style="background:rgb(122,122,122)">122</div>
</div>
<div class="small muted">Фрагмент красного канала 4×4 из картинки кошки</div>

</div>
<div>

- один пиксель это три числа от 0 до 255: красный, зелёный, синий каналы
- картинка 300×300 содержит 90 000 пикселей, то есть 270 000 чисел
- для модели изображение это уже не картинка, а большой набор чисел

<div class="note">Дальше нам понадобится способ удобно хранить такие таблицы чисел. Это тензоры.</div>

</div>
</div>

---
layout: default
---

# Зачем это знать

<div class="cards c3">
  <div class="card">
    <div class="kicker">модель</div>
    <h3>PyTorch</h3>
    <p>описать сеть, обучить её и сохранить веса</p>
  </div>
  <div class="card">
    <div class="kicker">данные</div>
    <h3>картинки и признаки</h3>
    <p>привести данные к тензорам и подавать батчами</p>
  </div>
  <div class="card">
    <div class="kicker">сервис</div>
    <h3>модель за API</h3>
    <p>обученные веса загружаются там, где дежурит FastAPI в Docker</p>
  </div>
</div>

Без понимания цикла обучения модель остаётся чёрным ящиком. С ним видно, где данные, где веса и где ошибка.

---
layout: default
---

# План на сегодня

- Что такое нейросеть и как она учится
- Тензоры и автодифференцирование
- Модель из слоёв `nn.Module`
- Данные: `Dataset`, `transforms`, `DataLoader`
- Цикл обучения и проверка
- Сохранение весов и предобученная модель

<div class="note">В конце больших блоков будут короткие остановки: три главные мысли и один вопрос для проверки.</div>

---
layout: default
---

# Словарь терминов

<div class="cards c2">
  <div class="card">
    <div class="kicker">данные и модель</div>
    <p><span class="tag param">признак</span> число, которое описывает объект</p>
    <p><span class="tag param">метка</span> правильный номер класса</p>
    <p><span class="tag param">класс</span> один из вариантов ответа</p>
    <p><span class="tag param">модель</span> функция, которая по признакам выдаёт оценки классов</p>
    <p><span class="tag param">параметр</span> число внутри модели, которое меняется при обучении</p>
    <p><span class="tag data">тензор</span> таблица чисел с формой и типом</p>
  </div>
  <div class="card">
    <div class="kicker">обучение</div>
    <p><span class="tag param">нейрон</span> взвешенная сумма входов и активация</p>
    <p><span class="tag param">слой</span> несколько нейронов над одним входом</p>
    <p><span class="tag param">Linear</span> слой из взвешенных сумм без активации</p>
    <p><span class="tag param">прямой проход</span> вычисление ответа по слоям</p>
    <p><span class="tag grad">функция потерь</span> число, показывающее размер ошибки</p>
    <p><span class="tag grad">градиент</span> направление роста ошибки по параметру</p>
    <p><span class="tag ok">state_dict</span> словарь весов модели для сохранения</p>
  </div>
</div>

---
layout: default
---

# Задача классификации: пример на трёх объектах

Пусть у каждого объекта есть 4 признака. Нужно отнести его к одному из трёх классов.
Вот первые строки обучающей таблицы из сквозного примера:

| Объект | x1 | x2 | x3 | x4 | Метка класса |
|---|---|---|---|---|---|
| 1 | 0.73 | 4.30 | 0.69 | -0.16 | 1 |
| 2 | 1.06 | 1.40 | 1.65 | -0.64 | 2 |
| 3 | 0.68 | -1.55 | -0.52 | -0.55 | 0 |

<div class="cards c3">
  <div class="card"><h3>признаки x</h3><p>четыре числа, которые описывают объект</p></div>
  <div class="card"><h3>метка y</h3><p>правильный класс: одно из чисел 0, 1 или 2</p></div>
  <div class="card"><h3>обучающий набор</h3><p>120 таких строк; ещё 60 строк отложены для проверки</p></div>
</div>

---
layout: default
---

# Модель и параметры

Модель получает признаки объекта и выдаёт оценки классов. Внутри модели есть числа,
которые она использует в вычислениях. Эти числа называют параметрами.

<div class="flow">
  <div class="card"><span class="mono">x</span><br><span class="small">4 признака</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">модель</span><br><span class="small">параметры: веса и смещения</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">[оценка 0, оценка 1, оценка 2]</span><br><span class="small">по одному числу на класс</span></div>
</div>

- параметры сначала задаются случайными числами
- обучение меняет параметры так, чтобы ошибка на примерах уменьшалась
- готовая обученная модель это набор подобранных параметров и описание вычислений

<div class="note">Веса и смещения в нейроне - такие же параметры. Их значения не пишут в коде вручную.</div>

---
layout: default
---

# Нейрон: взвешенная сумма и активация

Нейрон принимает несколько чисел и возвращает одно. Сначала он умножает каждый вход на свой
вес, складывает результаты, прибавляет смещение и пропускает сумму через активацию.

<div class="formula">z = w1*x1 + w2*x2 + ... + wn*xn + b<br>a = f(z)</div>

<div class="cards c3">
  <div class="card"><h3>вес w</h3><p>насколько важен вход; обучаемое число</p></div>
  <div class="card"><h3>смещение b</h3><p>сдвигает сумму; тоже обучаемое число</p></div>
  <div class="card"><h3>активация f</h3><p>нелинейная функция; например, ReLU</p></div>
</div>

`ReLU(z)` возвращает `z`, если оно положительное, и ноль в остальных случаях.

---
layout: default
---

# Посчитаем один нейрон вручную

Пусть на вход пришли три числа: `x = [1.0, -2.0, 0.5]`.
Веса первого нейрона: `w = [0.5, -0.5, 2.0]`, смещение `b = 0.1`.

<div class="two">
<div>

<div class="card">
<h3>Шаг 1: умножаем и складываем</h3>
<div class="out">0.5 * 1.0 &nbsp; &nbsp; &nbsp; &nbsp;= 0.5<br>(-0.5) * (-2.0) = 1.0<br>2.0 * 0.5 &nbsp; &nbsp; = 1.0<br>сумма &nbsp; &nbsp; &nbsp; &nbsp;= 2.5</div>
</div>

</div>
<div>

<div class="card">
<h3>Шаг 2: смещение и активация</h3>
<div class="out">z = 2.5 + 0.1 = 2.6<br>ReLU(2.6) = 2.6</div>
<p>Отрицательное число ReLU превращает в ноль.</p>
</div>

</div>
</div>

<div class="note">Второй нейрон того же слоя с весами <span class="mono">[-1.0, 0.25, 0.0]</span> и смещением <span class="mono">-0.2</span> даёт <span class="mono">z = -1.7</span>, а после ReLU получается <span class="mono">0</span>. Слой из двух нейронов вернул <span class="mono">[2.6, 0.0]</span>.</div>

---
layout: default
---

# Линейная функция: y = w*x + b

Слово «линейная» значит, что график функции - прямая. Параметр `w` задаёт наклон,
`b` сдвигает прямую вверх или вниз.

<div class="two">
<div>

| x | -2 | -1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| y = 2x + 1 | -3 | -1 | 1 | 3 | 5 |

Значения для `w = 2`, `b = 1`: каждому x соответствует ровно одно y.

</div>
<div>

<LinearPlot />

</div>
</div>

Для нескольких входов: `z = w1*x1 + ... + wn*xn + b` - та же взвешенная сумма без активации.
Шаг `x` на 1 меняет `z` на `w`.

---
layout: default
---

# Linear: линейный слой

Несколько нейронов без активации, поставленных рядом, образуют линейный слой.
В PyTorch он называется `nn.Linear`.

<div class="flow">
  <div class="card"><span class="mono">x: 4 числа</span><br><span class="small">один объект</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">Linear(4, 8)</span><br><span class="small">8 взвешенных сумм</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">8 чисел</span><br><span class="small">по одному на выход</span></div>
</div>

<div class="cards c3">
  <div class="card"><h3>4 входа, 8 выходов</h3><p>каждый выход - своя взвешенная сумма всех 4 входов плюс смещение</p></div>
  <div class="card"><h3>веса и смещение</h3><p>матрица W формы (8, 4) и вектор b длины 8; слой хранит их сам</p></div>
  <div class="card"><h3>без активации</h3><p>Linear только умножает и складывает; ReLU ставится после него отдельно</p></div>
</div>

Для батча из 16 объектов вход имеет форму `(16, 4)`, а выход `(16, 8)`.
Запись `Linear(4, 8)` читается просто: 4 числа на входе, 8 чисел на выходе.

<div class="note">Название Linear говорит само за себя: без ReLU слой даёт только прямые зависимости.</div>

---
layout: default
---

# Зачем нужна нелинейность

`Linear` не содержит активации, поэтому два таких слоя подряд дают снова линейное преобразование.
Сколько бы слоёв ни стояло, без активации сеть умеет только прямую зависимость.

<div class="cards c2">
  <div class="card">
    <h3>Два Linear подряд</h3>
    <p>y = 2x + 1, затем z = 3y + 4. Получается z = 6x + 7: та же прямая.</p>
  </div>
  <div class="card">
    <h3>Linear, ReLU, Linear</h3>
    <p>При x = -1 внутреннее y равно -1, ReLU даёт 0, а z = 4. При x = 2 получаем z = 19. Зависимость сломалась на пороге.</p>
  </div>
</div>

`ReLU(z)` возвращает `z`, если оно положительное, и ноль в остальных случаях.
Именно изломы активаций позволяют сети собирать сложные зависимости.

---
layout: default
clicks: 3
---

# Слой и сеть: от признаков к оценкам

Один нейрон выдаёт одно число. Слой считает несколько нейронов над одним и тем же входом.

<NeuronFlow :step="$clicks" />

---
layout: default
---

# Прямой проход: от входа к логитам

Прямой проход - это вычисление ответа без изменения весов. Данные идут от входа к выходу
через все слои по очереди.

<div class="flow">
  <div class="card"><span class="mono">x (N, 4)</span><br><span class="small">вход</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">Linear(4, 8), ReLU</span><br><span class="small">линейный слой и активация</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">Linear(8, 3)</span><br><span class="small">логиты</span></div>
</div>

На выходе получаются **логиты** формы `(N, 3)`: по три сырые оценки на каждый объект батча.
Логит - это ещё не вероятность, а просто число, которое может быть любым.

Веса во время прямого прохода не меняются.

---
layout: default
---

# Остановка: что мы уже знаем о нейросети

<div class="cards c3">
  <div class="card">
    <div class="kicker">нейрон</div>
    <h3>сумма и активация</h3>
    <p>умножает входы на веса, складывает, добавляет смещение и применяет ReLU</p>
  </div>
  <div class="card">
    <div class="kicker">слой и сеть</div>
    <h3>несколько нейронов</h3>
    <p>слой считает несколько нейронов над одним входом; слои идут друг за другом</p>
  </div>
  <div class="card">
    <div class="kicker">прямой проход</div>
    <h3>ответ без обучения</h3>
    <p>данные проходят через слои и дают логиты: по одному числу на класс</p>
  </div>
</div>

<v-click>

<div class="note">Вопрос для проверки: что вернёт ReLU(-1.7)? <b>Ответ: 0.</b> Отрицательная сумма обрезается активацией.</div>

</v-click>

---
layout: default
---

# Логиты, softmax и argmax

Вот две строки логитов из примера. Сначала сеть выдаёт сырые оценки, потом их превращают
в вероятности и выбирают класс.

| Логиты | Вероятности после softmax | argmax |
|---|---|---|
| `[2.0, 1.0, 0.0]` | `[0.665, 0.245, 0.090]` | 0 |
| `[0.1, 2.5, 0.2]` | `[0.076, 0.840, 0.084]` | 1 |

- **логит** - сырая оценка класса; она может быть любого знака и размера
- **softmax** превращает оценки в вероятности: больше оценка, больше вероятность, сумма по строке равна 1.00
- **argmax** возвращает номер самой большой оценки: в первой строке 0, во второй 1

<div class="note">Сумма вероятностей в каждой строке равна 1. В PyTorch функция потерь для классификации принимает логиты напрямую: softmax внутри уже учтён.</div>

---
layout: default
---

# Ошибка модели: функция потерь

Функция потерь - это правило, по которому ответ модели превращается в одно число-штраф.
Для классификации удобно брать штраф по вероятности правильного класса.

| Вероятность правильного класса p | Штраф -ln(p) |
|---|---|
| 0.90 | 0.105 |
| 0.20 | 1.609 |
| 0.01 | 4.605 |

Чем меньше вероятность правильного класса, тем больше штраф. Уверенная ошибка наказывается сильнее всего.
Для двух строк с прошлого слайда средний штраф равен 0.2912.

<div class="note">Модель учится уменьшать средний штраф по батчу. Чем меньше loss, тем лучше предсказания на примерах.</div>

---
layout: default
---

# Обучение как спуск по ошибке

Градиент показывает, как изменится ошибка при малом сдвиге веса.
Двигаться нужно в противоположную сторону, уменьшая ошибку.

<div class="formula">w_new = w - lr * dLoss/dw</div>

В сквозном примере при `w = 0.5` и `b = 0` градиенты равны `-3` и `-3`.
При `lr = 0.1` новые значения такие: `w = 0.5 - 0.1 * (-3) = 0.8`, `b = 0 - 0.1 * (-3) = 0.3`.
Ошибка на том же примере падает с `2.25` до `0.81`.

- `lr` задаёт размер шага
- слишком большой шаг перепрыгивает минимум
- слишком маленький шаг замедляет обучение

---
layout: default
---

# Спуск с горы в тумане: аналогия

Представьте, что вы стоите на склоне в густом тумане. Дна долины не видно, но наклон под ногами чувствуется.

<div class="two">
<div>

<DescentPlot />

</div>
<div>

<div class="cards tight">
  <div class="card">
    <h3>наклон под ногами</h3>
    <p>градиент: куда и как круто растёт ошибка</p>
  </div>
  <div class="card">
    <h3>шаг вниз</h3>
    <p>в обратную сторону: w - lr * grad</p>
  </div>
  <div class="card">
    <h3>длина шага lr</h3>
    <p>маленький шаг идёт долго, большой перескакивает дно</p>
  </div>
</div>

</div>
</div>

<div class="note">Градиент показывает только окрестность под ногами: путь ко дну складывается из последовательных шагов.</div>

---
layout: default
---

# Размер шага lr: пример на числах

Парабола `(w - 2)^2`, старт `w = 5`, `lr = 0.25`, градиент `2(w - 2)`.

| Шаг | w до шага | Градиент | w после шага | Loss |
|---|---|---|---|---|
| 1 | 5 | 6 | 3.5 | 9 |
| 2 | 3.5 | 3 | 2.75 | 2.25 |
| 3 | 2.75 | 1.5 | 2.375 | 0.5625 |
| 4 | 2.375 | 0.75 | 2.1875 | 0.1406 |

<div class="cards c2">
  <div class="card">
    <h3>lr = 0.25: шаги уменьшаются</h3>
    <p>Рядом с минимумом склон пологий, поэтому шаг сам уменьшается. Ошибка падает с 9 до 0.14.</p>
  </div>
  <div class="card">
    <h3>lr = 1.05: шаг слишком большой</h3>
    <p>Тот же старт даёт 5 → -1.3 → 5.63 → -1.99. Точка перескакивает дно и уходит всё дальше.</p>
  </div>
</div>

<div class="note warn">Маленький lr тоже доходит до минимума, но дольше. На практике lr подбирают по кривой ошибки: растёт - шаг велик, почти не падает - шаг мал.</div>

---
layout: default
---

# Батч, эпоха, проверка

<div class="cards c3">
  <div class="card">
    <h3>батч</h3>
    <p>порция примеров; по ней считается средний градиент и делается один шаг</p>
  </div>
  <div class="card">
    <h3>эпоха</h3>
    <p>один полный проход по обучающему набору; состоит из нескольких батчей</p>
  </div>
  <div class="card">
    <h3>проверка</h3>
    <p>отдельные данные; веса по ним не обновляются, по ним смотрят качество</p>
  </div>
</div>

В сквозном примере 120 обучающих примеров и батч из 16. Получается 8 батчей за эпоху и 8 обновлений весов.
За 20 эпох веса обновятся 160 раз. Ещё 60 примеров лежат в проверочной выборке и в обучении не участвуют.

---
layout: default
---

# Остановка: как нейросеть учится

<div class="cards c3">
  <div class="card">
    <div class="kicker">ошибка</div>
    <h3>loss</h3>
    <p>одно число, которое показывает, насколько модель ошиблась на примерах</p>
  </div>
  <div class="card">
    <div class="kicker">поправка</div>
    <h3>градиент</h3>
    <p>говорит, куда сдвинуть каждый вес; шаг делает оптимизатор</p>
  </div>
  <div class="card">
    <div class="kicker">повторение</div>
    <h3>батчи и эпохи</h3>
    <p>модель много раз проходит по данным и постепенно уменьшает ошибку</p>
  </div>
</div>

<v-click>

<div class="note">Вопрос для проверки: почему проверочные примеры нельзя использовать для обновления весов? <b>Ответ:</b> тогда они перестанут быть новыми, и оценка качества станет завышенной.</div>

</v-click>

---
layout: default
---

# PyTorch: четыре части

PyTorch - это библиотека для Python: она умеет считать с массивами чисел и автоматически
вычислять градиенты. В теме нам понадобятся четыре её части.

<div class="cards c4">
  <div class="card"><h3 class="mono">torch.Tensor</h3><p>массивы чисел и операции над ними</p></div>
  <div class="card"><h3 class="mono">torch.autograd</h3><p>градиенты по вычислительному графу</p></div>
  <div class="card"><h3 class="mono">torch.nn</h3><p>слои, потери и базовый класс модели</p></div>
  <div class="card"><h3 class="mono">data и torchvision</h3><p>загрузчики, transforms и предобученные сети</p></div>
</div>

Операции выполняются сразу, поэтому код похож на обычный Python.

---
layout: default
---

# Тензор - просто таблица чисел

Тензор - обобщение числа, вектора и матрицы. У него есть измерения, их ещё называют осями.
Число измерений задаёт размерность тензора.

<div class="cards c3">
  <div class="card">
    <div class="kicker">0 измерений</div>
    <h3>скаляр</h3>
    <div class="out">2.0</div>
    <p>одно число</p>
  </div>
  <div class="card">
    <div class="kicker">1 измерение</div>
    <h3>вектор</h3>
    <div class="out">[1.0, 2.0, 3.0]</div>
    <p>строка из трёх чисел</p>
  </div>
  <div class="card">
    <div class="kicker">2 измерения</div>
    <h3>матрица</h3>
    <div class="out">[[1, 2, 3],<br> [4, 5, 6]]</div>
    <p>таблица 2×3</p>
  </div>
  <div class="card">
    <div class="kicker">3 измерения</div>
    <h3>картинка</h3>
    <div class="out">3×224×224</div>
    <p>три цветовых канала, высота и ширина</p>
  </div>
  <div class="card">
    <div class="kicker">4 измерения</div>
    <h3>батч картинок</h3>
    <div class="out">16×3×224×224</div>
    <p>стопка из 16 картинок</p>
  </div>
  <div class="card">
    <div class="kicker">зачем это знать</div>
    <h3>форма</h3>
    <p>форма говорит, сколько чисел по каждой оси; по ней видно, что именно лежит в тензоре</p>
  </div>
</div>

---
layout: default
---

# Тензор: форма, тип, значения

`torch.tensor(список)` создаёт тензор из списка. `.shape` сообщает размеры по осям, `.dtype` - тип элементов.

```python
import torch
t = torch.tensor([1, 2, 3])
x = torch.tensor([1.0, 2.0, 3.0])
print(t.dtype, t.shape)
print(x.dtype, x.shape)
```

```text
torch.int64 torch.Size([3])
torch.float32 torch.Size([3])
```

- `shape` даёт размеры по осям, `torch.Size([3])` читается как «три элемента»
- `dtype` это тип элементов: `float32` для весов, `int64` для меток классов

---
layout: default
---

# Создание и операции с тензорами

`a + b` и `a * b` работают поэлементно: к каждому числу первого тензора применяется число
с той же позиции второго. `.sum()` складывает все элементы в одно число, `.mean()` считает среднее.

```python
a = torch.tensor([1.0, 2.0, 3.0])
b = torch.tensor([0.5, -1.0, 2.0])
print(a + b)
print((a * b).sum())
print(a.mean())
```

```text
tensor([1.5000, 1.0000, 5.0000])
tensor(4.5000)
tensor(2.)
```

Первая строка вывода показывает поэлементное сложение: `1.0 + 0.5`, `2.0 - 1.0`, `3.0 + 2.0`.
Вторая строка это сумма произведений `1.0*0.5 + 2.0*(-1.0) + 3.0*2.0`. Третья строка это среднее
чисел `1.0`, `2.0`, `3.0`.

---
layout: default
---

# Формы в работе: вектор, матрица, батч, картинка

| Что | Форма | Смысл |
|---|---|---|
| вектор признаков | `(4,)` | один объект, 4 признака |
| батч признаков | `(16, 4)` | 16 объектов, у каждого 4 признака |
| вес слоя | `(8, 4)` | 8 нейронов, у каждого 4 веса |
| картинка | `(3, 224, 224)` | каналы, высота, ширина |
| батч картинок | `(16, 3, 224, 224)` | 16 картинок, размер батча первым |

Модель всегда получает батч. У одного объекта появляется ось размера 1.
Одна картинка `3×224×224` содержит 150 528 чисел, а батч из 16 картинок содержит 2 408 448 чисел.

---
layout: default
---

# Изменение формы: reshape и unsqueeze

`torch.arange(6)` создаёт тензор с числами от 0 до 5. `reshape(2, 3)` перекладывает те же
шесть чисел в таблицу 2×3; значения при этом не меняются.

```python
x = torch.arange(6)
print(x.reshape(2, 3))
```

```text
tensor([[0, 1, 2],
        [3, 4, 5]])
```

`reshape` меняет форму, не меняя значения. `unsqueeze(0)` добавляет новую ось размера 1:
картинка `(3, 224, 224)` превращается в батч из одной картинки `(1, 3, 224, 224)`.

---
layout: default
---

# Broadcasting: короткий вектор на длинную таблицу

Broadcasting - это правило, по которому тензор меньшей формы как будто повторяется,
чтобы совпасть с большим. Вектор смещения длины 3 прибавляется к каждой строке таблицы 2×3.

```python
batch = torch.tensor([[1., 2., 3.], [4., 5., 6.]])
bias = torch.tensor([10., 20., 30.])
print(batch + bias)
```

```text
tensor([[11., 22., 33.],
        [14., 25., 36.]])
```

<div class="out">[1, 2, 3] &nbsp;+&nbsp; [10, 20, 30] = [11, 22, 33]<br>[4, 5, 6] &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;= [14, 25, 36]</div>

Сложение сработало, потому что последняя ось у обоих тензоров имеет размер 3.

---
layout: default
---

# Тензор данных и тензор параметра

Оба объекта это тензоры. Разница в том, нужен ли по ним градиент.
`torch.ones(2)` создаёт тензор из двух единиц. Параметр `requires_grad=True` просит считать
градиент по этому тензору.

```python
x = torch.tensor([1.0, 2.0])
w = torch.ones(2, requires_grad=True)
print(x.requires_grad, w.requires_grad)
```

```text
False True
```

Параметры модели создаются с `requires_grad=True`. Данные такое флажок не получают:
по меткам и картинкам градиент не нужен. Чтобы обучить параметр, нужно узнать, куда его сдвинуть.

---
layout: default
---

# Остановка: тензоры простыми словами

<div class="cards c2">
  <div class="card">
    <h3>тензор</h3>
    <p>таблица чисел с формой и типом: число, вектор, матрица, картинка, батч</p>
  </div>
  <div class="card">
    <h3>форма и тип</h3>
    <p><span class="mono">shape</span> говорит размеры по осям, <span class="mono">dtype</span> - тип элементов</p>
  </div>
  <div class="card">
    <h3>операции</h3>
    <p>сложение и умножение идут поэлементно; broadcasting повторяет меньшую форму</p>
  </div>
  <div class="card">
    <h3>параметр</h3>
    <p>тензор с <span class="mono">requires_grad=True</span>; по нему считается градиент</p>
  </div>
</div>

<v-click>

<div class="note">Вопрос для проверки: что вернёт <span class="mono">.shape</span> у батча из 16 картинок <span class="mono">3×224×224</span>? <b>Ответ:</b> <span class="mono">(16, 3, 224, 224)</span>.</div>

</v-click>

---

# Где взять градиент

Ошибка зависит от весов. Производная показывает, как ошибка отреагирует на малое изменение веса.

<div class="formula grad">dLoss/dw</div>

Для одного нейрона производную можно посчитать руками. Для сети из тысяч параметров такой счёт превращается в отдельную работу.
PyTorch записывает операции во время вычисления и сам проходит по ним назад.

---
layout: default
clicks: 2
---

# Вычислительный граф строится на лету

Прямой проход сохраняет историю операций. Обратный проход проходит по ним назад и считает производные.

<AutogradGraph :step="$clicks" />

---
layout: default
---

# requires_grad и backward(): первый опыт

`loss.backward()` запускает обратное распространение и записывает производные в `.grad`.

```python
x = torch.tensor(1.0)
w = torch.tensor(0.5, requires_grad=True)
b = torch.tensor(0.0, requires_grad=True)
z = w * x + b
loss = (z - 2.0) ** 2
loss.backward()
print(w.grad, b.grad)
```

```text
tensor(-3.) tensor(-3.)
```

Веса после `backward()` не изменились. Градиент только показывает направление будущего сдвига.

---
layout: default
---

# Градиенты накапливаются: zero_grad()

`backward()` прибавляет новый градиент к уже записанному. Без обнуления старые значения смешиваются с новыми.

```python
x = torch.tensor([2.0], requires_grad=True)
y = (x * x).sum()
y.backward()
print(x.grad)       # tensor([4.])

y = (x * x).sum()
y.backward()
print(x.grad)       # tensor([8.])

x.grad = None
```

Первый проход дал градиент 4. Второй прибавил ещё 4 и получилось 8.
Перед каждым шагом обучения градиенты очищают через `optimizer.zero_grad()`.

---
layout: default
---

# no_grad() и detach(): режим без графа

Контекстный менеджер `with torch.no_grad():` отключает запись операций.
Метод `detach()` отрезает тензор от графа.

```python
x = torch.tensor(2.0, requires_grad=True)
y = x * x
print(y.requires_grad)          # True

with torch.no_grad():
    z = x * x
print(z.requires_grad)          # False
print(y.detach().requires_grad) # False
```

Этот режим нужен для проверки и инференса: градиенты там не требуются. Память и время при этом экономятся.

---
layout: center
---

# Градиенты есть; не хватает модели и цикла

Тензор параметра, `.grad` и `backward()` уже понятны.
PyTorch даёт готовые слои и класс для сборки сети.

---
layout: default
---

# nn.Module: модель это класс

Модель наследует `nn.Module`. В `__init__` вызывают `super().__init__()` и объявляют слои атрибутами.
Метод `forward` описывает прямой проход.

```python
import torch.nn as nn

class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc1 = nn.Linear(4, 8)
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(8, 3)

    def forward(self, x):
        x = self.relu(self.fc1(x))
        return self.fc2(x)
```

`super().__init__()` запускает настройку `nn.Module`, после неё слои регистрируются как части модели.

---
layout: default
---

# `__init__` и `forward`: сеть 4-8-3

```python
model = Net()
xb = torch.randn(16, 4)
out = model(xb)
print(out.shape)
print(model)
```

```text
torch.Size([16, 3])
Net(
  (fc1): Linear(in_features=4, out_features=8, bias=True)
  (relu): ReLU()
  (fc2): Linear(in_features=8, out_features=3, bias=True)
)
```

Модель вызывают как функцию, `model(xb)`. Внутри этого вызова PyTorch выполняет `forward(xb)` и служебную обвязку.

---
layout: default
---

# Что внутри nn.Linear

`nn.Linear(4, 8)` хранит матрицу весов и вектор смещения. Каждый из 8 выходов это взвешенная сумма 4 входов.

<div class="flow">
  <div class="card"><span class="mono">x (16, 4)</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">x @ W.T + b</span><br><span class="small">W: (8, 4), b: (8,)</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">(16, 8)</span></div>
</div>

```python
lin = nn.Linear(4, 8)
print(lin.weight.shape, lin.bias.shape)
```

```text
torch.Size([8, 4]) torch.Size([8])
```

Первое число в объявлении слоя это число входов, второе это число выходов.

---
layout: default
---

# ReLU и Sequential: собираем слои

`nn.Sequential` это контейнер, который применяет слои по порядку.

```python
model = nn.Sequential(
    nn.Linear(4, 8),
    nn.ReLU(),
    nn.Linear(8, 3),
)
xb = torch.randn(16, 4)
print(model(xb).shape)
```

```text
torch.Size([16, 3])
```

`ReLU` не имеет весов, это операция активации. Веса есть у двух слоёв `Linear`.

---
layout: default
---

# Параметры модели и форма выхода

```python
for name, p in model.named_parameters():
    print(name, p.shape)
print(sum(p.numel() for p in model.parameters()))
```

```text
0.weight torch.Size([8, 4])
0.bias torch.Size([8])
2.weight torch.Size([3, 8])
2.bias torch.Size([3])
67
```

В `Sequential` имена слоёв это их номера. В классе `Net` имена были бы `fc1.weight`, `fc2.bias` и так далее.
Всего 67 параметров: 40 в первом слое и 27 во втором.

---
layout: default
---

# train() и eval(): два режима модели

| Вызов | Что меняет | Когда нужен |
|---|---|---|
| `model.train()` | включает Dropout и обновление статистик BatchNorm | обучение |
| `model.eval()` | выключает Dropout, фиксирует статистики BatchNorm | проверка и инференс |
| `torch.no_grad()` | отключает запись графа и градиенты | проверка и инференс |

```python
model.train()   # перед эпохой обучения
model.eval()    # перед проверкой
```

`eval()` не отключает градиенты. Для проверки обычно нужны оба переключателя: `eval()` и `no_grad()`.

---
layout: center
---

# Модель есть; теперь ей нужны данные

Модель принимает тензор. Картинки лежат файлами разного размера.
Нужно превратить их в числа, привести к одному размеру и подавать батчами.

---
layout: default
---

# Dataset: один пример по индексу

`Dataset` это объект, который умеет отвечать на два вопроса: сколько в нём примеров и что такое один пример по индексу.
Для этого реализуют `__len__` и `__getitem__`.

```python
dataset[0]     # (картинка-тензор, метка класса)
len(dataset)   # число примеров
```

Для папок с изображениями в torchvision уже есть готовый `ImageFolder`.
В нём один пример это пара «изображение после transforms» и номер класса.

---
layout: default
---

# ImageFolder: папки превращаются в классы

Структура папок задаёт классы: `dataset/train/cat/...`, `dataset/train/dog/...`.

```python
from torchvision import datasets
ds = datasets.ImageFolder("dataset/train")
print(ds.classes)
print(ds.class_to_idx)
print(len(ds))
```

```text
['cat', 'chicken', 'dog']
{'cat': 0, 'chicken': 1, 'dog': 2}
1200
```

В `train` 1200 изображений, в `val` 300. На каждый класс приходится 400 обучающих и 100 проверочных снимков.

---
layout: default
---

# transforms: изображение -> тензор

`transforms.Compose` собирает преобразования в цепочку и применяет их к одному изображению.

```python
from torchvision import transforms
tf = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225]),
])
```

- `Resize` задаёт размер 224×224
- `ToTensor` даёт форму `(3, H, W)` и диапазон 0..1
- `Normalize` вычитает среднее ImageNet и делит на отклонение

Картинка 300×300 проходит путь от формы `(3, 300, 300)` к `(3, 224, 224)`.

---
layout: default
clicks: 4
---

# От файла до батча

Один файл обрабатывается transforms. Батч собирает DataLoader.

<DataPipeline :step="$clicks" />

---
layout: default
---

# Аугментация: только для обучения

Случайные повороты, отражение и изменение яркости делают обучающие примеры разнообразнее.

```python
train_tf = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(15),
    transforms.ColorJitter(brightness=0.3, contrast=0.3, saturation=0.2),
    transforms.ToTensor(),
    transforms.Normalize(MEAN, STD),
])
```

Проверочные изображения обрабатывают детерминированно: `Resize`, `ToTensor`, `Normalize`.
Случайные преобразования в проверке сделали бы оценку хуже и несравнимой.

---
layout: default
---

# DataLoader: батчи, порядок, формы

`DataLoader` собирает примеры в батчи, умеет перемешивать и загружать следующим батчем.

```python
from torch.utils.data import DataLoader
torch.manual_seed(42)
train_loader = DataLoader(
    train_ds, batch_size=16, shuffle=True, num_workers=0
)
xb, yb = next(iter(train_loader))
print(xb.shape, xb.dtype, yb.shape, yb.dtype)
print(yb[:8])
```

```text
torch.Size([16, 3, 224, 224]) torch.float32 torch.Size([16]) torch.int64
tensor([1, 1, 1, 2, 2, 0, 0, 2])
```

При `shuffle=True` классы в батче перемешаны. Для проверки обычно ставят `shuffle=False`,
чтобы порядок предсказаний совпадал с порядком датасета.

---
layout: default
---

# Порядок классов это часть модели

`ImageFolder` сортирует имена папок по алфавиту. Так рождается соответствие индексов и классов.

<div class="cards c3">
  <div class="card"><h3 class="mono">0</h3><p>cat</p></div>
  <div class="card"><h3 class="mono">1</h3><p>chicken</p></div>
  <div class="card"><h3 class="mono">2</h3><p>dog</p></div>
</div>

<div class="note warn">Ручной список <span class="mono">["cat", "dog", "chicken"]</span> перепутает метки: индекс 1 у ImageFolder означает chicken. Порядок классов сохраняют рядом с весами и используют при предсказании.</div>

Данные, модель и градиенты готовы. Осталось соединить их в цикл.

---
layout: center
---

# Данные готовы; пора собрать цикл

Осталась сборка: модель, функция потерь, оптимизатор и цикл по батчам.

---
layout: default
---

# Собираем три части: модель, потеря, оптимизатор

```python
model = Net()
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
```

- `criterion` сравнивает логиты модели с номерами классов
- `optimizer` получает параметры модели и по градиентам обновляет их
- оптимизатор создают один раз до цикла

`lr` задаёт скорость обучения. Картиночный конвейер уже собирает батчи; для быстрого прогона механики возьмём 120 числовых примеров с 4 признаками и 3 классами и сеть `4 -> 8 -> 3`.

---
layout: default
---

# Один шаг обучения

```python
optimizer.zero_grad()
logits = model(xb)
loss = criterion(logits, yb)
loss.backward()
optimizer.step()
```

1. очистить старые градиенты
2. получить логиты
3. посчитать ошибку
4. вычислить градиенты
5. сдвинуть веса оптимизатором

`loss` здесь скаляр. Веса меняет `optimizer.step()`, `backward()` только считает градиенты.

---
layout: default
clicks: 5
---

# Анатомия шага: сигнал вперёд, поправка назад

Первый батч сквозного примера: 16 объектов, 4 признака, 3 класса.

<TrainingStep :step="$clicks" />

---
layout: default
---

# Эпоха: проход по DataLoader

Цикл по эпохам снаружи, цикл по батчам внутри. Каждый батч делает один шаг обучения.

```python
for epoch in range(1, 21):
    model.train()
    for xb, yb in train_loader:
        optimizer.zero_grad()
        logits = model(xb)
        loss = criterion(logits, yb)
        loss.backward()
        optimizer.step()
```

В train 120 примеров при `batch_size=16`. Получается 8 батчей и 8 шагов за эпоху.
За 20 эпох веса обновятся 160 раз.

---
layout: default
---

# Проверка: eval() и no_grad()

```python
model.eval()
val_loss, correct, total = 0.0, 0, 0
with torch.no_grad():
    for xb, yb in val_loader:
        logits = model(xb)
        loss = criterion(logits, yb)
        val_loss += loss.item() * xb.size(0)
        correct += (logits.argmax(1) == yb).sum().item()
        total += xb.size(0)
```

Среднюю ошибку по эпохе считают с учётом размера батча: `loss.item() * xb.size(0)`.
Accuracy это `correct / total`. В проверке нет `zero_grad`, `backward` и `step`.

---
layout: default
---

# Loss и accuracy по эпохам

```python
epoch_loss = total_loss / len(train_ds)
epoch_acc = correct / total
history["train_loss"].append(epoch_loss)
history["train_acc"].append(epoch_acc)
```

| Эпоха | train_loss | train_acc | val_acc |
|---|---|---|---|
| 1 | 0.98902 | 0.4667 | 0.7500 |
| 10 | 0.35110 | 0.8833 | 0.8667 |
| 20 | 0.29939 | 0.8917 | 0.8667 |

Loss уменьшается, точность растёт. К концу прогона train_acc обогнал val_acc: модель стала ближе к запоминанию обучающих примеров.

---
layout: default
---

# Реальный прогон: как падает ошибка

20 эпох, оптимизатор Adam, `lr=0.01`, `batch_size=16`, seed 42. На val 60 примеров.

<LossCurve />

<div class="note">val_loss перестал падать после 9-й эпохи, а train_loss продолжил снижаться. Ошибка на проверке и на обучении расходятся, когда модель подстраивается под конкретные примеры.</div>

---
layout: default
---

# Частые ошибки цикла

| Ошибка | Что ломается | Как исправить |
|---|---|---|
| забыть `zero_grad()` | градиенты прошлых шагов прибавляются к новым | очищать перед `backward()` |
| `softmax` до `CrossEntropyLoss` | loss считается неверно | подавать логиты |
| метки как `float` или one-hot | ошибка типа или формы | индексы классов `long` |
| нет `eval()` и `no_grad()` на проверке | Dropout шумит, граф растёт | включить оба режима |
| нет `model.train()` перед эпохой | Dropout выключен, BatchNorm заморожен | включать в начале эпохи |
| ручной список классов | метки перепутаны | брать порядок из `ImageFolder` |

---
layout: center
---

# Модель обучена. Как её сохранить?

Веса живут в памяти Python-процесса. Для нового запуска, API и другой машины их нужно записать на диск.

---
layout: default
---

# Зачем сохранять словарь весов

После обучения в модели остаются тензоры параметров. Процесс завершится, и память исчезнет.

<div class="cards c3">
  <div class="card"><h3>веса</h3><p>результат обучения; тензоры параметров модели</p></div>
  <div class="card"><h3>файл</h3><p><span class="mono">model.pt</span> с весами и смещениями</p></div>
  <div class="card"><h3>повторная сборка</h3><p>код модели и загрузка весов дают готовый предиктор</p></div>
</div>

Сохраняют именно словарь весов. Архитектуру описывает код, поэтому при загрузке модель нужно сначала создать заново.

---
layout: default
---

# state_dict: словарь весов

`model.state_dict()` возвращает словарь: имя параметра и его тензор.

```python
state = model.state_dict()
for name, tensor in state.items():
    print(name, tuple(tensor.shape))
```

```text
fc1.weight (8, 4)
fc1.bias (8,)
fc2.weight (3, 8)
fc2.bias (3,)
```

В словарь попадают обучаемые параметры и буферы слоёв. Оптимизатор хранит своё состояние отдельно.

---
layout: default
---

# torch.save и load_state_dict

`torch.save` записывает объект в файл. `torch.load` читает его обратно. `load_state_dict` копирует значения в модель.

```python
torch.save(model.state_dict(), "model.pt")

model2 = Net()
state = torch.load("model.pt", map_location="cpu")
model2.load_state_dict(state)
model2.eval()
```

- `model2` должна иметь ту же архитектуру и ту же форму выходного слоя
- `map_location="cpu"` выбирает устройство для загруженных тензоров
- `eval()` включают перед предсказаниями

После загрузки веса `model2` совпадают с исходными до последнего бита.

---
layout: default
---

# Что нужно восстановить

<div class="flow">
  <div class="card"><span class="mono">Net()</span><br><span class="small">архитектура</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">model.pt</span><br><span class="small">веса</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="small">классы, transforms, размер входа</span></div>
</div>

- архитектура: тот же класс модели, те же слои и число классов
- веса: `state_dict` из файла
- метаданные: порядок классов, параметры `Normalize`, размер картинки

Только вместе они дают модель, которая отвечает осмысленно.

---
layout: default
---

# Что ломается при загрузке

```python
bad = Net(4, 8, 4)
bad.load_state_dict(torch.load("model.pt"))
```

```text
Error(s) in loading state_dict for Net:
size mismatch for fc2.weight
size mismatch for fc2.bias
```

Веса в файле имеют форму `(3, 8)`, а в новой модели слой ждёт `(4, 8)`.
Иногда файл загружается без ошибки, а предсказания всё равно неверные. Причина в другом:
порядок классов или transforms не совпали с обучением.

---
layout: center
---

# Посчитать самому или взять готовую сеть

Обучать большую свёрточную сеть с нуля на маленьком наборе долго и расточительно.
Готовые веса можно использовать как основу.

---
layout: default
---

# Перенос знаний: зачем учить всё заново

Сеть, обученная на миллионах изображений, выучивает общие признаки: края, текстуры, формы.

<div class="flow">
  <div class="card"><h3>готовая основа</h3><p>края, текстуры, части объектов</p></div>
  <div class="arrow"></div>
  <div class="card"><h3>новая голова</h3><p>3 класса конкретной задачи</p></div>
</div>

Вместо обучения с нуля мы замораживаем основу и учим только небольшой классификатор.
Так работает перенос знаний на новую задачу.

---
layout: default
---

# MobileNetV2: features и classifier

У MobileNetV2 есть свёрточная основа `features` и голова `classifier`.

<MobileNetTransfer :step="0" />

---
layout: default
---

# Загрузка весов и заморозка основы

`torchvision.models` содержит готовые архитектуры. Параметр `weights` выбирает предобученные веса.

```python
from torchvision import models
model = models.mobilenet_v2(
    weights=models.MobileNet_V2_Weights.DEFAULT
)
for p in model.features.parameters():
    p.requires_grad = False
```

`weights=None` создал бы сеть со случайными весами. Здесь нам нужна готовая основа.
У замороженных параметров `requires_grad` становится `False`, и они не обновляются при обучении.

---
layout: default
---

# Новая голова под число классов

Выход классификатора должен давать по одной оценке на каждый класс. Меняем голову.

```python
model.classifier = nn.Sequential(
    nn.Dropout(0.3),
    nn.Linear(model.last_channel, 3),
)
print(model.classifier)
```

```text
Sequential(
  (0): Dropout(p=0.3, inplace=False)
  (1): Linear(in_features=1280, out_features=3, bias=True)
)
```

`last_channel` равен 1280. Новый слой `Linear` по умолчанию обучаемый: его параметры получают `requires_grad=True`.

---
layout: default
clicks: 4
---

# Что учится, что заморожено

<MobileNetTransfer :step="$clicks" />

---
layout: default
---

# Картинка на входе: те же transforms

Модель ждёт RGB-картинку 224×224, нормализованную по статистикам ImageNet.

```python
tf = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        [0.485, 0.456, 0.406],
        [0.229, 0.224, 0.225],
    ),
])
image = Image.open(path).convert("RGB")
x = tf(image).unsqueeze(0)
print(x.shape)
```

```text
torch.Size([1, 3, 224, 224])
```

`unsqueeze(0)` добавляет размер батча для одного изображения.

---
layout: default
---

# Инференс: eval, no_grad, softmax, argmax

Демо-веса из `best_model.pt` загружены в модель с головой на 3 класса. На вход поступила картинка кошки.

```python
model.eval()
with torch.no_grad():
    logits = model(x)
    probs = torch.softmax(logits, dim=1)
    pred = probs.argmax(dim=1)
print(logits)
print(probs)
print(pred)
```

```text
tensor([[ 3.1490, -2.5250, -3.7400]])
tensor([[0.9956, 0.0034, 0.0010]])
tensor([0])
```

Порядок классов здесь `['cat', 'chicken', 'dog']`. Модель уверенно выбрала класс 0, кошку.
Вероятности считаются так же, как в начале лекции.

---
layout: default
---

# Цикл дообучения: тот же скелет

```python
optimizer = torch.optim.Adam(
    filter(lambda p: p.requires_grad, model.parameters()),
    lr=1e-3,
)
for epoch in range(1, epochs + 1):
    model.train()
    for xb, yb in train_loader:
        optimizer.zero_grad()
        loss = criterion(model(xb), yb)
        loss.backward()
        optimizer.step()
```

`lambda` оставляет в оптимизаторе только параметры с `requires_grad=True`, то есть новую голову.
Цикл тот же: маленькая сеть и MobileNetV2 отличаются моделью и данными.

---
layout: default
---

# Вся цепочка на одном слайде

<div class="cards c3">
  <div class="card">
    <div class="kicker">данные</div>
    <h3>файл становится тензором</h3>
    <p>Dataset, transforms, DataLoader</p>
  </div>
  <div class="card">
    <div class="kicker">модель</div>
    <h3>слои дают логиты</h3>
    <p>nn.Module, forward, nn.Linear</p>
  </div>
  <div class="card">
    <div class="kicker">ошибка</div>
    <h3>логиты и метки</h3>
    <p>CrossEntropyLoss</p>
  </div>
  <div class="card">
    <div class="kicker">поправка</div>
    <h3>градиенты</h3>
    <p>backward(), .grad, zero_grad()</p>
  </div>
  <div class="card">
    <div class="kicker">шаг</div>
    <h3>новые веса</h3>
    <p>optimizer.step(), эпоха</p>
  </div>
  <div class="card">
    <div class="kicker">перенос</div>
    <h3>сохранение и загрузка</h3>
    <p>state_dict, предобученная основа</p>
  </div>
</div>

---
layout: default
---

# Где это применяется и где смотреть самому

<div class="cards c2">
  <div class="card">
    <h3>Применения</h3>
    <p>классификация изображений, распознавание объектов, медицинская диагностика, контроль качества на производстве, поиск по каталогу</p>
  </div>
  <div class="card">
    <h3>Документация</h3>
    <p><span class="mono">docs.pytorch.org/tutorials</span> - основы PyTorch и учебные примеры</p>
    <p><span class="mono">docs.pytorch.org/vision/stable</span> - transforms, модели и датасеты torchvision</p>
    <p><span class="mono">docs.pytorch.org/docs/stable</span> - справочник по API</p>
  </div>
</div>

<div class="note">Примеры с этой лекции проверены на <span class="mono">torch 2.2.2</span> и <span class="mono">torchvision 0.17.2</span>: формы, градиенты и числа совпадают с запуском.</div>

---
layout: default
---

# Найдите ошибку

В цикле обучения ниже спрятались четыре ошибки. Найдите их до перехода к разбору.

```python
model.eval()
for xb, yb in train_loader:
    logits = model(xb)
    loss = criterion(torch.softmax(logits, dim=1), yb)
    loss.backward()
    optimizer.step()
```

<div class="note">Подсказка: проверьте режим модели, обнуление градиентов и то, что ожидает CrossEntropyLoss.</div>

---
layout: default
---

# Разбор

<div class="two small">
<div>

Ошибки в коде с прошлого слайда:

1. `model.eval()` на обучении. Нужен `model.train()`.
2. Нет `optimizer.zero_grad()`. Градиенты копятся.
3. `softmax` до `CrossEntropyLoss`. Нужны логиты.

Порядок `backward()` и `step()` был верным.

</div>
<div>

```python
model.train()
for xb, yb in train_loader:
    optimizer.zero_grad()
    logits = model(xb)
    loss = criterion(logits, yb)
    loss.backward()
    optimizer.step()
```

</div>
</div>

---
layout: default
---

# Конспект

<div class="cards c2">
  <div class="card">
    <h3>Смысл</h3>
    <p><b>нейрон</b> - взвешенная сумма и активация</p>
    <p><b>сеть</b> - слои нейронов, прямой проход даёт логиты</p>
    <p><b>loss</b> - число ошибки, градиент указывает направление её роста</p>
    <p><b>обучение</b> - шаги по батчам, эпохи, проверка на val</p>
    <p><b>перенос</b> - готовая основа и новая голова</p>
  </div>
  <div class="card">
    <h3>Команды</h3>
    <p><span class="mono">torch.tensor</span> - создать тензор</p>
    <p><span class="mono">nn.Module, nn.Linear, nn.ReLU</span> - модель и слои</p>
    <p><span class="mono">CrossEntropyLoss, Adam</span> - ошибка и оптимизатор</p>
    <p><span class="mono">zero_grad, backward, step</span> - один шаг</p>
    <p><span class="mono">DataLoader, transforms</span> - данные</p>
    <p><span class="mono">state_dict, save, load</span> - веса</p>
  </div>
</div>

---
layout: default
---

# Самостоятельно

Соберите сеть с 4 входами, 6 скрытыми нейронами и 3 выходами и обучите её две эпохи на синтетических данных из лекции.

1. Сохраните `state_dict` в файл и загрузите его в новую модель с той же архитектурой.
2. Проверьте, что максимальное расхождение весов равно нулю.
3. Объясните, что изменится, если убрать `optimizer.zero_grad()` и подать в `CrossEntropyLoss` вероятности после `softmax`.

---
layout: end
---

# Вопросы

PyTorch: тензоры, цикл обучения, сохранение модели
