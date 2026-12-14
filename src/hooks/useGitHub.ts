import { use } from 'react';

import { GitHubContext } from '@/context/github';

export const useGitHub = () => {
  return use(GitHubContext);
};
