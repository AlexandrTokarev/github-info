import type { IRepo } from '../types/repo';

export const sortByStars = (repos: IRepo[]) => [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count);

export const sortByRecent = (repos: IRepo[]) =>
  [...repos].filter((repo) => repo.pushed_at).sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));

export function countLanguages(repos: IRepo[]): [string, number][] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    const language = repo.language ?? 'Не указан';
    counts.set(language, (counts.get(language) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]);
}
