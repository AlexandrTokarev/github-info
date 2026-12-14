import type { IRepo } from '@/types/repo';

export type ReposPageProps = { repos: IRepo[] };

export type RepoSort = 'stars' | 'recent' | 'name';
