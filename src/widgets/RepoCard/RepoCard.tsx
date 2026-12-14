import { ArrowUpRightIcon, StarIcon } from 'lucide-react';

import { Accordion } from '@/components/Accordion';
import { Link } from '@/components/Link';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';
import { formatDate, formatNumber } from '@/utils/format';

import type { RepoCardProps } from './RepoCard.types';

import styles from './RepoCard.module.css';

export function RepoCard({ repo, className }: RepoCardProps) {
  const details = [
    ['Форки', formatNumber(repo.forks_count)],
    ['Открытые задачи и PR', formatNumber(repo.open_issues_count)],
    ['Последний push', formatDate(repo.pushed_at)],
    ['Создан', formatDate(repo.created_at)],
    ['Основная ветка', repo.default_branch],
    ['Лицензия', repo.license?.spdx_id ?? 'Не указана'],
  ];
  const tags = [...(repo.fork ? ['Форк'] : []), ...(repo.archived ? ['Архив'] : []), ...(repo.topics ?? [])];

  return (
    <Accordion
      className={cn(styles.repoCard, className)}
      summary={<span className={styles.repoName}>{repo.name}</span>}
      accessory={
        <span className={styles.repoMeta}>
          {repo.language ?? 'Без языка'}{' '}
          <span>
            <StarIcon size="1em" fill="currentColor" aria-label="Звёзды" role="img" /> {formatNumber(repo.stargazers_count)}
          </span>
        </span>
      }
    >
      <Text>{repo.description || 'Описание отсутствует.'}</Text>
      <dl className={styles.repoDetails}>
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.tags}>
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {repo.html_url && (
        <Link className={styles.textLink} href={repo.html_url} target="_blank" rel="noreferrer">
          Открыть на GitHub <ArrowUpRightIcon size="1em" />
        </Link>
      )}
    </Accordion>
  );
}
