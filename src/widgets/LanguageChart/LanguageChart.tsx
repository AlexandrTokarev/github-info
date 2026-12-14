import { Heading } from '@/components/Heading';
import { Panel } from '@/components/Panel';
import { Text } from '@/components/Text';
import { formatNumber } from '@/utils/format';
import { countLanguages } from '@/utils/repos';

import type { LanguageChartProps } from './LanguageChart.types';

import styles from './LanguageChart.module.css';

const colors = ['#2874be', '#70a9df', '#a9cdec', '#567d9f', '#c6d7e6'];

export function LanguageChart({ repos }: LanguageChartProps) {
  const languages = countLanguages(repos);
  const chartLanguages = languages.slice(0, 4);
  if (languages.length > 4) {
    chartLanguages.push(['Другие языки', languages.slice(4).reduce((sum, [, count]) => sum + count, 0)]);
  }

  return (
    <Panel>
      <Heading level={2}>Языки</Heading>
      <Text variant="muted">По основному языку каждого репозитория</Text>
      {chartLanguages.length ? (
        <>
          <div className={styles.languageBar} aria-hidden="true">
            {chartLanguages.map(([name, count], index) => (
              <span key={name} style={{ flexGrow: count, background: colors[index] }} />
            ))}
          </div>
          <ul className={styles.languages}>
            {chartLanguages.map(([name, count], index) => (
              <li key={name}>
                <span className={styles.dot} style={{ background: colors[index] }} />
                {name}
                <strong>
                  {formatNumber(count)} <small>{Math.round((count / repos.length) * 100)}%</small>
                </strong>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <Text variant="empty">Нет данных о языках.</Text>
      )}
    </Panel>
  );
}
