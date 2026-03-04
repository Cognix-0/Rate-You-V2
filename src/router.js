import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from './pages/LandingPage.vue'
import LoginPage from './pages/LoginPage.vue'
import RegisterPage from './pages/RegisterPage.vue'
import AssessmentPage from './pages/AssessmentPage.vue'
import DashboardPage from './pages/DashboardPage.vue'
import ImprovementPage from './pages/ImprovementPage.vue'
import ProfilePage from './pages/ProfilePage.vue'
import CoachesPage from './pages/CoachesPage.vue'

const routes = [
  { path: '/', component: LandingPage },
  { path: '/login', component: LoginPage },
  { path: '/register', component: RegisterPage },
  { path: '/assessment', component: AssessmentPage },
  { path: '/dashboard', component: DashboardPage },
  { path: '/improvement', component: ImprovementPage },
  { path: '/profile', component: ProfilePage },
  { path: '/coaches', component: CoachesPage },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
