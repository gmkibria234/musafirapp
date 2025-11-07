import { create } from 'zustand';
import { Item, Income, Expense, Due, Partner, DividendDistribution, Staff } from '../types';

interface DataState {
  items: Item[];
  incomes: Income[];
  expenses: Expense[];
  partners: Partner[];
  dues: Due[];
  dividends: DividendDistribution[];
  staffs: Staff[];
  
  // Item methods
  addItem: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  updateItem: (id: string, item: Partial<Item>) => void;
  deleteItem: (id: string) => void;
  
  // Income methods
  addIncome: (income: Omit<Income, 'id'>) => void;
  deleteIncome: (id: string) => void;
  
  // Expense methods
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  
  // Due methods
  addDue: (due: Omit<Due, 'id'>) => void;
  deleteDue: (id: string) => void;
  
  // Partner methods
  addPartner: (partner: Omit<Partner, 'id' | 'createdAt'>) => void;
  updatePartner: (id: string, partner: Partial<Partner>) => void;
  deletePartner: (id: string) => void;
  
  // Dividend methods
  addDividend: (dividend: Omit<DividendDistribution, 'id'>) => void;
  deleteDividendsByDate: (date: string) => void;
  
  // Staff methods
  addStaff: (staff: Omit<Staff, 'id'>) => void;
  updateStaff: (id: string, staff: Partial<Staff>) => void;
  deleteStaff: (id: string) => void;
  
  loadData: () => void;
}

export const useDataStore = create<DataState>((set, get) => ({
  items: [],
  incomes: [],
  expenses: [],
  partners: [],
  dues: [],
  dividends: [],
  staffs: [],
  
  // Item methods
  addItem: (item) => {
    const newItem: Item = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const items = [...get().items, newItem];
    localStorage.setItem('items', JSON.stringify(items));
    set({ items });
  },
  
  updateItem: (id, itemData) => {
    const items = get().items.map(item => 
      item.id === id ? { ...item, ...itemData } : item
    );
    localStorage.setItem('items', JSON.stringify(items));
    set({ items });
  },
  
  deleteItem: (id) => {
    const items = get().items.filter(item => item.id !== id);
    localStorage.setItem('items', JSON.stringify(items));
    set({ items });
  },
  
  // Income methods
  addIncome: (income) => {
    const newIncome: Income = {
      ...income,
      id: Date.now().toString(),
    };
    const incomes = [...get().incomes, newIncome];
    localStorage.setItem('incomes', JSON.stringify(incomes));
    set({ incomes });
  },
  
  deleteIncome: (id) => {
    const incomes = get().incomes.filter(income => income.id !== id);
    localStorage.setItem('incomes', JSON.stringify(incomes));
    set({ incomes });
  },
  
  // Expense methods
  addExpense: (expense) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    };
    const expenses = [...get().expenses, newExpense];
    localStorage.setItem('expenses', JSON.stringify(expenses));
    set({ expenses });
  },
  
  deleteExpense: (id) => {
    const expenses = get().expenses.filter(expense => expense.id !== id);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    set({ expenses });
  },
  
  // Due methods
  addDue: (due) => {
    const newDue: Due = {
      ...due,
      id: Date.now().toString(),
    };
    const dues = [...get().dues, newDue];
    localStorage.setItem('dues', JSON.stringify(dues));
    set({ dues });
  },
  
  deleteDue: (id) => {
    const dues = get().dues.filter(due => due.id !== id);
    localStorage.setItem('dues', JSON.stringify(dues));
    set({ dues });
  },
  
  // Partner methods
  addPartner: (partner) => {
    const newPartner: Partner = {
      ...partner,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const partners = [...get().partners, newPartner];
    localStorage.setItem('partners', JSON.stringify(partners));
    set({ partners });
  },
  
  updatePartner: (id, partnerData) => {
    const partners = get().partners.map(partner => 
      partner.id === id ? { ...partner, ...partnerData } : partner
    );
    localStorage.setItem('partners', JSON.stringify(partners));
    set({ partners });
  },
  
  deletePartner: (id) => {
    const partners = get().partners.filter(partner => partner.id !== id);
    localStorage.setItem('partners', JSON.stringify(partners));
    set({ partners });
  },
  
  // Dividend methods
  addDividend: (dividend) => {
    const newDividend: DividendDistribution = {
      ...dividend,
      id: Date.now().toString(),
    };
    const dividends = [...get().dividends, newDividend];
    localStorage.setItem('dividends', JSON.stringify(dividends));
    set({ dividends });
  },

  deleteDividendsByDate: (date) => {
    const dividends = get().dividends.filter(dividend => dividend.date !== date);
    localStorage.setItem('dividends', JSON.stringify(dividends));
    set({ dividends });
  },
  
  // Staff methods
  addStaff: (staff) => {
    const newStaff: Staff = {
      ...staff,
      id: Date.now().toString(),
    };
    const staffs = [...get().staffs, newStaff];
    localStorage.setItem('staffs', JSON.stringify(staffs));
    set({ staffs });
  },
  
  updateStaff: (id, staffData) => {
    const staffs = get().staffs.map(staff => 
      staff.id === id ? { ...staff, ...staffData } : staff
    );
    localStorage.setItem('staffs', JSON.stringify(staffs));
    set({ staffs });
  },
  
  deleteStaff: (id) => {
    const staffs = get().staffs.filter(staff => staff.id !== id);
    localStorage.setItem('staffs', JSON.stringify(staffs));
    set({ staffs });
  },
  
  loadData: () => {
    set({
      items: JSON.parse(localStorage.getItem('items') || '[]'),
      incomes: JSON.parse(localStorage.getItem('incomes') || '[]'),
      expenses: JSON.parse(localStorage.getItem('expenses') || '[]'),
      partners: JSON.parse(localStorage.getItem('partners') || '[]'),
      dues: JSON.parse(localStorage.getItem('dues') || '[]'),
      dividends: JSON.parse(localStorage.getItem('dividends') || '[]'),
      staffs: JSON.parse(localStorage.getItem('staffs') || '[]'),
    });
  },
}));
