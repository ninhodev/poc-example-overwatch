import React, { useState } from 'react';
import { useSharedState, usePicker } from 'overwatch-ts';
import { UserState, FormData } from '../types';

const UserProfile: React.FC = () => {
  const [user, setUser] = useSharedState<UserState>('user');

  // Usando usePicker para selecionar apenas o status de login
  const isLoggedIn = usePicker('user', u => u.isLoggedIn);

  // Usando usePicker para selecionar apenas as preferências
  const preferences = usePicker('user', u => u.preferences);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
  });

  const handleLogin = () => {
    if (formData.name && formData.email) {
      setUser(prev => ({
        ...prev,
        name: formData.name,
        email: formData.email,
        isLoggedIn: true,
      }));
      setFormData({ name: '', email: '' });
    }
  };

  const handleLogout = () => {
    setUser(prev => ({
      ...prev,
      name: '',
      email: '',
      isLoggedIn: false,
    }));
  };

  const toggleNotifications = () => {
    setUser(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        notifications: !prev.preferences.notifications,
      },
    }));
  };

  const changeLanguage = (language: string) => {
    setUser(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        language,
      },
    }));
  };

  return (
    <div className="example-card">
      <h3>👤 Perfil do Usuário</h3>
      <p>
        Demonstra validação com middlewares e seletores para gerenciar estado do
        usuário.
      </p>

      <div className="controls">
        {!isLoggedIn ? (
          <div>
            <h4>Fazer Login</h4>
            <input
              type="text"
              className="input"
              placeholder="Nome"
              value={formData.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData(prev => ({ ...prev, name: e.target.value }))
              }
              style={{ marginBottom: '10px' }}
            />
            <input
              type="email"
              className="input"
              placeholder="Email"
              value={formData.email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData(prev => ({ ...prev, email: e.target.value }))
              }
              style={{ marginBottom: '10px' }}
            />
            <button className="button" onClick={handleLogin}>
              Login
            </button>
          </div>
        ) : (
          <div>
            <div className="user-info">
              <h4>Bem-vindo, {user.name}!</h4>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
            </div>

            <div>
              <h4>Preferências</h4>
              <div style={{ marginBottom: '10px' }}>
                <label>
                  <input
                    type="checkbox"
                    checked={preferences.notifications}
                    onChange={toggleNotifications}
                    style={{ marginRight: '8px' }}
                  />
                  Receber notificações
                </label>
              </div>

              <div>
                <label>Idioma:</label>
                <select
                  value={preferences.language}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => changeLanguage(e.target.value)}
                  className="input"
                  style={{ marginTop: '5px' }}
                >
                  <option value="pt-BR">Português (BR)</option>
                  <option value="en-US">English (US)</option>
                  <option value="es-ES">Español</option>
                </select>
              </div>
            </div>

            <button
              className="button"
              onClick={handleLogout}
              style={{ marginTop: '15px' }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
