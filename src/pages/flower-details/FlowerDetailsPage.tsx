import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { flowersMock } from "../../data/flowers.mock";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { addToCart } from "../../store/cartSlice";
import { selectAllFlowers } from "../../store/flowersSlice";
import styles from "./FlowerDetailsPage.module.css";

export default function FlowerDetailsPage() {
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const allFlowers = useAppSelector(selectAllFlowers);
  const [addedMessage, setAddedMessage] = useState("");

  const flowerId = Number(id);

  const flower = useMemo(() => {
    return (
      allFlowers.find((item) => item.id === flowerId) ??
      flowersMock.find((item) => item.id === flowerId)
    );
  }, [allFlowers, flowerId]);

  if (!flower) {
    return (
      <section className={styles.notFoundWrapper}>
        <h2 className={styles.notFoundTitle}>Товар не знайдено</h2>
        <Link to="/" className={styles.backLink}>
          Повернутися до каталогу
        </Link>
      </section>
    );
  }

  const handleAddToCart = () => {
    if (!flower.inStock) {
      setAddedMessage("Товар тимчасово недоступний для замовлення");
      return;
    }

    dispatch(addToCart(flower));
    setAddedMessage("Товар додано в кошик");
  };

  return (
    <section className={styles.page}>
      <img className={styles.image} src={flower.image} alt={flower.title} />
      <div className={styles.content}>
        <h2 className={styles.title}>{flower.title}</h2>
        <p className={styles.description}>{flower.description}</p>
        <p className={styles.meta}>Категорія: {flower.category}</p>
        <p className={styles.meta}>Ціна: {flower.price} грн</p>
        <p className={styles.meta}>Рейтинг: {flower.rating.toFixed(1)}</p>
        <p className={flower.inStock ? styles.inStock : styles.outOfStock}>
          {flower.inStock ? "В наявності" : "Немає в наявності"}
        </p>

        <div className={styles.actions}>
          <button className={styles.secondaryButton} onClick={() => navigate("/")}>
            Повернутися до каталогу
          </button>
          <button
            className={styles.primaryButton}
            onClick={handleAddToCart}
            disabled={!flower.inStock}
          >
            Замовити
          </button>
        </div>
        {addedMessage ? <p className={styles.feedback}>{addedMessage}</p> : null}
      </div>
    </section>
  );
}
