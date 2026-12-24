localStorage.removeItem('khotta_purchased');
localStorage.removeItem('khotta_borrowed');
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useCatalogStore } from './stores/catalog'
import './assets/main.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

useCatalogStore(pinia).fetchCatalog()

app.mount('#app')