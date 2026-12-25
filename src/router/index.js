import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogView from '../views/CatalogView.vue'
import KidsCornerView from '../views/KidsCornerView.vue'
import CartView from '../views/CartView.vue'
import AuthView from '../views/AuthView.vue'
import LibrarianView from '../views/LibrarianView.vue'
import ManagerView from '../views/ManagerView.vue'
import AdminView from '../views/AdminView.vue'
import ProfileView from '../views/ProfileView.vue'
import ReaderView from '../views/ReaderView.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/catalog', name: 'Catalog', component: CatalogView },
  { path: '/kids', name: 'KidsCorner', component: KidsCornerView },
  { path: '/cart', name: 'Cart', component: CartView },
  { path: '/login', name: 'Login', component: AuthView },
  { path: '/admin/books', name: 'AdminBooks', component: LibrarianView },
  { path: '/admin/librarian', name: 'Librarian', component: LibrarianView },
  { path: '/admin/manager', name: 'Manager', component: ManagerView },
  { path: '/admin/super', name: 'Admin', component: AdminView },
  { path: '/profile', name: 'Profile', component: ProfileView },
  { path: '/reader/:id', name: 'Reader', component: ReaderView },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})

export default router