import { useEffect } from "react";
import FlowerCard from "../../components/flower-card/FlowerCard";
import FlowerSkeleton from "../../components/loader/FlowerSkeleton";
import SearchFilter from "../../components/search-filter/SearchFilter";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  selectFilteredFlowers,
  selectLoading,
  setLoading,
} from "../../store/flowersSlice";
import styles from "./CatalogPage.module.css";

export default function CatalogPage() {
  const dispatch = useAppDispatch();
  const flowers = useAppSelector(selectFilteredFlowers);
  const loading = useAppSelector(selectLoading);

  useEffect(() => {
    dispatch(setLoading(true));

    const timeoutId = window.setTimeout(() => {
      dispatch(setLoading(false));
    }, 850);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [dispatch]);

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h2 className={styles.title}>Каталог квітів</h2>
        <p className={styles.description}>
          BloomMarket пропонує авторські букети, стильні композиції та кімнатні
          рослини для особливих подій і щоденної радості.
        </p>
      </header>

      <SearchFilter />

      {loading ? (
        <FlowerSkeleton count={8} />
      ) : flowers.length > 0 ? (
        <div className={styles.grid}>
          {flowers.map((flower) => (
            <FlowerCard key={flower.id} flower={flower} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Товари не знайдено</p>
      )}
    </section>
  );
}
