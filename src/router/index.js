import {createRouter,createWebHashHistory} from 'vue-router'
import Landing from "../views/TodoLanding.vue" 

const routes = [
    {path: "/",name: "landing", component: Landing},
    {path: "/project/:id",name: "project",
        component: () =>
             import("../components/todo/ToDoProject.vue"),                    //3
        props: true
}],

router = createRouter({                                             //4
    history: createWebHashHistory(),                                //5
    routes,
    scrollBehavior(to, from, savedPosition){return{top:0}}
})
export default router;