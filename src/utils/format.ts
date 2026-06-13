export function formatReleaseYear(date: string, locale = 'en-US') {
  if (!date) {
    return locale.startsWith('fa') ? 'به‌زودی' : 'TBA';
  }

  return new Intl.DateTimeFormat(locale, { year: 'numeric' }).format(new Date(date));
}

export function formatRuntime(minutes: number | null, locale = 'en-US') {
  if (!minutes) {
    return locale.startsWith('fa') ? 'زمان فیلم نامشخص است' : 'Runtime unavailable';
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  const formatter = new Intl.NumberFormat(locale);

  if (locale.startsWith('fa')) {
    return `${formatter.format(hours)} ساعت و ${formatter.format(remainingMinutes)} دقیقه`;
  }

  return `${formatter.format(hours)}h ${formatter.format(remainingMinutes)}m`;
}

export function formatRating(rating: number) {
  return rating.toFixed(1);
}
