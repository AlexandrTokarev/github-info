import { Container } from '@/components/Container';
import { Link } from '@/components/Link';
import { pages } from '@/constants/page';
import { usePage } from '@/context/page';

import styles from './Navigation.module.css';

export function Navigation() {
  const { page, setPage } = usePage();

  return (
    <Container>
      <nav className={styles.tabs} aria-label="Разделы профиля">
        {pages.map(({ key, label, icon: PageIcon }) => (
          <Link key={key} href="#" aria-current={page === key ? 'page' : undefined} onClick={() => setPage(key)}>
            <PageIcon size={19} strokeWidth={1.6} />
            {label}
          </Link>
        ))}
      </nav>
    </Container>
  );
}
