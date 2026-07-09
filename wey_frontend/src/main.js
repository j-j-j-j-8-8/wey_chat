import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import axios from 'axios'

import './assets/main.css'
axios.defaults.baseURL = 'http://127.0.0.1:8000'

const app = createApp(App)

app.use(createPinia())
app.use(router, axios)

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('user.access')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

app.mount('#app')
