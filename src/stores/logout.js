import { useAuthStore } from './auth';

export function clearSession() {
  const auth = useAuthStore();
  auth.user = null;
  auth.token = null;
  localStorage.removeItem('session_token');
}
