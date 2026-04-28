import { Link } from "react-router-dom";
import { useAppDispatch } from "../../hooks";
import { addToCart } from "../../store/cartSlice";
import type { Flower } from "../../types/flower";
import styles from "./FlowerCard.module.css";

interface Props {
  flower: Flower;
}

export default function FlowerCard({ flower }: Props) {
  const dispatch = useAppDispatch();
  const detailsPath = `/flowers/${flower.id}`;

  return (
    <article className={styles.card}>
      <Link className={styles.imageLink} to={detailsPath}>
        <img className={styles.image} src={flower.image} alt={flower.title} />
      </Link>
      <div className={styles.content}>
        <h3 className={styles.title}>
          <Link className={styles.titleLink} to={detailsPath}>
            {flower.title}
          </Link>
        </h3>
        <p className={styles.meta}>{flower.category}</p>
        <p className={styles.price}>{flower.price} грн</p>
        <p className={styles.rating}>Рейтинг: {flower.rating.toFixed(1)}</p>
        <p className={flower.inStock ? styles.inStock : styles.outOfStock}>
          {flower.inStock ? "В наявності" : "Немає в наявності"}
        </p>
      </div>
      <div className={styles.actions}>
        <Link className={styles.detailsButton} to={detailsPath}>
          Детальніше
        </Link>
        <button
          className={styles.buyButton}
          onClick={() => dispatch(addToCart(flower))}
          disabled={!flower.inStock}
        >
          Купити
        </button>
      </div>
    </article>
  );
}
