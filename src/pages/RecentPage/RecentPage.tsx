import { Heading } from '@/components/Heading';
import { Panel } from '@/components/Panel';
import { Text } from '@/components/Text';
import { formatDate } from '@/utils/format';
import { sortByRecent } from '@/utils/repos';
import { PushChart } from '@/widgets/PushChart';
import { RepoCard } from '@/widgets/RepoCard';

import type { RecentPageProps } from './RecentPage.types';

import styles from './RecentPage.module.css';

export function RecentPage({ repos }: RecentPageProps) {
  const recent = sortByRecent(repos).slice(0, 12);

  return (
    <div className={styles.activityStack}>
      <PushChart repos={repos} />
      <Panel>
        <Heading level={2}>Недавние обновления</Heading>
        <Text variant="muted">Последний push в каждом репозитории · до 12 репозиториев</Text>
        {recent.length ? (
          <ul className={styles.timeline}>
            {recent.map((repo) => (
              <li key={repo.id}>
                <time dateTime={repo.pushed_at}>{formatDate(repo.pushed_at)}</time>
                <RepoCard className={styles.timelineCard} repo={repo} />
              </li>
            ))}
          </ul>
        ) : (
          <Text variant="empty">Нет данных об обновлениях.</Text>
        )}
      </Panel>
    </div>
  );
}
