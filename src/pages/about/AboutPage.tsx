import styles from "./AboutPage.module.css";

export default function AboutPage() {
  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h2 className={styles.title}>Про нас</h2>
        <p className={styles.lead}>
          BloomMarket - команда флористів, яка допомагає обирати квіти для
          важливих подій та щирих щоденних жестів.
        </p>
      </header>

      <div className={styles.content}>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>Наша місія</h3>
          <p className={styles.text}>
            Ми робимо замовлення квітів простим і приємним: від підбору букету
            до швидкої доставки по місту.
          </p>
        </article>

        <article className={styles.card}>
          <h3 className={styles.cardTitle}>Що для нас важливо</h3>
          <ul className={styles.list}>
            <li>свіжі сезонні квіти від перевірених постачальників;</li>
            <li>акуратна авторська збірка кожного букету;</li>
            <li>прозорий сервіс і турбота про кожного клієнта.</li>
          </ul>
        </article>
      </div>

      <article className={styles.developer}>
        <h3 className={styles.cardTitle}>Розробник</h3>
        <p className={styles.text}>Студентка групи 1КІ-25м Вареник Анна</p>
      </article>
    </section>
  );
}
