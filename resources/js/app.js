import './bootstrap';
import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import axios from 'axios';
import App from './App.vue';
import Login from './components/Login.vue';
import Register from './components/Register.vue';
import Tasks from './components/Tasks.vue';

const routes = [
    { path: '/', redirect: '/tasks' },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { path: '/tasks', component: Tasks, meta: { requiresAuth: true } },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

axios.defaults.baseURL = '/api';
axios.defaults.headers.common['Accept'] = 'application/json';
axios.defaults.headers.common['Content-Type'] = 'application/json';

const token = localStorage.getItem('token');
if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token');
    if (to.meta.requiresAuth && !token) {
        next('/login');
    } else if ((to.path === '/login' || to.path === '/register') && token) {
        next('/tasks');
    } else {
        next();
    }
});

const app = createApp(App);
app.use(router);
app.mount('#app');
