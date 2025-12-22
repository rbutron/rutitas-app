import { Child } from '@core/types/child';
import { UserRole } from '@core/types/global.type';

export interface User {
  id: string;
  typeId: string;
  email: string;
  name: string;
  lastname: string;
  areaCode: string;
  phone: string;
  role: UserRole;
  children: Child[];
  isOnline: boolean;
  avatar?: string;
}
