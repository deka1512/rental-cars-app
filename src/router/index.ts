import {createRouter,createWebHistory} from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import DashboardPage from '../pages/DashboardPage.vue'
import ModulePage from '../pages/ModulePage.vue'
const router=createRouter({history:createWebHistory(),routes:[{path:'/',component:AppLayout,children:[{path:'',name:'dashboard',component:DashboardPage},{path:':module',name:'module',component:ModulePage,props:true}]}]})
export default router