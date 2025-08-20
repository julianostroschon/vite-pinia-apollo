import { defineStore } from 'pinia';

interface UserState {
  name: string;
  age: number;
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    name: '',
    age: 0,
  }),
  getters: {
    isAdult(state: UserState): boolean {
      return state.age >= 18;
    },
  },
  actions: {
    setName(newName: string) {
      this.name = newName;
    },
  },
});