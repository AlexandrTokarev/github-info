import { ActivityIcon, BookMarkedIcon, LayoutGridIcon } from 'lucide-react';

import type { PageInfo } from '@/types/page';

export const pages = [
  { key: 'overview', label: 'Дашборд', description: 'Аудитория, языки и популярные проекты.', icon: LayoutGridIcon },
  { key: 'repos', label: 'Репозитории', description: 'Поиск и сведения о публичных репозиториях.', icon: BookMarkedIcon },
  { key: 'recent', label: 'Активность', description: 'Когда менялись публичные репозитории профиля.', icon: ActivityIcon },
] as const satisfies PageInfo[];
