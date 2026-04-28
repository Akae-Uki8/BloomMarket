import { ChangeEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  resetFilters,
  selectInStockOnly,
  selectMaxPrice,
  selectMinPrice,
  selectMinRating,
  selectSearchQuery,
  selectSelectedCategory,
  selectSortOrder,
  setInStockOnly,
  setMaxPrice,
  setMinPrice,
  setMinRating,
  setSearchQuery,
  setSelectedCategory,
  setSortOrder,
  type SortOrder,
} from "../../store/flowersSlice";
import styles from "./SearchFilter.module.css";

const categories = [
  "",
  "Букети",
  "Тюльпани",
  "Композиції",
  "Кімнатні рослини",
  "Сухоцвіти",
];

export default function SearchFilter() {
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector(selectSearchQuery);
  const selectedCategory = useAppSelector(selectSelectedCategory);
  const minPrice = useAppSelector(selectMinPrice);
  const maxPrice = useAppSelector(selectMaxPrice);
  const inStockOnly = useAppSelector(selectInStockOnly);
  const minRating = useAppSelector(selectMinRating);
  const sortOrder = useAppSelector(selectSortOrder);

  const onSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(event.target.value));
  };

  const onCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSelectedCategory(event.target.value));
  };

  const onSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSortOrder(event.target.value as SortOrder));
  };

  const onMinPriceChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setMinPrice(event.target.value));
  };

  const onMaxPriceChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setMaxPrice(event.target.value));
  };

  const onInStockChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setInStockOnly(event.target.checked));
  };

  const onMinRatingChange = (event: ChangeEvent<HTMLSelectElement>) => {
    dispatch(setMinRating(Number(event.target.value)));
  };

  return (
    <section className={styles.controls}>
      <label className={styles.control}>
        <span className={styles.label}>Пошук</span>
        <input
          className={styles.input}
          type="text"
          placeholder="Введіть назву квітів"
          value={searchQuery}
          onChange={onSearchChange}
        />
      </label>

      <label className={styles.control}>
        <span className={styles.label}>Категорія</span>
        <select
          className={styles.select}
          value={selectedCategory}
          onChange={onCategoryChange}
        >
          <option value="">Усі категорії</option>
          {categories
            .filter((category) => category !== "")
            .map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
        </select>
      </label>

      <label className={styles.control}>
        <span className={styles.label}>Сортування</span>
        <select className={styles.select} value={sortOrder} onChange={onSortChange}>
          <option value="default">Без сортування</option>
          <option value="asc">Спочатку дешевші</option>
          <option value="desc">Спочатку дорожчі</option>
        </select>
      </label>

      <label className={styles.control}>
        <span className={styles.label}>Ціна від</span>
        <input
          className={styles.input}
          type="number"
          min={0}
          placeholder="0"
          value={minPrice}
          onChange={onMinPriceChange}
        />
      </label>

      <label className={styles.control}>
        <span className={styles.label}>Ціна до</span>
        <input
          className={styles.input}
          type="number"
          min={0}
          placeholder="2000"
          value={maxPrice}
          onChange={onMaxPriceChange}
        />
      </label>

      <label className={styles.control}>
        <span className={styles.label}>Рейтинг</span>
        <select
          className={styles.select}
          value={String(minRating)}
          onChange={onMinRatingChange}
        >
          <option value="0">Будь-який рейтинг</option>
          <option value="4">Від 4.0</option>
          <option value="4.5">Від 4.5</option>
          <option value="4.8">Від 4.8</option>
        </select>
      </label>

      <label className={`${styles.control} ${styles.checkboxControl}`}>
        <span className={styles.label}>Наявність</span>
        <span className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={onInStockChange}
          />
          Лише в наявності
        </span>
      </label>

      <div className={styles.control}>
        <span className={styles.label}>Дії</span>
        <button
          type="button"
          className={styles.resetButton}
          onClick={() => dispatch(resetFilters())}
        >
          Скинути фільтри
        </button>
      </div>
    </section>
  );
}
