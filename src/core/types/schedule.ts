import { WeekDay } from '@core/types/global.type';

export interface Schedule {
  days: WeekDay[];
  time: string;
  isRecurring: boolean;
}
