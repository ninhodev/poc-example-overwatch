# Overwatch State Manager - Exemplo Completo (TypeScript)

Este projeto demonstra o uso da biblioteca **Overwatch** - um gerenciador de estado leve e sensato para aplicações React e Next.js, agora completamente convertido para TypeScript.

## 🚀 Funcionalidades Demonstradas

### 1. **Estado Compartilhado Global**
- Criação e uso de estados compartilhados entre componentes
- Gerenciamento de tema (modo escuro/claro, cores)
- Contador com histórico de mudanças
- Perfil de usuário com validação

### 2. **Middlewares**
- **Middlewares Globais**: Aplicados a todos os componentes que usam o estado
- **Middlewares Locais**: Aplicados apenas a componentes específicos
- Logging automático de mudanças
- Persistência no localStorage
- Validação de dados (email)

### 3. **Seletores (usePicker)**
- Seleção de partes específicas do estado
- Otimização de re-renderizações
- Acesso granular aos dados

### 4. **TypeScript**
- Tipagem completa para melhor desenvolvimento
- Interfaces compartilhadas centralizadas
- IntelliSense e autocompletar
- Detecção de erros em tempo de compilação

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 🏗️ Estrutura do Projeto

```
src/
├── components/           # Componentes React com TypeScript
│   ├── ThemeSwitcher.tsx    # Gerenciamento de tema
│   ├── Counter.tsx          # Contador com histórico
│   ├── UserProfile.tsx      # Perfil de usuário
│   ├── MiddlewareDemo.tsx   # Demonstração de middlewares
│   ├── StateInspector.tsx   # Inspetor de estado
│   └── Teste.tsx            # Componente de teste
├── stores/              # Configuração dos estados com tipagem
│   ├── themeStore.ts        # Estado do tema
│   ├── counterStore.ts      # Estado do contador
│   ├── userStore.ts         # Estado do usuário
│   └── testeStore.ts        # Estado de teste
├── types/               # Definições de tipos TypeScript
│   └── index.ts             # Interfaces compartilhadas
├── App.tsx              # Componente principal
├── main.tsx            # Ponto de entrada
├── index.css           # Estilos globais
├── tsconfig.json       # Configuração do TypeScript
└── vite.config.ts      # Configuração do Vite
```

## 🔧 Como Usar a Biblioteca Overwatch

### 1. Criando Estados Compartilhados

```javascript
import { createSharedState } from 'overwatch-ts';

// Criar estado inicial
createSharedState('meuEstado', { valor: 0 });
```

### 2. Usando Estados em Componentes

```javascript
import { useSharedState } from 'overwatch-ts';

const MeuComponente = () => {
  const [estado, setEstado] = useSharedState('meuEstado');
  
  const atualizarEstado = () => {
    setEstado(prev => ({ ...prev, valor: prev.valor + 1 }));
  };
  
  return (
    <div>
      <p>Valor: {estado.valor}</p>
      <button onClick={atualizarEstado}>Incrementar</button>
    </div>
  );
};
```

### 3. Usando Seletores (usePicker)

```javascript
import { usePicker } from 'overwatch-ts';

const MeuComponente = () => {
  // Seleciona apenas o valor específico
  const valor = usePicker('meuEstado', estado => estado.valor);
  
  return <p>Valor: {valor}</p>;
};
```

### 4. Aplicando Middlewares

```javascript
import { applyMiddleware, createSharedState } from 'overwatch-ts';

// Middleware global
const logger = (novoValor, next) => {
  console.log('Estado alterado:', novoValor);
  next(novoValor);
};

createSharedState('meuEstado', { valor: 0 });
applyMiddleware('meuEstado', logger);

// Middleware local (apenas no componente)
const [estado, setEstado] = useSharedState('meuEstado', {
  middleware: [loggerLocal]
});
```

## 🎯 Exemplos Práticos

### Gerenciamento de Tema
- Alternância entre modo escuro/claro
- Persistência no localStorage
- Middleware de logging automático

### Contador com Histórico
- Incremento/decremento de valores
- Histórico das últimas 10 mudanças
- Middleware para manter histórico

### Perfil de Usuário
- Login/logout
- Validação de email com middleware
- Preferências do usuário

### Demonstração de Middlewares
- Comparação entre middlewares globais e locais
- Logging diferenciado por tipo

### Inspetor de Estado
- Visualização completa do estado
- Uso de seletores para partes específicas

## 🔍 Conceitos Importantes

### **Estado Compartilhado**
- Estados globais acessíveis por qualquer componente
- Atualizações automáticas em todos os componentes conectados
- Imutabilidade garantida

### **Middlewares**
- Interceptam mudanças antes de aplicá-las
- Podem ser globais ou locais
- Úteis para logging, validação, persistência

### **Seletores (usePicker)**
- Selecionam apenas partes específicas do estado
- Otimizam re-renderizações
- Melhoram performance

### **Validação**
- Middlewares podem validar dados antes de atualizar
- Previnem estados inválidos
- Fornecem feedback de erro

## 🔄 Conversão para TypeScript

Este projeto foi completamente convertido de JavaScript para TypeScript, incluindo:

- ✅ **Todos os componentes React** (.jsx → .tsx)
- ✅ **Todos os stores** (.js → .ts)
- ✅ **Configuração do TypeScript** (tsconfig.json)
- ✅ **Tipagem completa de interfaces**
- ✅ **Tipos compartilhados centralizados** (src/types/)
- ✅ **Configuração do Vite para TypeScript**
- ✅ **IntelliSense e autocompletar**
- ✅ **Detecção de erros em tempo de compilação**

### Benefícios da Conversão

- **Melhor experiência de desenvolvimento** com IntelliSense
- **Detecção precoce de erros** durante a compilação
- **Documentação viva** através de tipos
- **Refatoração mais segura** com verificação de tipos
- **Melhor manutenibilidade** do código

## 🚀 Executando o Projeto

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Execute em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Abra o navegador em:** `http://localhost:3000`

4. **Teste as funcionalidades:**
   - Alterne o tema
   - Incremente o contador
   - Faça login com um usuário
   - Observe os logs no console

## 📚 Recursos Adicionais

- [Documentação oficial do Overwatch](https://www.npmjs.com/package/overwatch-ts)
- [Exemplos no GitHub](https://github.com/overwatch-ts/examples)
- [Guia de migração do Zustand](https://overwatch-ts.dev/migration)

## 🤝 Contribuindo

Este é um projeto de exemplo. Para contribuir com a biblioteca Overwatch, visite o repositório oficial.

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.
