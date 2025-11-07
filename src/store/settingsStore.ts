import { create } from 'zustand';

type Theme = 'light' | 'dark';
type FontSize = 'small' | 'medium' | 'large';

interface SettingsState {
  theme: Theme;
  fontSize: FontSize;
  toggleTheme: () => void;
  setFontSize: (size: FontSize) => void;
  loadSettings: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  theme: 'light',
  fontSize: 'medium',
  
  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      
      // Update document class for Tailwind dark mode
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      return { theme: newTheme };
    });
  },
  
  setFontSize: (size: FontSize) => {
    localStorage.setItem('fontSize', size);
    
    // Update document font size class
    document.documentElement.classList.remove('text-sm', 'text-base', 'text-lg');
    if (size === 'small') {
      document.documentElement.classList.add('text-sm');
    } else if (size === 'large') {
      document.documentElement.classList.add('text-lg');
    }
    
    set({ fontSize: size });
  },
  
  loadSettings: () => {
    const savedTheme = (localStorage.getItem('theme') as Theme) || 'light';
    const savedFontSize = (localStorage.getItem('fontSize') as FontSize) || 'medium';
    
    // Apply theme
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Reset font size classes
    document.documentElement.classList.remove('text-sm', 'text-lg');

    // Apply font size
    if (savedFontSize === 'small') {
      document.documentElement.classList.add('text-sm');
    } else if (savedFontSize === 'large') {
      document.documentElement.classList.add('text-lg');
    }
    
    set({ theme: savedTheme, fontSize: savedFontSize });
  },
}));
