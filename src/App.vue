<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from './stores/auth';

const router = useRouter();
const auth = useAuthStore();

function handleSessionExpired() {
  auth.clearSession();
  router.push({ name: 'login', query: { expired: '1' } });
}

async function logout() {
  await auth.signOut();
  router.push('/login');
}

onMounted(() => {
  window.addEventListener('session-expired', handleSessionExpired);
});

onUnmounted(() => {
  window.removeEventListener('session-expired', handleSessionExpired);
});
</script>

<template>
  <div>
    <header style="background:#f7f7f8; border-bottom:1px solid #e6e6e6; padding:0.5rem 1rem;">
      <div style="max-width:960px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; gap:1rem;">
        <nav style="display:flex; gap:0.5rem; align-items:center;">
          <button @click="() => router.push('/users')" :disabled="!auth.isAuthenticated" style="padding:0.4rem 0.75rem;">Usagers</button>
          <button @click="() => router.push('/permissions')" :disabled="!auth.isAuthenticated" style="padding:0.4rem 0.75rem;">Permissions</button>
          <button @click="() => router.push('/roles')" :disabled="!auth.isAuthenticated" style="padding:0.4rem 0.75rem;">Rôles</button>
          <button @click="() => router.push('/groups')" :disabled="!auth.isAuthenticated" style="padding:0.4rem 0.75rem;">Groupes</button>
        </nav>

        <div style="display:flex; align-items:center; gap:0.75rem;">
          <div v-if="auth.user" style="font-size:0.95rem; color:#333;">{{ auth.user.name }}</div>
          <button v-if="auth.isAuthenticated" @click="logout" style="padding:0.35rem 0.65rem;">Se déconnecter</button>
        </div>
      </div>
    </header>

    <router-view />
  </div>
</template>
