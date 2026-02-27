import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { router } from './components/Routes/Index'
// Step 3
createApp(App)
.use(router)
.mount('#app')
