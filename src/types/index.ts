// Tipos compartilhados para o projeto

export interface CounterState {
  value: number;
  history: Array<{
    value: number;
    timestamp: string;
    action: string | null;
  }>;
  lastAction: string | null;
}

export interface ThemeState {
  mode: 'light' | 'dark';
  primaryColor: string;
  secondaryColor: string;
}

export interface UserState {
  name: string;
  email: string;
  isLoggedIn: boolean;
  preferences: {
    notifications: boolean;
    language: string;
  };
}

export interface TesteState {
  name: string;
  age: string;
  email: string;
  contact: string;
}

// Tipos para formulários
export interface FormData {
  name: string;
  email: string;
}
