import { useSharedState } from 'overwatch-ts';

export default function Teste() {
  const [teste, setTeste] = useSharedState('teste');
  return (
    <div className="controls">
      <h1>Teste</h1>
      <input
        type="text"
        className="input"
        placeholder="Nome"
        value={teste.name}
        onChange={e => setTeste({ ...teste, name: e.target.value })}
      />
      <input
        type="number"
        className="input"
        placeholder="Idade"
        value={teste.age}
        onChange={e => setTeste({ ...teste, age: e.target.value })}
      />
      <input
        type="email"
        className="input"
        placeholder="Email"
        value={teste.email}
        onChange={e => setTeste({ ...teste, email: e.target.value })}
      />
      <input
        type="text"
        className="input"
        placeholder="Contato"
        value={teste.contact}
        onChange={e => setTeste({ ...teste, contact: e.target.value })}
      />
    </div>
  );
}
