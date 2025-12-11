import { createApp } from 'vue'

// import './style.css'
import App from './App.vue'
import router from './router'
import api from './api'
import Vant from 'vant';
import 'vant/lib/index.css';
const app = createApp(App)

//在实例上绑定属性
app.config.globalProperties.$api = api

router.beforeEach((to, from) => {
  if (to.path !== '/login') {
    if (!localStorage.getItem('h5_token')) {
      return '/login'
    }
  }
})



//路由挂载
app.use(router)
app.use(Vant)
app.mount('#app')

