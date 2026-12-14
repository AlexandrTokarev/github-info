import { type SubmitEvent } from 'react';
import { SearchCodeIcon, SearchIcon } from 'lucide-react';

import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Input } from '@/components/Input';
import { Link } from '@/components/Link';
import { usePage } from '@/context/page';
import { useGitHub } from '@/hooks/useGithub';
import { useUrlSearch } from '@/hooks/useUrlSearch';

import styles from './Header.module.css';

export function Header() {
  const { searchParams, setParam } = useUrlSearch();
  const { setPage } = usePage();
  const { loading, loadProfile } = useGitHub();

  const login = searchParams.get('login');

  async function handleSearch(login: string) {
    const success = await loadProfile(login);

    if (success) {
      setPage('overview');
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (login && !loading) {
      void handleSearch(login);
    }
  }

  return (
    <header className={styles.topbar}>
      <Container className={styles.topbarInner}>
        <Link href="#/overview" className={styles.brand}>
          <span className={styles.brandIcon}>
            <SearchCodeIcon />
          </span>
          GitHub Lens
        </Link>
        <form onSubmit={handleSubmit} className={styles.search}>
          <SearchIcon size={19} strokeWidth={1.6} />
          <Input
            variant="embedded"
            className={styles.searchInput}
            aria-label="Имя пользователя GitHub"
            placeholder="Логин GitHub"
            value={login ?? ''}
            onChange={(event) => setParam('login', event.target.value)}
          />
          <Button type="submit" disabled={loading || !login}>
            {loading ? 'Загрузка…' : 'Найти профиль'}
          </Button>
        </form>
      </Container>
    </header>
  );
}
