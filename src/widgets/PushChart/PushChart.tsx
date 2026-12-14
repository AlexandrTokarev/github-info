import { Heading } from '@/components/Heading';
import { Panel, PanelTitle } from '@/components/Panel';
import { Text } from '@/components/Text';

import type { PushChartProps } from './PushChart.types';

import styles from './PushChart.module.css';

const monthLabel = new Intl.DateTimeFormat('ru-RU', { month: 'short', timeZone: 'UTC' });
const fullMonthLabel = new Intl.DateTimeFormat('ru-RU', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function PushChart({ repos }: PushChartProps) {
  const end = new Date();
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.pushed_at) continue;
    const month = repo.pushed_at.slice(0, 7);
    counts.set(month, (counts.get(month) ?? 0) + 1);
  }
  const months = Array.from({ length: 12 }, (_, index) => {
    const month = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() - 11 + index, 1));
    return { month, count: counts.get(month.toISOString().slice(0, 7)) ?? 0 };
  });
  const max = Math.max(1, ...months.map(({ count }) => count));

  return (
    <Panel>
      <PanelTitle>
        <Heading level={2}>Обновления репозиториев</Heading>
        <span className={styles.period}>12 месяцев</span>
      </PanelTitle>
      <Text variant="muted">По месяцу последнего push в каждом репозитории.</Text>
      {months.some(({ count }) => count > 0) ? (
        <ol className={styles.pushChart}>
          {months.map(({ month, count }) => (
            <li key={month.toISOString()} aria-label={`${fullMonthLabel.format(month)}: ${count}`}>
              <div className={styles.pushTrack} aria-hidden="true">
                <div className={styles.pushMark} style={{ height: `${(count / max) * 82}%` }}>
                  {count > 0 && <span>{count}</span>}
                </div>
              </div>
              <span className={styles.monthLabel} aria-hidden="true">
                {monthLabel.format(month).replace('.', '')}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <Text variant="empty">За этот период нет репозиториев с обновлениями.</Text>
      )}
    </Panel>
  );
}
