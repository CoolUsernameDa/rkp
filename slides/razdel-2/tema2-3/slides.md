---
theme: default
title: 2.3 REST API на FastAPI
info: |
  Тема 2.3. REST API на FastAPI: контракт запроса, схемы Pydantic,
  статусы ответа, OpenAPI и режимы ожидания обработчика.
transition: fade
mdc: true
routerMode: hash
layout: cover
---

# 2.3. REST API на FastAPI

Контракт запроса, схемы Pydantic, статусы ответа, OpenAPI и три режима
ожидания обработчика

---
layout: default
---

# Разные клиенты, один сервис

Сервис заметок работает на сервере. К нему обращаются телефон, браузер и
чужой скрипт. У них разный код и разные экраны.

<div class="cards c3">
  <div class="card"><h3>телефон</h3><p>свой интерфейс</p></div>
  <div class="card"><h3>браузер</h3><p>своя страница</p></div>
  <div class="card"><h3>скрипт</h3><p>своя автоматизация</p></div>
</div>

<div style="text-align:center; color: var(--c-muted); font-size: 0.9em; line-height: 1.2">↓</div>

<div class="card" style="border-color: var(--c-http)">
  <h3>API</h3>
  <p>операции, адреса, форма входа, форма ответа, коды ошибок</p>
</div>

<div style="text-align:center; color: var(--c-muted); font-size: 0.9em; line-height: 1.2">↓</div>

<div class="card">
  <h3>сервис заметок</h3>
  <p>прикладная логика и хранилище</p>
</div>

<div class="note">Клиенту не нужно знать, как устроен сервер. Серверу не нужно знать, на чём написан клиент.</div>

---
layout: default
---

# Что обещает контракт

<div class="cards c2">
<div class="card">

<h3>запрос</h3>

<div class="http">
<span class="mth">GET</span> <span class="pth">/notes/12</span><br>
<span class="hdr">Accept: application/json</span>
</div>

</div>
<div class="card">

<h3>ответ</h3>

<div class="http">
<span class="ok">200 OK</span><br>
{"id": 12, "title": "Список книг", "text": "Достоевский, Толстой, Чехов"}
</div>

</div>
</div>

API обещает операции, форму входа, форму успешного ответа и осмысленные отказы.
Всё остальное клиент угадывать не должен.

<div class="note">Публичная граница проходит по этому договору. Внутренние поля и устройство хранилища клиента не касаются.</div>

---
layout: default
---

# План

- Контракт и место REST
- Путь, query и тело запроса
- Схемы Pydantic и три модели
- Статусы и предметные ошибки
- OpenAPI и Swagger UI
- Три режима ожидания

---
layout: center
---

# REST

---
layout: default
---

# REST - стиль, FastAPI - инструмент

REST описывает, как строить взаимодействие клиента и сервера. FastAPI даёт
маршруты, разбор HTTP и сборку документации. Один другого не заменяет.

<div class="cards c3">
  <div class="card">
    <div class="kicker">ресурс</div>
    <h3>заметка</h3>
    <p>то, о чём говорит API</p>
  </div>
  <div class="card">
    <div class="kicker">адрес</div>
    <h3 class="mono">/notes/12</h3>
    <p>называет конкретный ресурс</p>
  </div>
  <div class="card">
    <div class="kicker">представление</div>
    <h3 class="mono">NotePublic</h3>
    <p>JSON в ответе</p>
  </div>
</div>

<div class="note">Внутренняя запись на сервере может содержать больше полей. Представление - то, что клиент получает по этому адресу.</div>

---
layout: default
---

# Путь называет ресурс, метод - действие

Это рабочее соглашение. Важнее, чтобы одни и те же действия во всём API
выглядели одинаково.

| Запрос | Намерение |
|---|---|
| `GET /notes` | прочитать список |
| `GET /notes/12` | прочитать одну заметку |
| `POST /notes` | создать заметку |
| `PATCH /notes/12` | изменить часть полей |
| `DELETE /notes/12` | удалить заметку |

<div class="note">Сервер не помнит предыдущий запрос. Каждый запрос несёт всё, что нужно для его обработки. Заметки при этом хранятся: состояние ресурса и состояние сессии - разные вещи.</div>

---
layout: center
---

# Запрос и данные

Как запрос находит обработчик и откуда берутся значения.

---
layout: default
---

# HTTP-запрос без сетевых подробностей

<div class="http" style="font-size: 0.9em">
<span class="mth">POST</span> <span class="pth">/notes</span><br>
<span class="hdr">Content-Type: application/json</span><br><br>
<span class="bdy">{"title": "Книги", "text": "Достоевский, Толстой"}</span>
</div>

<div class="cards c2">
  <div class="card"><h3>метод и путь</h3><p>что сделать и с каким ресурсом</p></div>
  <div class="card"><h3>заголовки</h3><p>служебные сведения, например формат тела</p></div>
  <div class="card"><h3>query</h3><p>уточняет выборку: <span class="mono">/notes?limit=10</span></p></div>
  <div class="card"><h3>тело</h3><p>данные нового или изменяемого ресурса</p></div>
</div>

<div class="note">У запроса списка тела нет. Параметр <span class="mono">limit</span> стоит в адресе, а не в JSON.</div>

---
layout: default
---

# Метод и путь выбирают операцию

<div class="flow">
  <div class="card"><span class="tag http">GET</span> <span class="mono">/notes</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">list_notes()</span></div>
</div>

<div class="flow">
  <div class="card"><span class="tag http">POST</span> <span class="mono">/notes</span></div>
  <div class="arrow"></div>
  <div class="card"><span class="mono">create_note()</span></div>
</div>

Один адрес и разные методы ведут к разным функциям. Совпадения только по пути
недостаточно.

<div class="note">Маршрут - это пара «метод и шаблон пути». Обработчик - функция, которую выбрал маршрут.</div>

---
layout: default
---

# Path-параметр: адрес конкретной заметки

<div class="http" style="font-size: 1.05em">
<span class="mth">GET</span> <span class="pth">/notes/</span><span class="mark">12</span>
</div>

Шаблон маршрута записывают как <span class="mono">/notes/&#123;note_id&#125;</span>.
Фигурные скобки означают переменную часть, а имя внутри становится именем
параметра функции.

<div class="cards c2">
  <div class="card"><h3 class="mono">12</h3><p>идентификатор ресурса в этом запросе</p></div>
  <div class="card"><h3 class="mono">note_id</h3><p>имя переменной в шаблоне и сигнатуре</p></div>
</div>

<div class="note">Число в адресе не обязано совпадать с номером строки в таблице. Это идентификатор, который выбрал сервер.</div>

---
layout: default
---

# Query-параметр: уточняет выборку

<div class="http" style="font-size: 1.05em">
<span class="mth">GET</span> <span class="pth">/notes</span><span class="qry">?limit=10</span>
</div>

Знак <span class="mono">?</span> начинает query, а <span class="mono">&amp;</span>
разделяет параметры. Значение приходит текстом, но аннотация
<span class="mono">int</span> говорит FastAPI, во что его превратить.

<div class="cards c2">
  <div class="card"><h3 class="mono">/notes</h3><p>список заметок, без тела</p></div>
  <div class="card"><h3 class="mono">limit: int</h3><p>необязательный, по умолчанию 10</p></div>
</div>

<div class="note"><span class="mono">limit</span> относится к выборке. Значение по умолчанию срабатывает, когда параметра в адресе нет.</div>

---
layout: default
---

# Тело запроса: данные ресурса

<div class="http" style="font-size: 0.9em">
<span class="mth">POST</span> <span class="pth">/notes</span><br>
<span class="hdr">Content-Type: application/json</span><br><br>
<span class="bdy">{<br>
&nbsp;&nbsp;"title": "Книги",<br>
&nbsp;&nbsp;"text": "Достоевский, Толстой"<br>
}</span>
</div>

Тело несёт данные, которые клиент хочет создать или изменить.
Заголовок <span class="mono">Content-Type</span> сообщает, как эти байты
разбирать.

<div class="note">Адрес и метод остаются снаружи тела. Один и тот же JSON можно отправить по разным адресам, и смысл операции задаст маршрут.</div>

---
layout: default
---

# Декоратор и шаблон пути

<div class="http" style="font-size: 1.05em">
<span class="mth">@app.get</span>(<span class="pth">"/notes/&#123;note_id&#125;"</span>)
</div>

- <span class="mono">@app.get(...)</span> - декоратор. Он регистрирует следующую функцию как обработчик GET по этому пути. <span class="mono">app</span> - приложение, <span class="mono">get</span> - метод HTTP.
- <span class="mono">&#123;note_id&#125;</span> - переменная часть пути. Имя должно совпасть с именем параметра функции.

Декоратор связывает метод и путь с функцией. Шаблон делает часть пути переменной.

---
layout: default
---

# Аннотации задают источник

- <span class="mono">note_id: int</span> - параметр из пути. FastAPI превратит текст из адреса в целое число и проверит его.
- <span class="mono">limit: int</span> со значением по умолчанию 10 - параметр из query. Значение по умолчанию делает его необязательным.
- <span class="mono">note: NoteCreate</span> - тело запроса. Модель описывает поля JSON.

FastAPI выводит источник по сигнатуре: по шаблону пути, простому типу и модели.

---
layout: default
---

# Три источника данных в одном приложении

<div class="grid grid-cols-2 gap-6">
<div>

```python
@app.get("/notes")
def list_notes(limit: int = 10):
    ...

@app.get("/notes/{note_id}")
def read_note(note_id: int):
    ...

@app.post("/notes")
def create_note(note: NoteCreate):
    ...
```

</div>
<div>

| имя в сигнатуре | откуда | почему |
|---|---|---|
| `note_id` | path | совпадает с `{note_id}` |
| `limit` | query | простой тип вне пути, значение по умолчанию |
| `note` | body | тип-модель Pydantic |

</div>
</div>

Многоточия заменяют логику. Таблица показывает, откуда FastAPI берёт каждое
значение.

---
layout: center
---

# Схема и смысл

Что проверяет Pydantic и что остаётся прикладной логике.

---
layout: default
---

# Синтаксис модели: BaseModel и Field

- <span class="mono">BaseModel</span> - базовый класс Pydantic. Поля класса описывают JSON-объект.
- <span class="mono">title: str</span> - обязательное строковое поле. Без значения по умолчанию его нельзя пропустить.
- <span class="mono">Field(min_length=1, max_length=80)</span> - дополнительные ограничения значения.
- <span class="mono">NoteCreate</span> описывает вход, <span class="mono">NotePublic</span> - выход.

Модель объявляет форму данных. Проверка происходит при разборе запроса, до
вызова функции.

---
layout: default
---

# Модель входа NoteCreate

<div class="grid grid-cols-2 gap-6">
<div>

```python
class NoteCreate(BaseModel):
    title: str = Field(
        min_length=1, max_length=80
    )
    text: str
```

</div>
<div>

Тело запроса:

```json
{
  "title": "Книги",
  "text": "Достоевский, Толстой"
}
```

</div>
</div>

<div class="cards c2">
  <div class="card"><h3>title</h3><p>строка от 1 до 80 символов, обязательна</p></div>
  <div class="card"><h3>text</h3><p>строка, обязательна; длина не ограничена</p></div>
</div>

<div class="note">Схема проверяет форму. Она не знает, существует ли заметка с таким названием и можно ли её создать.</div>

---
layout: default
---

# Успешный ввод: JSON становится объектом

```python
@app.post("/notes")
def create_note(note: NoteCreate):
    title = note.title      # str
    text = note.text        # str
```

Обработчик получает готовый объект <span class="mono">NoteCreate</span>.
Разбирать словарь и проверять типы вручную не нужно.

<div class="note">Проверка уже прошла. Внутри функции значения имеют объявленные типы, а обязательные поля на месте.</div>

---
layout: default
clicks: 2
---

# Прогноз: тело без обязательного поля

Запрос: <span class="mono">POST /notes</span> с телом
<span class="mono">{"text": "Без заголовка"}</span>.

Сначала назовите статус и место, где остановится обработка.

<v-click>

```json
{"detail": [{"type": "missing", "loc": ["body", "title"],
             "msg": "Field required"}]}
```

</v-click>

<v-click>

Ответ 422. Функция <span class="mono">create_note</span> не вызвана: проверка
входа остановила запрос раньше. Тело ответа сокращено.

</v-click>

---
layout: default
clicks: 5
---

# Где именно остановился запрос

Один шаблон, три значения параметра.

<RequestJourney :step="$clicks" />

---
layout: default
clicks: 1
---

# Вход, хранение и ответ - разные наборы полей

<ModelBoundary :step="$clicks" />

---
layout: default
clicks: 2
---

# response_model проверяет и фильтрует

<span class="mono">response_model</span> - параметр декоратора. Он задаёт
модель, по которой FastAPI проверяет и сериализует возвращённое значение.
Схема отвечает за форму ответа. Права доступа и бизнес-правила она не проверяет.

<ModelBoundary :step="2 + $clicks" />

---
layout: default
---

# Создание: 201 и публичная схема

```python
@app.post("/notes", status_code=201, response_model=NotePublic)
def create_note(note: NoteCreate):
    ...
```

- <span class="mono">status_code=201</span> задаёт код успешного ответа.
- <span class="mono">response_model=NotePublic</span> задаёт публичные поля и проверку ответа.

Ответ:

```http
HTTP/1.1 201 Created
{"id": 13, "title": "Книги", "text": "Достоевский, Толстой"}
```

<div class="note">Код 201 стоит в статусной строке ответа, а не в JSON. Клиент читает его отдельно от тела.</div>

---
layout: default
---

# Предметная ошибка: 404

<div class="grid grid-cols-2 gap-6">
<div>

```python
@app.get("/notes/{note_id}",
         response_model=NotePublic)
def read_note(note_id: int):
    note = storage.get(note_id)
    if note is None:
        raise HTTPException(
            404, "Заметка не найдена"
        )
    return note
```

</div>
<div>

Ответ:

```http
HTTP/1.1 404 Not Found
{"detail": "Заметка не найдена"}
```

<span class="mono">HTTPException</span> - исключение FastAPI. Первый аргумент
задаёт статус, второй становится полем <span class="mono">detail</span>.

</div>
</div>

<div class="note">Эта ветка выполняется в обработчике. В описании контракта её пока нет. Без <span class="mono">responses</span> OpenAPI покажет только 200 и 422.</div>

---
layout: default
---

# Статус - часть контракта

| Случай | Код | Где возникает |
|---|---|---|
| чтение найдено | 200 | обработчик вернул данные |
| создание | 201 | обработчик вернул данные |
| удаление без тела | 204 | обработчик вернул пустой ответ |
| `note_id` не число | 422 | разбор параметра, до функции |
| нет `title` в теле | 422 | проверка модели, до функции |
| заметки нет | 404 | прикладная логика |
| непредвиденный сбой | 500 | обработчик или проверка ответа |

Клиент различает исход по коду. Текст сообщения нужен человеку, а не программе.

<div class="note">Ответ 200 с текстом ошибки ломает этот язык. Клиент верит коду.</div>

---
layout: center
---

# OpenAPI

Документ, который строится из объявлений, и интерфейсы для его просмотра.

---
layout: default
---

# Три уровня документации

<div class="cards c3">
  <div class="card">
    <div class="kicker">документ</div>
    <h3 class="mono">/openapi.json</h3>
    <p>пути, параметры, схемы и ответы</p>
  </div>
  <div class="card">
    <div class="kicker">интерфейс</div>
    <h3 class="mono">/docs</h3>
    <p>Swagger UI: операции можно раскрыть и выполнить</p>
  </div>
  <div class="card">
    <div class="kicker">интерфейс</div>
    <h3 class="mono">/redoc</h3>
    <p>ReDoc: тот же документ для чтения</p>
  </div>
</div>

Документ описывает интерфейс. Запуск сервиса и обработка запросов остаются
за приложением.

<div class="note doc">FastAPI 0.115.0 формирует документ с полем <span class="mono">openapi: 3.1.0</span>. Это версия формата документа. Сам стандарт OpenAPI развивается отдельно.</div>

---
layout: default
clicks: 5
---

# Описание строится из объявлений

Маршруты, аннотации, модели и <span class="mono">responses</span> попадают в
<span class="mono">/openapi.json</span>. Документ собирается из объявлений, а
Swagger UI и ReDoc только читают его.

<OpenApiProjection :step="$clicks" />

---
layout: default
---

# Чего в документе нет

<span class="mono">responses</span> - параметр декоратора. Это словарь
из кода ответа и описания для ответов, которых нет в обычной схеме возврата.

```python
@app.get(
    "/notes/{note_id}",
    response_model=NotePublic,
    responses={404: {"description": "Заметка не найдена"}},
)
```

<div class="cards c2">
  <div class="card"><h3>без responses</h3><p class="mono">200 · 422</p></div>
  <div class="card"><h3>с responses</h3><p class="mono">200 · 404 · 422</p></div>
</div>

422 появляется автоматически из описания параметров и тела. Предметный 404
автор объявляет отдельно. Сама ветка <span class="mono">HTTPException</span>
в документ не попадает.

<div class="note">Поведение во время работы от объявления не меняется. 404 возвращался и до него.</div>

---
layout: default
---

# Swagger UI: посмотреть и попробовать

<div class="mono small" style="margin-bottom: 0.35em">GET /notes/&#123;note_id&#125; · note_id: integer, path</div>

<img src="/swagger-get-resp.png" alt="Ответы Swagger UI для GET /notes с параметром note_id" style="width: 100%; border: 1px solid var(--c-line); border-radius: 6px" />

В ответах видны 200, 404 и 422. На странице операции есть Try it out: он отправляет настоящий запрос.

<div class="note">Swagger UI показывает описание. Соответствие реализации и контракта проверяют запросами.</div>

---
layout: center
---

# Ожидание

Что происходит с циклом событий, пока обработчик ждёт.

---
layout: default
---

# Напоминание: корутина и цикл событий

<span class="mono">async def</span> объявляет корутину. Вызов сам по себе тело не
выполняет. Корутину запускает цикл событий.

<span class="mono">await</span> приостанавливает корутину, пока ожидаемая
операция не готова. В это время цикл может продвигать другие задачи.

<div class="note wait">Уступает управление только <span class="mono">await</span>. Между двумя <span class="mono">await</span> корутина занимает цикл.</div>

---
layout: default
---

# def: работа уходит в пул потоков

FastAPI запускает <span class="mono">def</span>-обработчик в отдельном потоке
из пула. Цикл остаётся свободен и принимает новые запросы.

<ExecutionLanes :step="1" />

<div class="note">Пул ограничен. Когда все потоки заняты, новые задачи ждут очереди.</div>

---
layout: default
---

# async def: await освобождает цикл

Пока A ждёт сеть через <span class="mono">await</span>, цикл ведёт B. Оба
запроса ждут одну задержку, но не выстраиваются в очередь.

<ExecutionLanes :step="2" />

<div class="note">Это работает, если библиотека умеет ждать без блокировки. Асинхронный HTTP-клиент умеет, обычный <span class="mono">requests</span> - нет.</div>

---
layout: default
---

# Ловушка: time.sleep внутри async def

<span class="mono">time.sleep</span> останавливает поток, а в нём работает весь
цикл событий. Пока вызов не вернётся, цикл не обрабатывает другие запросы.

<ExecutionLanes :step="3" />

<div class="note"><span class="mono">async def</span> не делает вызываемый код асинхронным. Уступать управление умеет библиотека. <span class="mono">async def</span> создаёт функцию-корутину.</div>

---
layout: default
---

# Что сравнивать в эксперименте

Одинаковая задержка, один процесс, одинаковый набор запросов, прогрев и
повторы. Отдельно измеряют время одного ответа и всей группы.

<ExecutionLanes :step="4" />

<div class="note">Числа зависят от машины, пула и доли ожидания. Это свойство конкретного прогона.</div>

---
layout: default
clicks: 2
---

# Найдите ошибку

<div class="grid grid-cols-2 gap-6" style="align-items: start">
<div>

**1.** FastAPI сам делает приложение REST-сервисом: достаточно объявить
маршруты.

**2.**

```python
@app.get("/notes/{note_id}")
async def read_note(note_id: int):
    time.sleep(0.3)
    return {"id": note_id}
```

Сначала назовите ошибку в каждом случае и уровень, на котором она проявится.

</div>
<div class="card" style="min-height: 15em">

<div class="kicker">разбор</div>

<p v-if="$clicks === 0" class="muted small">Сначала сформулируйте ответ.</p>

<v-click>

**1.** REST - архитектурный стиль. FastAPI даёт механизм, но ресурсы, методы
и коды выбирает автор.

</v-click>

<v-click>

**2.** <span class="mono">time.sleep</span> блокирует цикл событий, и группа
запросов выстраивается в очередь. Синхронной библиотеке соответствует
<span class="mono">def</span>, асинхронной -
<span class="mono">await asyncio.sleep</span>.

</v-click>

</div>
</div>

---
layout: default
---

# Самостоятельно: GET /books

Спроектируйте чтение списка книг.

- адрес и query-параметр `limit`
- публичная схема ответа: какие поля видит клиент
- код успешного ответа
- один отказ и его код

Решение писать целиком не нужно. Достаточно описать запрос, ответ, ошибку
и место, где принимается решение.

---
layout: default
---

# Закрытие

<div class="cards c2">
  <div class="card">
    <div class="kicker">исполнение</div>
    <h3>запрос, операция, ответ</h3>
    <p>маршрут, проверка входа, прикладное решение, статус и JSON</p>
  </div>
  <div class="card">
    <div class="kicker">описание</div>
    <h3>объявления и OpenAPI</h3>
    <p><span class="mono">/openapi.json</span>, затем <span class="mono">/docs</span> и <span class="mono">/redoc</span></p>
  </div>
</div>

API - проверяемая граница между клиентом и прикладной логикой. Клиент видит
договор. Сервер отвечает за его исполнение.

<div class="note">Чего нет в описании, клиент не может считать обещанным.</div>

---
layout: center
---

# Для самостоятельного чтения

---
layout: default
---

# REST шире, чем CRUD

CRUD - четыре операции с ресурсом: создать, прочитать, изменить, удалить.

- stateless: сервер не хранит состояние сессии между запросами; каждый запрос несёт нужный контекст
- кэшируемость: ответ может быть помечен как кэшируемый; GET кэшируют чаще
- слоистость: клиент не знает, есть ли между ним и сервером прокси или шлюз
- единый интерфейс: ресурсы, представления и сообщения следуют общим правилам

CRUD-таблица покрывает практическую часть REST. Остальные ограничения важны
для распределённых систем и больших API.

---
layout: default
---

# Разбор входа и статусы

| Вход | Ответ FastAPI 0.115.0 |
|---|---|
| `?limit=десять` | 422, `int_parsing` |
| тело не JSON | 422, `json_invalid` |
| `title` длиной 81 | 422, `string_too_long` |
| `title` пустой | 422, `string_too_short` |

В HTTP код 400 означает, что запрос не удалось разобрать. FastAPI для ошибок
валидации параметров и тела использует 422. Это разные уровни. Один относится
к протоколу, второй к проверке данных.

<div class="note">В теле ошибки есть <span class="mono">loc</span> (где), <span class="mono">msg</span> (что) и <span class="mono">type</span> (вид ошибки).</div>

---
layout: default
---

# Ответ: модель и прямой Response

<span class="mono">response_model</span> проверяет обязательные поля и
отбрасывает лишние.

- Если обязательного поля нет, FastAPI возвращает 500. Тело ответа - общее `Internal Server Error`, без traceback.
- `JSONResponse` отправляет готовый JSON и обходит обычную проверку модели. Лишнее поле уйдёт клиенту.
- Прямой ответ нужен для особых случаев. Обход схемы ради удобства ломает контракт.

```python
return JSONResponse({"id": 1, "internal_flag": True})
```

---
layout: default
---

# OpenAPI и объявленные ответы

Фрагмент фактического <span class="mono">/openapi.json</span>. Тела ответов
опущены, коды и описания настоящие.

```json
"responses": {
  "200": {"description": "Successful Response"},
  "404": {"description": "Заметка не найдена"},
  "422": {"description": "Validation Error"}
}
```

<div class="cards c2">
  <div class="card">
    <h3 class="mono">POST /notes</h3>
    <p class="mono">201 · 422</p>
    <p>тело NoteCreate описано отдельной схемой</p>
  </div>
  <div class="card">
    <h3 class="mono">GET /notes/&#123;note_id&#125;</h3>
    <p class="mono">200 · 404 · 422</p>
    <p>404 добавлен через responses</p>
  </div>
</div>

<div class="note">UI показывает только объявленные ответы. Непредвиденный 500 появляется в описании после отдельной декларации.</div>

---
layout: default
---

# Фоновые задачи

<span class="mono">BackgroundTasks</span> позволяет запланировать небольшую
функцию после отправки ответа. Она выполняется в том же процессе.

<div class="cards c2">
  <div class="card">
    <h3>подходит</h3>
    <p>записать событие, отправить простое уведомление, обновить кэш</p>
  </div>
  <div class="card">
    <h3>не подходит</h3>
    <p>тяжёлая работа, критичные операции, повтор при сбое, отдельное масштабирование</p>
  </div>
</div>

<div class="note wait">Фоновая задача остаётся задачей в том же процессе. Для надёжной очереди нужны отдельные средства с повторами и своим жизненным циклом.</div>

---
layout: end
---

# Вопросы
