import { createContext, FC, PropsWithChildren, useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';

import { useUrlSearch } from '@/hooks/useUrlSearch';
import { GitHubApi } from '@/services/github';
import { IRepo } from '@/types/repo';
import { IUser } from '@/types/user';

export interface IReposState {
  isLoading: boolean;
  list: Array<IRepo>;
}

export interface IGitHubContext {
  profile: IUser | null;
  loadProfile: (userName: string) => Promise<boolean>;
  repos: Array<IRepo>;
  loading: boolean;
}

export const GitHubContext = createContext<IGitHubContext>({} as IGitHubContext);

export const GitHubProvider: FC<PropsWithChildren> = ({ children }) => {
  const [profile, setProfile] = useState<IUser | null>(null);
  const [repos, setRepos] = useState<Array<IRepo>>([]);
  const [loading, setLoading] = useState(false);
  const { searchParams } = useUrlSearch();

  const loadUserRepos = useCallback(async (user: IUser) => {
    setRepos([]);

    const { data, status, error } = await GitHubApi.getRepos(user.repos_url);

    if (status === 200 && data) {
      setRepos(data);
    } else {
      toast.error(error);
    }
  }, []);

  const loadProfile = useCallback(
    async (userName: string) => {
      setLoading(true);
      setProfile(null);
      setRepos([]);

      const { status, error, data } = await GitHubApi.getUser(userName);

      if (status === 200 && data) {
        setProfile(data);
        loadUserRepos(data);
        setLoading(false);

        return true;
      }

      setLoading(false);
      toast.error(error);
      return false;
    },
    [loadUserRepos],
  );

  useEffect(() => {
    const login = searchParams.get('login');

    if (login) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadProfile(login);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<IGitHubContext>(
    () => ({
      profile,
      loadProfile,
      repos,
      loading,
    }),
    [profile, loadProfile, repos, loading],
  );

  return <GitHubContext.Provider value={value}>{children}</GitHubContext.Provider>;
};
