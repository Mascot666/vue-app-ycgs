import { createApp } from 'vue'
import { createPinia } from 'pinia'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

import App from './App.vue'
import router from './router'

import svgIcon from '@/components/index.vue'

import 'amfe-flexible/index.js'
import './assets/styles/index.scss'


const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ElementPlus)

app.component('svg-icon', svgIcon)

app.mount('#app')
