export const noteCreate = {
  title: 'NoteCreate',
  caption: 'вход, тело POST',
  fields: [
    { name: 'title', type: 'str', note: '1..80' },
    { name: 'text', type: 'str', note: 'обязательное' },
  ],
}

export const storedNote = {
  title: 'Запись в памяти',
  caption: 'внутреннее представление',
  fields: [
    { name: 'id', type: 'int', note: 'присваивает хранилище' },
    { name: 'title', type: 'str', note: '' },
    { name: 'text', type: 'str', note: '' },
    { name: 'internal_flag', type: 'bool', note: 'служебное поле' },
  ],
}

export const notePublic = {
  title: 'NotePublic',
  caption: 'публичный ответ',
  fields: [
    { name: 'id', type: 'int', note: '' },
    { name: 'title', type: 'str', note: '' },
    { name: 'text', type: 'str', note: '' },
  ],
}

export const journeyRows = [
  {
    key: 'abc',
    url: 'GET /notes/abc',
    parse: 'note_id: int → ошибка',
    parseOk: false,
    handler: 'не вызван',
    handlerOk: false,
    response: '422',
    responseOk: false,
    handlerStep: 2,
    responseStep: 3,
  },
  {
    key: 'missing',
    url: 'GET /notes/999',
    parse: 'note_id = 999',
    parseOk: true,
    handler: 'поиск не нашёл',
    handlerOk: false,
    response: '404',
    responseOk: false,
    handlerStep: 3,
    responseStep: 4,
  },
  {
    key: 'found',
    url: 'GET /notes/12',
    parse: 'note_id = 12',
    parseOk: true,
    handler: 'заметка найдена',
    handlerOk: true,
    response: '200',
    responseOk: true,
    handlerStep: 3,
    responseStep: 5,
  },
]

export const journeyNotes = [
  'Три запроса подходят к одному шаблону /notes/{note_id}.',
  'Метод и путь совпали у всех трёх. Выбран один обработчик.',
  'При разборе параметра abc не превращается в int. Ответ 422, функция не вызвана.',
  'Обработчик ищет 999, не находит запись и возвращает 404.',
  'Заметка 12 найдена, обработчик вернул объект, ответ 200.',
  '422 и 404 возникают на разных этапах. Клиент видит разные коды, сервер проходит разные проверки.',
]
