import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import routerFactory from './router'
import './style.css'
import { createApiClient } from './api/client'
import { createServiceFactory } from './api/services/serviceFactory'
import { createStoreFactory } from './stores/storeFactory'
import { createComposableFactory } from './composables/composableFactory'
import { useToast } from './composables/useToast'
import { unwrapData } from './utils/normalizers'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)

const stores = createStoreFactory()
const tokenStore = {
  getToken: () => stores.auth.token || localStorage.getItem('edu_token')
}

const apiClient = createApiClient(import.meta.env.VITE_API_URL, tokenStore)
const services = createServiceFactory(apiClient)
const composables = createComposableFactory(services, stores)
const toast = useToast()

app.provide('services', services)
app.provide('composables', composables)
app.provide('toast', toast)

try {
  await services.health.check().then(unwrapData)
} catch (error) {
  toast.show(error.message)
}

await composables.useAuth().rehydrate()

const router = routerFactory(stores.auth)
app.use(router)
app.mount('#app')
