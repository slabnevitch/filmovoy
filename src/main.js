// import './assets/main.css'
import './assets/scss/_misc/_adjustment.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Modals from "./plugins/modals"
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())
app.use(Modals)

app.mount('#app')
