import { createRouter, createWebHistory } from "vue-router"

import Home from "../views/Home.vue"
import Login from "../views/Login.vue"
import Register from "../views/Register.vue"
import Menu from "../views/Menu.vue"
import Admin from "../views/Admin.vue"
import Contact from "../views/Contact.vue"

const routes = [
{
path: "/",
name: "Home",
component: Home
},
{
path: "/login",
name: "Login",
component: Login
},
{
path: "/register",
name: "Register",
component: Register
},
{
path: "/menu",
name: "Menu",
component: Menu
},
{
path: "/admin",
name: "Admin",
component: Admin
},
{
path: "/contact",
name: "Contact",
component: Contact
}
]

const router = createRouter({
history: createWebHistory(),
routes
})

export default router