<script setup>
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();
const email = ref('alice@example.com');
const password = ref('secret123');
const status = ref('');
const expiredMessage = computed(() => (route.query.expired === '1' ? 'Votre session a expiré, veuillez vous reconnecter.' : ''));
const showExpired = ref(Boolean(route.query.expired === '1'));

function dismissExpired() {
  showExpired.value = false;
  const q = { ...route.query };
  delete q.expired;
  router.replace({ path: route.path, query: q });
}

async function handleLogin() {
  status.value = 'Connexion en cours...';
  try {
    await auth.signIn({ email: email.value, password: password.value });
    router.push('/dashboard');
  } catch (error) {
    status.value = auth.error || 'Échec de connexion';
  }
}
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 480px; margin: 3rem auto; padding: 1rem;">
    <h1>Connexion</h1>
    <p>Accédez au tableau de bord de gestion des usagers.</p>

    <div style="position:relative;">
      <div v-if="showExpired" style="position:fixed; top:16px; left:50%; transform:translateX(-50%); background:#ffe6e6; color:#8b0000; border:1px solid #ffb3b3; padding:12px 16px; border-radius:6px; box-shadow:0 2px 8px rgba(0,0,0,0.08); z-index:1100; display:flex; gap:12px; align-items:center;">
        <div style="font-weight:600;">{{ expiredMessage }}</div>
        <button @click="dismissExpired" style="background:transparent; border:none; color:#8b0000; font-size:16px; cursor:pointer;">✕</button>
      </div>

      <div style="margin-top: 1.25rem; border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
        <input v-model="email" placeholder="Email" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
        <input v-model="password" type="password" placeholder="Mot de passe" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
        <button @click="handleLogin" style="padding:0.5rem 1rem;">Se connecter</button>
        <p style="margin-top:0.75rem; color:#c00;">{{ status }}</p>
      </div>
    </div>

    <p style="margin-top:1rem;"><router-link to="/register">Créer un nouvel usager</router-link></p>
  </main>
</template>
