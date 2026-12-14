import { createContext, Dispatch, PropsWithChildren, SetStateAction, use, useState } from 'react';

import { pages } from '@/constants/page';
import { PageInfo, PageName } from '@/types/page';

type PageContextValue = {
  page: PageName;
  setPage: Dispatch<SetStateAction<PageName>>;
  resetPage(): void;
  pageInfo: PageInfo;
};

const PageContext = createContext<PageContextValue>({
  page: 'overview',
  setPage: () => {},
  resetPage() {},
  pageInfo: pages[0],
});

export const usePage = () => use(PageContext);

export const PageProvider = ({ children }: PropsWithChildren) => {
  const [page, setPage] = useState<PageName>('overview');

  const resetPage = () => setPage('overview');

  const pageInfo = pages.find((item) => item.key === page) ?? pages[0];

  return <PageContext.Provider value={{ page, setPage, resetPage, pageInfo }}>{children}</PageContext.Provider>;
};
