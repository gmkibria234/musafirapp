import { User } from '../types';
import {
  getDefaultAllowedPages,
  resolveUsersAccess,
  resolveUserAccess,
} from './permissions';

const persistUsers = (users: User[]) => {
  localStorage.setItem('users', JSON.stringify(users));
};

export const initializeDefaultData = () => {
  const storedUsers = JSON.parse(localStorage.getItem('users') || '[]') as User[];

  if (storedUsers.length === 0) {
    const defaultAdmin: User = {
      id: '1',
      name: 'Administrator',
      mobile: '01773342344',
      password: 'admin1234',
      role: 'partner',
      createdAt: new Date().toISOString(),
      allowedPages: getDefaultAllowedPages('partner'),
    };

    persistUsers([defaultAdmin]);
  } else {
    const normalizedUsers = resolveUsersAccess(storedUsers);
    persistUsers(normalizedUsers);
  }

  const storedCurrentUser = localStorage.getItem('currentUser');
  if (storedCurrentUser) {
    try {
      const parsed = JSON.parse(storedCurrentUser) as User;
      const normalized = resolveUserAccess(parsed);
      localStorage.setItem('currentUser', JSON.stringify(normalized));
    } catch (error) {
      localStorage.removeItem('currentUser');
    }
  }

  if (!localStorage.getItem('dues')) {
    localStorage.setItem('dues', '[]');
  }
};
