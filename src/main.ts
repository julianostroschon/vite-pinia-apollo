import { DefaultApolloClient } from '@vue/apollo-composable';
import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from './App.vue';
import { apolloClient } from './graphql/apollo';

import './style.css';

const pinia = createPinia()
createApp(App).provide(DefaultApolloClient, apolloClient)
  .use(pinia)
  .mount('#app')
