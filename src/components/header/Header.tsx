import { NavLink } from "react-router-dom";
import { useAppSelector } from "../../hooks";
import { selectCartItemsCount } from "../../store/cartSlice";
import styles from "./Header.module.css";

export default function Header() {
  const cartItemsCount = useAppSelector(selectCartItemsCount);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div>
          <h1 className={styles.title}>BloomMarket</h1>
          <p className={styles.tagline}>Квіти для особливих моментів</p>
        </div>
        <nav className={styles.nav}>
          <NavLink
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.activeLink : ""}`.trim()
            }
            to="/"
            end
          >
            Каталог
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.activeLink : ""}`.trim()
            }
            to="/about"
          >
            Про нас
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.activeLink : ""}`.trim()
            }
            to="/cart"
          >
            Кошик ({cartItemsCount})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
