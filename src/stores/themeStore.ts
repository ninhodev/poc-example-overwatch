import { createSharedState, applyMiddleware } from 'overwatch-ts';
import { ThemeState } from '../types';

// Estado inicial do tema
const initialTheme: ThemeState = {
  mode: 'dark',
  primaryColor: '#667eea',
  secondaryColor: '#764ba2',
};

// Criar estado compartilhado do tema
createSharedState('theme', initialTheme, {
  persist: 'localStorage',
});

// Middleware global para logging de mudanças de tema
const themeLogger = (newValue: ThemeState, next: (value: ThemeState) => void) => {
  console.log('🎨 Tema alterado:', newValue);
  next(newValue);
};

// Middleware para persistir tema no localStorage
const themePersister = (newValue: ThemeState, next: (value: ThemeState) => void) => {
  localStorage.setItem('overwatch-theme', JSON.stringify(newValue));
  next(newValue);
};

// Aplicar middlewares globais
applyMiddleware('theme', themeLogger);
applyMiddleware('theme', themePersister);

// Carregar tema salvo do localStorage na inicialização
const savedTheme = localStorage.getItem('overwatch-theme');
if (savedTheme) {
  try {
    const parsedTheme = JSON.parse(savedTheme);
    createSharedState('theme', parsedTheme);
  } catch (error) {
    console.warn('Erro ao carregar tema salvo:', error);
  }
}
