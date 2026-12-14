export interface IRepo {
  id: number;
  name: string;
  language: string | null;
  stargazers_count: number;
  description: string | null;
  html_url: string;
  forks_count: number;
  open_issues_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  topics: string[];
  default_branch: string;
  license: { name: string; spdx_id: string } | null;
  created_at: string;
}
