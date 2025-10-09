import React from 'react';
import { useSharedState, usePicker } from 'overwatch-ts';
import { ThemeState } from '../types';

const ThemeSwitcher: React.FC = () => {
  const [theme, setTheme] = useSharedState<ThemeState>('theme');

  // Usando usePicker para selecionar apenas o modo do tema
  const mode = usePicker('theme', t => t.mode);

  const toggleTheme = () => {
    setTheme(prev => ({
      ...prev,
      mode: prev.mode === 'dark' ? 'light' : 'dark',
    }));
  };

  const changePrimaryColor = (color: string) => {
    setTheme(prev => ({
      ...prev,
      primaryColor: color,
    }));
  };

  return (
    <div className="example-card">
      <h3>🎨 Gerenciamento de Tema</h3>
      <p>
        Demonstra o uso básico do useSharedState e usePicker para gerenciar
        estado de tema.
      </p>

      <div className="controls">
        <div className={`status ${mode}`}>
          <strong>Modo atual:</strong>{' '}
          {mode === 'dark' ? '🌑 Escuro' : '☀️ Claro'}
        </div>

        <button className="button" onClick={toggleTheme}>
          Alternar para {mode === 'dark' ? 'Claro' : 'Escuro'}
        </button>

        <div>
          <label>Cor primária:</label>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            {['#667eea', '#e53e3e', '#38a169', '#d69e2e', '#805ad5'].map(
              color => (
                <button
                  key={color}
                  onClick={() => changePrimaryColor(color)}
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    border:
                      theme.primaryColor === color
                        ? '3px solid #fff'
                        : '1px solid #ccc',
                    backgroundColor: color,
                    cursor: 'pointer',
                  }}
                  title={color}
                />
              ),
            )}
          </div>
        </div>

        <div className="user-info">
          <strong>Estado completo:</strong>
          <pre>{JSON.stringify(theme, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};

export default ThemeSwitcher;
