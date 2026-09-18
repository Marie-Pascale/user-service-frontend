import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';
import DashboardView from '../views/DashboardView.vue';
import UsersListView from '../views/UsersListView.vue';
import UserFormView from '../views/UserFormView.vue';
import PermissionsListView from '../views/PermissionsListView.vue';
import PermissionFormView from '../views/PermissionFormView.vue';
import RolesListView from '../views/RolesListView.vue';
import RoleFormView from '../views/RoleFormView.vue';
import GroupsListView from '../views/GroupsListView.vue';
import GroupFormView from '../views/GroupFormView.vue';
import { useAuthStore } from '../stores/auth';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/register', name: 'register', component: RegisterView },
  { path: '/dashboard', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/users', name: 'users', component: UsersListView, meta: { requiresAuth: true } },
  { path: '/users/new', name: 'user-create', component: UserFormView, meta: { requiresAuth: true } },
  { path: '/users/:id/edit', name: 'user-edit', component: UserFormView, meta: { requiresAuth: true } },
  { path: '/permissions', name: 'permissions', component: PermissionsListView, meta: { requiresAuth: true } },
  { path: '/permissions/new', name: 'permission-create', component: PermissionFormView, meta: { requiresAuth: true } },
  { path: '/permissions/:id/edit', name: 'permission-edit', component: PermissionFormView, meta: { requiresAuth: true } },
  { path: '/roles', name: 'roles', component: RolesListView, meta: { requiresAuth: true } },
  { path: '/roles/new', name: 'role-create', component: RoleFormView, meta: { requiresAuth: true } },
  { path: '/roles/:id/edit', name: 'role-edit', component: RoleFormView, meta: { requiresAuth: true } },
  { path: '/groups', name: 'groups', component: GroupsListView, meta: { requiresAuth: true } },
  { path: '/groups/new', name: 'group-create', component: GroupFormView, meta: { requiresAuth: true } },
  { path: '/groups/:id/edit', name: 'group-edit', component: GroupFormView, meta: { requiresAuth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next('/login');
  } else {
    next();
  }
});

export default router;
