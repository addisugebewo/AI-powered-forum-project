import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";
import styles from "./NotFound.module.css";

export default function NotFound() {
  const { isAuthenticated } = useAuth();

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.code}>404</p>
        <h1>Page not found</h1>
        <p className={styles.message}>
          The page you requested does not exist or is not available.
        </p>
        <Link
          className={styles.link}
          to={isAuthenticated ? "/dashboard" : "/"}
        >
          {isAuthenticated ? "Go to Home" : "Go to Landing page"}
        </Link>
      </div>
    </main>
  );
}
