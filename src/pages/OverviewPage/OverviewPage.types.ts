import type { IRepo } from '@/types/repo';
import type { IUser } from '@/types/user';

export type OverviewPageProps = {
  profile: IUser;
  repos: IRepo[];
};
