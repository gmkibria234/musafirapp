import { User, UserRole } from '../types';

export interface PageOption {
  key: string;
  label: string;
  path: string;
  description: string;
}

export const PAGE_OPTIONS: PageOption[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    description: 'Overview of key business metrics and activity',
  },
  {
    key: 'income',
    label: 'Income',
    path: '/income',
    description: 'Manage and review daily income entries',
  },
  {
    key: 'expenses',
    label: 'Expenses',
    path: '/expenses',
    description: 'Track operational expenses and spending',
  },
  {
    key: 'due',
    label: 'Due',
    path: '/due',
    description: 'Monitor outstanding customer or vendor dues',
  },
  {
    key: 'dividends',
    label: 'Dividends',
    path: '/dividends',
    description: 'Distribute dividends to partners automatically by share percentage',
  },
  {
    key: 'items',
    label: 'Item List',
    path: '/items',
    description: 'Maintain the restaurant menu and pricing',
  },
  {
    key: 'partners',
    label: 'Partners',
    path: '/partners',
    description: 'Monitor partner profiles and investments',
  },
  {
    key: 'staff',
    label: 'Staff',
    path: '/staff',
    description: 'Manage staff directory, roles, and salaries',
  },
  {
    key: 'reports',
    label: 'Reports',
    path: '/reports',
    description: 'Analyze financial trends and export reports',
  },
  {
    key: 'users',
    label: 'Users',
    path: '/users',
    description: 'Administer user accounts and credentials',
  },
  {
    key: 'settings',
    label: 'Settings',
    path: '/settings',
    description: 'Configure appearance, roles, and preferences',
  },
];

const managerDefaults = ['dashboard', 'income', 'expenses', 'due', 'items', 'staff'];
const partnerDefaults = PAGE_OPTIONS.map((option) => option.key);
const routeToKeyMap = PAGE_OPTIONS.reduce<Record<string, string>>((acc, option) => {
  acc[option.path] = option.key;
  return acc;
}, {});

export const ROLE_DEFAULT_PAGES: Record<UserRole, string[]> = {
  manager: managerDefaults,
  partner: partnerDefaults,
};

export type UserWithAccess = User & { allowedPages: string[] };

const validPageKeys = new Set(PAGE_OPTIONS.map((option) => option.key));

export const normalizeAllowedPages = (role: UserRole, allowedPages?: string[]): string[] => {
  const sanitized = (allowedPages || []).filter((key) => validPageKeys.has(key));
  if (sanitized.length === 0) {
    return [...ROLE_DEFAULT_PAGES[role]];
  }
  const uniqueOrdered = PAGE_OPTIONS.filter((option) => sanitized.includes(option.key)).map((option) => option.key);
  return uniqueOrdered.length ? uniqueOrdered : [...ROLE_DEFAULT_PAGES[role]];
};

export const resolveUserAccess = (user: User): UserWithAccess => ({
  ...user,
  allowedPages: normalizeAllowedPages(user.role, user.allowedPages),
});

export const resolveUsersAccess = (users: User[]): UserWithAccess[] =>
  users.map((user) => resolveUserAccess(user));

export const getDefaultAllowedPages = (role: UserRole): string[] => [...ROLE_DEFAULT_PAGES[role]];

export const getFirstAllowedPage = (user?: User | null): string => {
  if (!user) return '/dashboard';
  const resolved = resolveUserAccess(user);
  const firstKey = resolved.allowedPages[0];
  const matchedOption = PAGE_OPTIONS.find((option) => option.key === firstKey);
  return matchedOption?.path || '/dashboard';
};

export const isRouteAllowed = (user: User | null, routePath: string): boolean => {
  if (!user) return false;
  const resolved = resolveUserAccess(user);
  const routeKey = routeToKeyMap[routePath];
  if (!routeKey) return true;
  return resolved.allowedPages.includes(routeKey);
};
