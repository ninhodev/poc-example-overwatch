import React from 'react';
import { useSharedState, usePicker } from 'overwatch-ts';
import { CounterState } from '../types';

const Counter: React.FC = () => {
  const [counter, setCounter] = useSharedState<CounterState>('counter');

  // Usando usePicker para selecionar apenas o valor do contador
  const value = usePicker('counter', c => c.value);

  // Usando usePicker para selecionar apenas o histórico
  const history = usePicker('counter', c => c.history || []);

  const increment = () => {
    setCounter(prev => ({
      ...prev,
      value: prev.value + 1,
      lastAction: 'increment',
    }));
  };

  const decrement = () => {
    setCounter(prev => ({
      ...prev,
      value: prev.value - 1,
      lastAction: 'decrement',
    }));
  };

  const reset = () => {
    setCounter(prev => ({
      ...prev,
      value: 0,
      lastAction: 'reset',
    }));
  };

  const setValue = (newValue: number) => {
    setCounter(prev => ({
      ...prev,
      value: newValue,
      lastAction: 'setValue',
    }));
  };

  return (
    <div className="example-card">
      <h3>🔢 Contador com Histórico</h3>
      <p>
        Demonstra middlewares e seletores para gerenciar estado de contador com
        histórico.
      </p>

      <div className="controls">
        <div className="counter">{value}</div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button className="button" onClick={decrement}>
            -
          </button>
          <button className="button" onClick={increment}>
            +
          </button>
          <button className="button" onClick={reset}>
            Reset
          </button>
        </div>

        <div>
          <input
            type="number"
            className="input"
            placeholder="Definir valor"
            onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
              if (e.key === 'Enter') {
                setValue(parseInt((e.target as HTMLInputElement).value) || 0);
                (e.target as HTMLInputElement).value = '';
              }
            }}
          />
        </div>

        {history.length > 0 && (
          <div className="log">
            <strong>Histórico (últimos 10):</strong>
            {history
              .slice(-5)
              .reverse()
              .map((entry, index) => (
                <div key={index} className="log-entry info">
                  {entry.action}: {entry.value} -{' '}
                  {new Date(entry.timestamp).toLocaleTimeString()}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Counter;
