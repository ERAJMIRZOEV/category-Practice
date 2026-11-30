# Categories CRUD (React + TanStack Query + i18next)

Приложение для просмотра, создания, редактирования, удаления и поиска категорий с поддержкой переключения языка (`RU / EN`) и страницей деталей категории.

## Стек
- React + Vite
- React Router DOM
- TanStack Query (`@tanstack/react-query`) + Devtools
- `i18next` + `react-i18next`
- Axios
- Tailwind CSS

## Запуск проекта
```bash
npm install
npm run dev
```

## Структура проекта
```text
router/
├── public/
├── src/
│   ├── api/
│   │   └── categories.js          # 5 запросов к /api/categories (GET, POST, PUT, DELETE, GET /:id)
│   ├── i18n/
│   │   ├── index.js               # инициализация i18next
│   │   └── locales/
│   │       ├── ru.json            # русский словарь
│   │       └── en.json            # английский словарь
│   ├── components/
│   │   ├── Header.jsx             # шапка с градиентом, навигацией и переключателем языка
│   │   ├── LanguageSwitcher.jsx   # переключатель RU / EN
│   │   ├── CategoryForm.jsx       # панель добавления / редактирования категории
│   │   └── CategoryItem.jsx       # карточка категории с кнопками Info, Изменить, Удалить
│   ├── pages/
│   │   ├── FirstPage.jsx          # добавление, поиск и сетка категорий (3 колонки на десктопе)
│   │   └── SecondPage.jsx         # карточка выбранной категории и кнопка «← Назад»
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── README.md
└── vite.config.js
```

## Дизайн-система (ориентир на экран 1535px)
- **Фон страницы:** `#f1f5f9`, карточки и поля: `#ffffff`
- **Основной градиент (шапка, «Добавить», «Info»):** `#4f46e5 → #2563eb`
- **Кнопки действий:** «Изменить» (`#fffbeb` / `#b45309`), «Удалить» (`#fff1f2` / `#e11d48`)
- **Скругления:** панель добавления — `24px`, карточки и блок деталей — `28px`, кнопки и поля — `999px` (pill)
- **Контейнеры на 1535px:** `FirstPage` — `1024px` (сетка карточек `328×260`, шаг `20px`), `SecondPage` — `640px` (карточка `640×356`)

## API эндпоинты
Базовый URL: `https://to-dos-api.softclub.tj/api/categories`

- `GET /api/categories` — список всех категорий
- `GET /api/categories/{categoryId}` — одна категория по ID
- `POST /api/categories` — создать категорию (`{ "name": "..." }`)
- `PUT /api/categories` — обновить категорию (`{ "id": 1, "name": "..." }`)
- `DELETE /api/categories?id={categoryId}` — удалить категорию
````[cite: 2, 3, 4, 5, 6, 7, 9, 10]