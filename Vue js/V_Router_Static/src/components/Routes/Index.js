import { createRouter, createWebHashHistory } from "vue-router";
import AboutPage from "../View/AboutPage.vue";
import HomePage from "../View/HomePage.vue";
// Step 1 រៀបចំ route ត្រូវ ​Show componentsមួយណា
const routes=[

    {
        path:"/",
        component:HomePage,
    },
    {
        path:"/home",
        component:HomePage,
    },
    {
        path:"/about",
        component:AboutPage,
    },
    
    
]
// Step 2 យក routes ទៅបង្កើតឲ្យវាចេញជា Router
export const router = createRouter({
    history:createWebHashHistory(),
    routes,
}) 