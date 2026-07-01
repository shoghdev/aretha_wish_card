import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ru';
import 'dayjs/locale/hy-am';

dayjs.extend(relativeTime);

export const formatRelativeTime = (date: string, locale: string): string => {
  const normalizedLocale = locale === 'am' ? 'hy-am' : locale;
  return dayjs(date).locale(normalizedLocale).fromNow();
};
