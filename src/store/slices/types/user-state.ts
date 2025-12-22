import { User } from '@core/types';

export interface UserState {
  currentUser: User | null;
  isLoading: boolean;
  error: string | null;
}
