# BloomMarket

BloomMarket — веб-додаток квіткового магазину на React + TypeScript.

## Технології

- React
- TypeScript
- Redux Toolkit
- React Router
- Vite
- Jest + Testing Library

## Запуск проєкту

```bash
npm install
npm run dev
```

## Запуск тестів

```bash
npm test
```

## Які тести покриті

- `src/components/flower-card/FlowerCard.test.tsx`
  - рендер кнопок `Детальніше` і `Купити`
  - наявність переходів на деталі через кнопку, картинку і заголовок
- `src/pages/catalog/CatalogPage.test.tsx`
  - показ товарів після loading
  - пошук за назвою
  - фільтрація за категорією
  - розширені фільтри: діапазон цін, мінімальний рейтинг, тільки в наявності
  - скидання фільтрів
- `src/pages/flower-details/FlowerDetailsPage.test.tsx`
  - відображення деталей товару
  - додавання товару в кошик з детальної сторінки
- `src/pages/cart/CartPage.test.tsx`
  - порожній стан кошика
  - тестове оформлення замовлення

## Основний функціонал

- Каталог квітів з mock-даними
- Пошук за назвою
- Фільтрація за категорією
- Сортування за ціною
- Детальна сторінка товару
- Loading state зі skeleton loader
