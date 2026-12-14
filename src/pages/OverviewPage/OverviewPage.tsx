import { Text } from '@/components/Text';
import { formatNumber } from '@/utils/format';
import { LanguageChart } from '@/widgets/LanguageChart';
import { PopularRepos } from '@/widgets/PopularRepos';
import { PushChart } from '@/widgets/PushChart';

import type { OverviewPageProps } from './OverviewPage.types';

import styles from './OverviewPage.module.css';

export function OverviewPage({ profile, repos }: OverviewPageProps) {
  const stats = [
    ['Публичные репозитории', profile.public_repos],
    ['Звёзды в репозиториях', repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)],
    ['Подписчики', profile.followers],
    ['Форки репозиториев', repos.reduce((sum, repo) => sum + repo.forks_count, 0)],
  ] as const;

  return (
    <>
      <div className={styles.stats}>
        {stats.map(([label, value]) => (
          <div key={label} className={styles.stat}>
            <Text as="span" variant="muted">
              {label}
            </Text>
            <strong>{formatNumber(value)}</strong>
          </div>
        ))}
      </div>
      <div className={styles.dashboard}>
        <PushChart repos={repos} />
        <LanguageChart repos={repos} />
        <PopularRepos repos={repos} />
      </div>
    </>
  );
}
