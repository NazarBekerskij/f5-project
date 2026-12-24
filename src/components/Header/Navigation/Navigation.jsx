import { NAV_LINKS } from "../../../constants/navigation";

import styles from "./Navigation.module.css"

function Navigation() {
  return (
    <nav>
      <ul className={styles.list}>
        {NAV_LINKS.map(({ id, href, label }) => (
          <li key={id}>
            <a className={styles.link} href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
