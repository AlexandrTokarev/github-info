import { Container } from '@/components/Container';
import { Heading } from '@/components/Heading';
import { Text } from '@/components/Text';
import { usePage } from '@/context/page';
import { useGitHub } from '@/hooks/useGithub';
import { OverviewPage } from '@/pages/OverviewPage';
import { RecentPage } from '@/pages/RecentPage';
import { ReposPage } from '@/pages/ReposPage';
import { Navigation } from '@/widgets/Navigation';
import { ProfileHeader } from '@/widgets/ProfileHeader';

import styles from './AppContent.module.css';

const AppContent = () => {
  const { page, pageInfo } = usePage();
  const { profile, repos, loading } = useGitHub();

  return (
    <main>
      {loading && (
        <Text className={styles.notice} role="status">
          Загружаем профиль и репозитории…
        </Text>
      )}

      {profile ? (
        <>
          <div className={styles.profileBand}>
            <ProfileHeader profile={profile} />
            <Navigation />
          </div>
          <Container className={styles.pageBody}>
            <div className={styles.pageHeading}>
              <Heading level={1}>{pageInfo.label}</Heading>
              <Text variant="muted">{pageInfo.description}</Text>
            </div>
            {page === 'overview' && <OverviewPage profile={profile} repos={repos} />}
            {page === 'repos' && <ReposPage key={profile.login} repos={repos} />}
            {page === 'recent' && <RecentPage repos={repos} />}
          </Container>
        </>
      ) : !loading ? (
        <Container className={styles.pageBody}>
          <Text variant="empty">Введите логин GitHub, чтобы посмотреть профиль и репозитории.</Text>
        </Container>
      ) : null}
    </main>
  );
};

export { AppContent };
