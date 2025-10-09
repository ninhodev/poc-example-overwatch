import { createSharedState, applyMiddleware } from 'overwatch-ts';
import { UserState } from '../types';

// Estado inicial do usuário
const initialUser: UserState = {
  name: '',
  email: '',
  isLoggedIn: false,
  preferences: {
    notifications: true,
    language: 'pt-BR',
  },
};

// Criar estado compartilhado do usuário
createSharedState('user', initialUser, {
  persist: 'localStorage',
});

// Middleware para validação de email
const emailValidator = (newValue: UserState, next: (value: UserState) => void) => {
  if (newValue.email && !isValidEmail(newValue.email)) {
    console.warn('⚠️ Email inválido fornecido');
    return; // Não atualiza o estado se o email for inválido
  }
  next(newValue);
};

// Middleware para logging de mudanças de usuário
const userLogger = (newValue: UserState, next: (value: UserState) => void) => {
  console.log('👤 Usuário alterado:', {
    name: newValue.name,
    email: newValue.email,
    isLoggedIn: newValue.isLoggedIn,
  });
  next(newValue);
};

// Função auxiliar para validar email
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Aplicar middlewares globais
applyMiddleware('user', emailValidator);
applyMiddleware('user', userLogger);
