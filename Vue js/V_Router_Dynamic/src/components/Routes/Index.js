import { createWebHistory } from "vue-router";
import DetailUser from "../Views/DetailUser.vue";
import Home from "../Views/Home.vue";

const routes=[
    {
        path:'/',
        component:Home,
    },
    {
        path:'/user/:id',
        component:DetailUser,
    }

];
export const router = ctreateRouter({

    history:createWebHistory(),
    routes,
})