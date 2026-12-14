import { useState } from 'react';

import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Panel } from '@/components/Panel';
import { Select } from '@/components/Select';
import { Text } from '@/components/Text';
import { countLanguages, sortByStars } from '@/utils/repos';
import { RepoCard } from '@/widgets/RepoCard';

import type { RepoSort, ReposPageProps } from './ReposPage.types';

import styles from './ReposPage.module.css';

const PAGE_SIZE = 12;

export function ReposPage({ repos }: ReposPageProps) {
  const [filter, setFilter] = useState('');
  const [language, setLanguage] = useState('');
  const [sort, setSort] = useState<RepoSort>('stars');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const languages = countLanguages(repos);

  const sorted =
    sort === 'recent'
      ? [...repos].sort((a, b) => (b.pushed_at ?? '').localeCompare(a.pushed_at ?? ''))
      : sort === 'name'
        ? [...repos].sort((a, b) => a.name.localeCompare(b.name))
        : sortByStars(repos);

  const search = filter.trim().toLowerCase();
  const filtered = sorted.filter(
    (repo) =>
      (!language || (repo.language ?? 'Не указан') === language) &&
      `${repo.name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')}`.toLowerCase().includes(search),
  );

  return (
    <Panel>
      <div className={styles.filters}>
        <Input
          className={styles.query}
          aria-label="Поиск по репозиториям"
          placeholder="Название, описание или тема"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setLimit(PAGE_SIZE);
          }}
        />
        <Select
          aria-label="Язык"
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value);
            setLimit(PAGE_SIZE);
          }}
        >
          <option value="">Все языки</option>
          {languages.map(([name]) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Select>
        <Select
          aria-label="Сортировка"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value as RepoSort);
            setLimit(PAGE_SIZE);
          }}
        >
          <option value="stars">По звёздам</option>
          <option value="recent">По последнему push</option>
          <option value="name">По названию</option>
        </Select>
      </div>
      <Text variant="muted">Найдено: {filtered.length}</Text>
      {filtered.length ? (
        filtered.slice(0, limit).map((repo) => <RepoCard key={repo.id} repo={repo} />)
      ) : (
        <Text variant="empty">Репозиториев по этому запросу нет.</Text>
      )}
      {filtered.length > limit && (
        <Button variant="secondary" className={styles.more} onClick={() => setLimit((prev) => prev + PAGE_SIZE)}>
          Показать ещё
        </Button>
      )}
    </Panel>
  );
}
