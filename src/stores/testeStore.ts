import { createSharedState } from 'overwatch-ts';
import { TesteState } from '../types';

const initialTeste: TesteState = {
  name: '',
  age: 0,
  email: '',
  contact: '',
};

createSharedState('teste', initialTeste, {
  persist: 'localStorage',
});
