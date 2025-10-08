import React from 'react';
import { useSharedState } from 'overwatch-ts';

const MiddlewareDemo = () => {
  const [counter, setCounter] = useSharedState('counter');
  
  // Middleware local específico para este componente
  const localLogger = (newValue, next) => {
    console.log('🔍 Middleware local ativado:', newValue);
    next(newValue);
  };

  const [localCounter, setLocalCounter] = useSharedState('counter', {
    middleware: [localLogger]
  });

  const incrementWithLocalMiddleware = () => {
    setLocalCounter(prev => ({
      ...prev,
      value: prev.value + 1,
      lastAction: 'local-increment'
    }));
  };

  const incrementWithoutLocalMiddleware = () => {
    setCounter(prev => ({
      ...prev,
      value: prev.value + 1,
      lastAction: 'global-increment'
    }));
  };

  return (
    <div className="example-card">
      <h3>🔧 Demonstração de Middlewares</h3>
      <p>Demonstra a diferença entre middlewares globais e locais.</p>
      
      <div className="controls">
        <div className="counter">
          Valor atual: {counter.value}
        </div>
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button className="button" onClick={incrementWithoutLocalMiddleware}>
            Incrementar (Global)
          </button>
          <button className="button" onClick={incrementWithLocalMiddleware}>
            Incrementar (Local)
          </button>
        </div>
        
        <div className="log">
          <strong>Console Logs:</strong>
          <div className="log-entry info">
            • Middleware global: Logs todas as mudanças
          </div>
          <div className="log-entry warn">
            • Middleware local: Logs apenas mudanças deste componente
          </div>
          <div className="log-entry error">
            • Abra o console do navegador para ver os logs
          </div>
        </div>
        
        <div className="user-info">
          <strong>Última ação:</strong> {counter.lastAction || 'Nenhuma'}
        </div>
      </div>
    </div>
  );
};

export default MiddlewareDemo;
