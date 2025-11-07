export type UserRole = 'manager' | 'partner';

export interface User {
  id: string;
  name: string;
  mobile: string;
  password: string;
  role: UserRole;
  createdAt: string;
  allowedPages?: string[];
}

export interface Item {
  id: string;
  name: string;
  unit: string;
  price: number;
  remarks?: string;
  createdAt: string;
}

export interface Income {
  id: string;
  date: string;
  amount: number;
  description: string;
  createdBy: string;
}

export interface Expense {
  id: string;
  date: string;
  amount: number;
  description: string;
  createdBy: string;
}

export interface Due {
  id: string;
  date: string;
  amount: number;
  description: string;
  createdBy: string;
}

export interface Partner {
  id: string;
  name: string;
  mobile: string;
  investmentAmount: number;
  sharePercentage: number;
  createdAt: string;
}

export interface DividendDistribution {
  id: string;
  date: string;
  partnerId: string;
  partnerName: string;
  amount: number;
  createdBy: string;
}

export interface Staff {
  id: string;
  name: string;
  mobile: string;
  position: string;
  salary: number;
  joinedDate: string;
}
