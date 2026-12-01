import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import styles from "./hero.module.css";
export function Hero() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to Astar</h1>
      <p className={styles.subtitle}>{siteConfig.tagline}</p>
    </div>
  );
}