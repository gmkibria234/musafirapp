import { create } from 'zustand';
import { User } from '../types';
import { resolveUserAccess } from '../utils/permissions';

interface AuthState {
  currentUser: User | null;
  login: (mobile: string, password: string) => User | null;
  logout: () => void;
  isAuthenticated: boolean;
}

const getStoredCurrentUser = (): User | null => {
  const stored = localStorage.getItem('currentUser');
  if (!stored) return null;
  try {
    const parsed = JSON.parse(stored) as User;
    return resolveUserAccess(parsed);
  } catch (error) {
    localStorage.removeItem('currentUser');
    return null;
  }
};

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: getStoredCurrentUser(),
  isAuthenticated: !!getStoredCurrentUser(),
  
  login: (mobile: string, password: string) => {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.mobile === mobile && u.password === password);
    
    if (user) {
      const normalizedUser = resolveUserAccess(user);
      const updatedUsers = users.map((u) =>
        u.id === normalizedUser.id ? normalizedUser : resolveUserAccess(u)
      );
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      localStorage.setItem('currentUser', JSON.stringify(normalizedUser));
      set({ currentUser: normalizedUser, isAuthenticated: true });
      return normalizedUser;
    }
    return null;
  },
  
  logout: () => {
    localStorage.removeItem('currentUser');
    set({ currentUser: null, isAuthenticated: false });
  },
}));
