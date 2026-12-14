import { ArrowRightIcon } from 'lucide-react';

import { Heading } from '@/components/Heading';
import { Link } from '@/components/Link';
import { Panel, PanelTitle } from '@/components/Panel';
import { Text } from '@/components/Text';
import { formatNumber } from '@/utils/format';
import { sortByStars } from '@/utils/repos';

import type { PopularReposProps } from './PopularRepos.types';

import styles from './PopularRepos.module.css';

export function PopularRepos({ repos }: PopularReposProps) {
  const top = sortByStars(repos).slice(0, 5);
  const maxStars = Math.max(1, top[0]?.stargazers_count ?? 0);

  return (
    <Panel className={styles.ranking}>
      <PanelTitle>
        <Heading level={2}>Популярные репозитории</Heading>
        <Link href="#/repos">
          Все репозитории <ArrowRightIcon size="1em" />
        </Link>
      </PanelTitle>
      <Text variant="muted">До пяти репозиториев по числу звёзд</Text>
      {top.length ? (
        <ol className={styles.rankChart}>
          {top.map((repo) => (
            <li key={repo.id}>
              <div className={styles.rankLabel}>
                <span>{repo.name}</span>
                <strong>{formatNumber(repo.stargazers_count)}</strong>
              </div>
              <div className={styles.rankTrack} aria-hidden="true">
                <span style={{ width: `${(repo.stargazers_count / maxStars) * 100}%` }} />
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <Text variant="empty">Репозитории не загружены.</Text>
      )}
    </Panel>
  );
}
