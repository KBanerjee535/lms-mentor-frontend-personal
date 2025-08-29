import { format } from 'date-fns';

import appConfig from './appConfig';

export const dateFormatter = ({ date }: {  date?: string | null | number; }) => {
  try {
    if (date) {
      let dd = new Date(date);
      if (isNaN(dd.getDate())) {
        dd = new Date(Number(date));
      }

      return format(dd, appConfig.date.dateFormat);
    }
    return 'N/A';
  } catch (e: any) {
    console.log('date', e)
    return 'N/A';
  }
};
