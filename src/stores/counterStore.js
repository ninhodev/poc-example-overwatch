import { createSharedState, applyMiddleware } from 'overwatch-ts';

// Estado inicial do contador
const initialCounter = {
  value: 0,
  history: [],
  lastAction: null,
};

// Criar estado compartilhado do contador
createSharedState('counter', initialCounter, {
  persist: 'localStorage',
});

// Middleware para logging de ações do contador
const counterLogger = (newValue, next) => {
  console.log('🔢 Contador alterado:', newValue);
  next(newValue);
};

// Middleware para manter histórico de mudanças
const historyMiddleware = (newValue, next) => {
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
