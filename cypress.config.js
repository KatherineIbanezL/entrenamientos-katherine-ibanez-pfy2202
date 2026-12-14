import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173/entrenamientos-katherine-ibanez-pfy2202/',
    supportFile: false,
  },
});