import { createApp } from 'vue'
import { createPinia } from 'pinia'

// 全局引用element-plus
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

// 引入样式
import './styles/index.scss'
import 'element-plus/dist/index.css'
import 'virtual:windi.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: zhCn })

app.mount('#app')
