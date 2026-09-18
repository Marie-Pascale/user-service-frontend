import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { getMe, login, logout as logoutRequest } from '../api/auth';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const token = ref(localStorage.getItem('session_token') || null);
  const loading = ref(false);
  const error = ref(null);

  const isAuthenticated = computed(() => Boolean(token.value));

  async function signIn(credentials) {
    loading.value = true;
    error.value = null;
    try {
      const response = await login(credentials);
      token.value = response.data.token;
      localStorage.setItem('session_token', response.data.token);
      await fetchProfile();
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.error || 'Échec de la connexion';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function fetchProfile() {
    loading.value = true;
    try {
      const response = await getMe();
      user.value = response.data;
    } catch (err) {
      user.value = null;
      token.value = null;
      localStorage.removeItem('session_token');
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function signOut() {
    try {
      await logoutRequest();
    } catch (err) {
      console.warn('Logout ignored', err);
    } finally {
      user.value = null;
      token.value = null;
      localStorage.removeItem('session_token');
    }
  }

  function clearSession() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('session_token');
  }

  return { user, token, loading, error, isAuthenticated, signIn, fetchProfile, signOut, clearSession };
});
