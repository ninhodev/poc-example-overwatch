import { createSharedState, applyMiddleware } from 'overwatch-ts';
import { CounterState } from '../types';

// Estado inicial do contador
const initialCounter: CounterState = {
  value: 0,
  history: [],
  lastAction: null,
};

// Criar estado compartilhado do contador
createSharedState('counter', initialCounter, {
  persist: 'localStorage',
});

// Middleware para logging de ações do contador
const counterLogger = (newValue: CounterState, next: (value: CounterState) => void) => {
  console.log('🔢 Contador alterado:', newValue);
  next(newValue);
};

// Middleware para manter histórico de mudanças
const historyMiddleware = (newValue: CounterState, next: (value: CounterState) => void) => {
  const updatedValue = {
    ...newValue,
    history: [
      ...(newValue.history || []),
      {
        value: newValue.value,
        timestamp: new Date().toISOString(),
        action: newValue.lastAction,
      },
    ].slice(-10), // Manter apenas os últimos 10 registros
  };
  next(updatedValue);
};

// Aplicar middlewares globais
applyMiddleware('counter', counterLogger);
applyMiddleware('counter', historyMiddleware);
