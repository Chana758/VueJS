import { createRouter, createWebHistory } from "vue-router";
import AdminDashboad from "../View/AdminDashboad.vue";
import AdminSetting from "../View/AdminSetting.vue";
import AdminUser from "../View/AdminUser.vue";
import HomePage from "../View/HomePage.vue";

const routes=[
    {
        path:'/',
        component: HomePage,
    },
    {
        path:'/admin',
        component: AdminDashboad,
        children:[
            {
                path:'user',
                component:AdminUser,
            },    
             {
                path:'setting',
                component:AdminSetting,
            }
        ]
    },


]
export const router=createRouter({
    history:createWebHistory(),
    routes,
})