import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 创建一个应用
const app = createApp(App)

// pinia
const pinia = createPinia()

// 使用路由器
app.use(router).use(pinia)

app.use(ElementPlus)
// 挂载
app.mount('#app')
