import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import '@/styles/theme.css'
import { lazy } from '@/directives/lazy.ts'

const app = createApp(App)

app.directive('lazy', lazy)
app.use(createPinia())
app.use(router)
app.use(ElementPlus)

app.mount('#app')
