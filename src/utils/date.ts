import dayjs from 'dayjs';

export function fmtTime(time: string) {
  return dayjs(time).isValid() ? dayjs(time).format('YYYY-MM-DD HH:mm') : time;
}
