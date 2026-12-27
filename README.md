# Автотест для demoqa.com

Тест проверяет, что в таблице Book Store Application у автора Kyle Simpson указана книга You Don't Know JS.

## Шаги теста

1. Открыть demoqa.com
2. Кликнуть на карточку Book Store Application
3. Проверить, что в строке автора Kyle Simpson есть книга You Don't Know JS

## Технологии

- Playwright
- TypeScript
- Page Object Model

## Запуск

Нужен установленный Node.js.

```
npm install
npx playwright install
npx playwright test
```

Посмотреть отчёт:

```
npx playwright show-report
```

Запуск теста:

```
npx.cmd playwright test
```

## Структура

- `pages/HomePage.ts` — главная страница
- `pages/BookStorePage.ts` — страница с таблицей книг
- `tests/book-store.spec.ts` — тест
- `playwright.config.ts` - конфиг