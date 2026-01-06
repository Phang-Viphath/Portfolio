import { createRouter, createWebHistory } from 'vue-router'
import Main from '../App.vue'
import Home from '../Page/Home_page.vue'
import About from '../Page/About_page.vue'
import Skills from '../Page/My_skills_page.vue'
import Projects from '../Page/Project_page.vue'
import Contact from '../Page/Contact_page.vue'

const routes = [
    { path: '/', name: 'Main', component: Main},
    { path: '/home', name: 'Home', component: Home },
    { path: '/about', name: 'About', component: About },
    { path: '/skills', name: 'Skills', component: Skills },
    { path: '/projects', name: 'Projects', component: Projects },
    { path: '/contact', name: 'Contact', component: Contact },
    { path: '', redirect: '/home'}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router