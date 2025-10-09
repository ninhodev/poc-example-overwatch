import React from 'react';
import { useSharedState } from 'overwatch-ts';
import { TesteState } from '../types';

const Teste: React.FC = () => {
  const [teste, setTeste] = useSharedState<TesteState>('teste');
  return (
    <div className="controls">
      <h1>Teste</h1>
      <input
        type="text"
        className="input"
        placeholder="Nome"
        value={teste.name}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTeste({ ...teste, name: e.target.value })}
      />
      <input
        type="number"
        className="input"
        placeholder="Idade"
        value={teste.age}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTeste({ ...teste, age: e.target.value })}
      />
      <input
        type="email"
        className="input"
        placeholder="Email"
        value={teste.email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTeste({ ...teste, email: e.target.value })}
      />
      <input
        type="text"
        className="input"
        placeholder="Contato"
        value={teste.contact}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTeste({ ...teste, contact: e.target.value })}
      />
    </div>
  );
};

export default Teste;
