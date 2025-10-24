// 正确的main.js配置
import { createApp } from 'vue'
import App from './App.vue' // 必须确保路径正确
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// 初始化Vue应用
const app = createApp(App) // 这里使用导入的App组件

// 注册Element Plus
app.use(ElementPlus)

// 注册路由
app.use(router)

// 挂载到DOM
app.mount('#app')