import { GITHUB_API } from '@/constants/github';
import { IRepo } from '@/types/repo';
import { IUser } from '@/types/user';
import { request } from '@/utils/request';

export const getUser = (userName: string) => {
  return request<IUser>({
    url: `${GITHUB_API}/users/${userName}`,
  });
};

export const getRepos = (url: string) => {
  return request<Array<IRepo>>({
    url,
  });
};

export const GitHubApi = {
  getUser,
  getRepos,
};
