// 引入路由器
import { createRouter, createWebHistory } from "vue-router";




import Homes from "../components/Homes.vue";
import Music from "../components/Music.vue";
import Views from "../components/Views.vue";
import Weathers from "../components/Weathers.vue";
import Words from "../components/Words.vue";


// 创建
const router = createRouter({

  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/home'
    },
    {
      path: '/home',
      name: 'home',
      component: Homes

    },
    {
      path: '/music',
      name: 'music',
      component: Music

    },
    {
      path: '/weather',
      name: 'weather',
      component: Weathers

    },
    {
      path: '/view',
      name: 'view',
      component: Views

    },
    {
      path: '/word',
      name: 'word',
      component: Words

    }

  ]
})

//暴露
export default router