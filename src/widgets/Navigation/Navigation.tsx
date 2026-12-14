import { Container } from '@/components/Container';
import { pages } from '@/constants/page';
import { usePage } from '@/context/page';

import styles from './Navigation.module.css';

export function Navigation() {
  const { page, setPage } = usePage();

  return (
    <Container>
      <nav className={styles.tabs} aria-label="Разделы профиля">
        {pages.map(({ key, label, icon: Icon }) => (
          <a key={key} href="#" aria-current={page === key ? 'page' : undefined} onClick={() => setPage(key)}>
            <Icon size={19} strokeWidth={1.6} />
            {label}
          </a>
        ))}
      </nav>
    </Container>
  );
}
