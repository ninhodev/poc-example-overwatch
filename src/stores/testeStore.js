import { createSharedState } from 'overwatch-ts';

const initialTeste = {
  name: '',
  age: 0,
  email: '',
  contact: '',
};

createSharedState('teste', initialTeste, {
  persist: 'localStorage',
});
