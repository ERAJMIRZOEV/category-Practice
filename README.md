Catalog (React + MUI + TanStack Query)

Учебное приложение со списком записей, поиском, добавлением, редактированием, удалением и страницей деталей. Интерфейс на трёх языках (RU / EN / TJ), на компонентах MUI.

В интерфейсе записи называются «категориями», но данные приходят из раздела Users нового API (id и name).

Стек
React + Vite
MUI (@mui/material, @mui/icons-material)
React Router DOM
TanStack Query (@tanstack/react-query)
Axios
Tailwind CSS v4 (для отступов и раскладки)
i18next + react-i18next
Запуск проекта
bash
npm install
npm run dev

Приложение открывается на http://localhost:5173.

Структура проекта
text
router/
├── public/
├── src/
│   ├── components/
│   │   ├── CategoryCard.jsx    # карточка: Подробнее, Изменить, Удалить
│   │   ├── container.jsx       # общий контейнер страницы
│   │   ├── DeleteModal.jsx     # окно подтверждения удаления (MUI Dialog)
│   │   ├── EditModal.jsx       # окно редактирования (MUI Dialog)
│   │   ├── FirstPage.jsx       # список, поиск, удаление, редактирование
│   │   ├── Header.jsx          # шапка, форма добавления, выбор языка
│   │   └── SecondPage.jsx      # детали записи по id (MUI Card)
│   ├── hooks/
│   │   └── useDebounce.js      # задержка поиска
│   ├── i18n/
│   │   ├── locales/
│   │   │   ├── ru.js
│   │   │   ├── en.js
│   │   │   └── tj.js
│   │   └── index.js            # настройка i18next
│   ├── App.jsx                 # маршруты и добавление записи
│   ├── theme.js                # тема MUI (кнопки без заглавных букв)
│   ├── index.css               # Tailwind, шрифт, анимация animate-rise
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
Маршруты
Путь	Страница
/	FirstPage: список карточек
/second/:id	SecondPage: детали записи
API

Базовый адрес: https://to-dos-api.softclub.tj/api/users

Действие	Запрос	Где используется
Список	GET /api/users	FirstPage (ответ: data.data)
Одна запись	GET /api/users/{id}	SecondPage (ответ без обёртки data)
Создать	POST /api/users с телом { name, age, status }	App.jsx
Изменить	PUT /api/users/{id} с телом { name, age, status }	FirstPage (через EditModal)
Удалить	DELETE /api/users/{id}	FirstPage (после подтверждения)
Правила API, которые важно учитывать
По умолчанию список возвращает только 10 записей.
age обязателен (1–120). При создании по умолчанию отправляется 18.
name: от 2 до 50 символов, иначе ответ 400.
PUT заменяет запись целиком: age и status берутся у выбранной записи ({ ...editing, name }).
Тело запроса отправляется как JSON (объект), иначе сервер отвечает 415.
Изменяющих запросов не более 120 в минуту, иначе ответ 429.
Возможности
Список карточек с поиском по названию. Поиск с задержкой (debounce 600 мс), чтобы фильтрация не запускалась на каждую букву.
Добавление записи из шапки, список обновляется через invalidateQueries.
Редактирование названия в модальном окне (PUT), кнопка сохранения блокируется при имени короче 2 символов и во время запроса.
Удаление с подтверждением в отдельном окне (DeleteModal), на время запроса кнопки блокируются.
Уведомления (MUI Snackbar) об успехе и ошибке при добавлении, редактировании и удалении.
Состояние загрузки (CircularProgress) и ошибки (Alert).
Страница деталей: карточка с первой буквой, ID и названием, кнопка «Назад» (navigate(-1)), плавное появление (animate-rise).
Переход с главной передаёт id в адресе и name через state.
Переключение языка RU / EN / TJ (MUI Select), выбор сохраняется в localStorage.
Все надписи и сообщения берутся из файлов переводов через t("блок.ключ").
Переводы

Тексты лежат в src/i18n/locales/ и разбиты на блоки: header, search, card, status, modal, secondPage, а также тексты уведомлений и окна подтверждения удаления.

Тема MUI

В src/theme.js задано, что текст кнопок не переводится в заглавные буквы (textTransform: "none"~~~~