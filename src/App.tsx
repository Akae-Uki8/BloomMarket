import Header from "./components/header/Header";
import AppRoutes from "./routes/AppRoutes";
import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <AppRoutes />
      </main>
    </div>
  );
}
