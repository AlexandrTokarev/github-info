const numberFormatter = new Intl.NumberFormat('ru-RU');

export const formatNumber = (value: number) => numberFormatter.format(value);

export const formatDate = (value: string) =>
  value
    ? new Date(value).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : '—';
