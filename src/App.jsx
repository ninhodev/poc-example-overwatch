import React from 'react';
import ThemeSwitcher from './components/ThemeSwitcher';
import Counter from './components/Counter';
import UserProfile from './components/UserProfile';
import MiddlewareDemo from './components/MiddlewareDemo';
import StateInspector from './components/StateInspector';
import Teste from './components/Teste';

// Importar os stores para inicializar os estados
import './stores/themeStore';
import './stores/counterStore';
import './stores/userStore';
import './stores/testeStore';

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Overwatch State Manager</h1>
        <p>
          Exemplo completo da biblioteca Overwatch - lightweight sensible state
          manager
        </p>
      </header>

      <div className="examples-grid">
        <ThemeSwitcher />
        <Counter />
        <UserProfile />
        <MiddlewareDemo />
        <StateInspector />
        <Teste />
      </div>

      <footer className="footer">
        <p>
          Este exemplo demonstra as principais funcionalidades da biblioteca
          Overwatch:
          <br />• Estado compartilhado global • Middlewares globais e locais •
          Seletores (usePicker) • Validação de dados
        </p>
      </footer>
    </div>
  );
}

export default App;
