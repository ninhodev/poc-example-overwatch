import React from 'react';
import { useSharedState, usePicker } from 'overwatch-ts';

const StateInspector = () => {
  // Usando usePicker para selecionar partes específicas do estado
  const themeMode = usePicker('theme', t => t.mode);
  const counterValue = usePicker('counter', c => c.value);
  const userName = usePicker('user', u => u.name);
  const isLoggedIn = usePicker('user', u => u.isLoggedIn);

  // Estado completo para demonstração
  const [theme] = useSharedState('theme');
  const [counter] = useSharedState('counter');
  const [user] = useSharedState('user');
  const [teste] = useSharedState('teste');

  return (
    <div className="example-card">
      <h3>🔍 Inspetor de Estado</h3>
      <p>
        Demonstra o uso de usePicker para selecionar partes específicas do
        estado global.
      </p>

      <div className="controls">
        <div className="user-info">
          <h4>Valores Selecionados (usePicker):</h4>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>
              <strong>Tema:</strong> {themeMode}
            </li>
            <li>
              <strong>Contador:</strong> {counterValue}
            </li>
            <li>
              <strong>Usuário:</strong> {userName || 'Não logado'}
            </li>
            <li>
              <strong>Status:</strong> {isLoggedIn ? 'Logado' : 'Deslogado'}
            </li>
          </ul>
        </div>

        <div className="log">
          <strong>Estado Completo do Tema:</strong>
          <pre style={{ fontSize: '0.8rem', marginTop: '10px' }}>
            {JSON.stringify(theme, null, 2)}
          </pre>
        </div>

        <div className="log">
          <strong>Estado Completo do Contador:</strong>
          <pre style={{ fontSize: '0.8rem', marginTop: '10px' }}>
            {JSON.stringify(counter, null, 2)}
          </pre>
        </div>

        <div className="log">
          <strong>Estado Completo do Usuário:</strong>
          <pre style={{ fontSize: '0.8rem', marginTop: '10px' }}>
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>

        <div className="log">
          <strong>Estado Completo do Teste:</strong>
          <pre style={{ fontSize: '0.8rem', marginTop: '10px' }}>
            {JSON.stringify(teste, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default StateInspector;
