import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotalPrice,
  selectIsCartEmpty,
} from "../../store/cartSlice";
import styles from "./CartPage.module.css";

type CheckoutState = "idle" | "processing" | "success";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotalPrice);
  const isCartEmpty = useAppSelector(selectIsCartEmpty);
  const [checkoutState, setCheckoutState] = useState<CheckoutState>("idle");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const isProcessing = checkoutState === "processing";

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const handleCheckout = () => {
    if (isCartEmpty || isProcessing) {
      return;
    }

    setCheckoutState("processing");

    window.setTimeout(() => {
      const randomPart = Math.floor(100000 + Math.random() * 900000);
      setOrderNumber(`TEST-${randomPart}`);
      dispatch(clearCart());
      setCheckoutState("success");
    }, 1000);
  };

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h2 className={styles.title}>Кошик</h2>
        <p className={styles.description}>
          Тестовий режим оформлення: оплата не виконується, замовлення
          створюється лише для демонстрації.
        </p>
      </header>

      {isCartEmpty ? (
        <div className={styles.empty}>
          {checkoutState === "success" && orderNumber ? (
            <p className={styles.successText}>
              Замовлення {orderNumber} оформлено у тестовому режимі.
            </p>
          ) : null}
          <p className={styles.emptyTitle}>Ваш кошик порожній</p>
          <Link className={styles.backLink} to="/">
            Перейти до каталогу
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.items}>
            {items.map((item) => (
              <article key={item.flower.id} className={styles.item}>
                <img
                  className={styles.itemImage}
                  src={item.flower.image}
                  alt={item.flower.title}
                />
                <div className={styles.itemContent}>
                  <h3 className={styles.itemTitle}>{item.flower.title}</h3>
                  <p className={styles.itemMeta}>{item.flower.price} грн за шт.</p>
                  <div className={styles.controls}>
                    <button
                      className={styles.controlButton}
                      onClick={() => dispatch(decreaseQuantity(item.flower.id))}
                    >
                      -
                    </button>
                    <span className={styles.quantity}>{item.quantity}</span>
                    <button
                      className={styles.controlButton}
                      onClick={() => dispatch(increaseQuantity(item.flower.id))}
                    >
                      +
                    </button>
                    <button
                      className={styles.removeButton}
                      onClick={() => dispatch(removeFromCart(item.flower.id))}
                    >
                      Видалити
                    </button>
                  </div>
                </div>
                <p className={styles.itemTotal}>
                  {item.flower.price * item.quantity} грн
                </p>
              </article>
            ))}
          </div>

          <aside className={styles.summary}>
            <h3 className={styles.summaryTitle}>Підсумок</h3>
            <p className={styles.summaryLine}>Позицій: {totalItems}</p>
            <p className={styles.summaryTotal}>Разом: {total} грн</p>
            <button
              className={styles.checkoutButton}
              onClick={handleCheckout}
              disabled={isProcessing}
            >
              {isProcessing ? "Оформлення..." : "Оформити замовлення (тест)"}
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
