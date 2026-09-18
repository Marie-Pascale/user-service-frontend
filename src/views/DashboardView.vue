<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { getUsers } from '../api/auth';

const auth = useAuthStore();
const router = useRouter();
const users = ref([]);
const loadingUsers = ref(false);
const usersError = ref('');

async function loadUsers() {
  loadingUsers.value = true;
  usersError.value = '';
  try {
    const response = await getUsers();
    users.value = response.data || [];
  } catch (error) {
    usersError.value = error.response?.data?.error || 'Impossible de charger les usagers';
  } finally {
    loadingUsers.value = false;
  }
}

const loadError = ref('');

async function logout() {
  await auth.signOut();
  router.push('/login');
}

onMounted(async () => {
  if (!auth.isAuthenticated) {
    loadError.value = 'Aucune session active. Connectez-vous pour accéder au tableau de bord.';
    return;
  }

  try {
    await auth.fetchProfile();
    await loadUsers();
  } catch (error) {
    loadError.value = error.response?.data?.error || 'La session a expiré. Veuillez vous reconnecter.';
    router.push('/login');
  }
});
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 960px; margin: 2rem auto; padding: 1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
      <div>
        <h1>Tableau de bord</h1>
        <p v-if="auth.user">Connecté en tant que {{ auth.user.name }}</p>
      </div>
      <button @click="logout" style="padding:0.5rem 1rem;">Se déconnecter</button>
    </div>

    <section style="margin-top: 1.5rem; border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
      <h2>Navigation</h2>
      <p>Accédez aux différentes sections pour effectuer des actions CRUD.</p>
      <p v-if="loadError" style="color:#c00;">{{ loadError }}</p>

      <div style="display:flex; gap:1rem; flex-wrap:wrap; margin-top:1rem;">
        <div style="flex:1 1 220px; border:1px solid #eee; padding:1rem; border-radius:8px; background:#fafafa;">
          <h3>Usagers</h3>
          <p>Liste, création, modification et suppression des usagers.</p>
          <button @click="() => router.push('/users')" style="padding:0.5rem 1rem;" :disabled="Boolean(loadError)">Voir les usagers</button>
        </div>

        <div style="flex:1 1 220px; border:1px solid #eee; padding:1rem; border-radius:8px; background:#fafafa;">
          <h3>Permissions</h3>
          <p>Gérer les permissions RBAC de l'application.</p>
          <button @click="() => router.push('/permissions')" style="padding:0.5rem 1rem;" :disabled="Boolean(loadError)">Voir les permissions</button>
        </div>

        <div style="flex:1 1 220px; border:1px solid #eee; padding:1rem; border-radius:8px; background:#fafafa;">
          <h3>Rôles</h3>
          <p>Gérer les rôles et leurs permissions.</p>
          <button @click="() => router.push('/roles')" style="padding:0.5rem 1rem;" :disabled="Boolean(loadError)">Voir les rôles</button>
        </div>

        <div style="flex:1 1 220px; border:1px solid #eee; padding:1rem; border-radius:8px; background:#fafafa;">
          <h3>Groupes</h3>
          <p>Gérer les groupes d'usagers et assignations.</p>
          <button @click="() => router.push('/groups')" style="padding:0.5rem 1rem;" :disabled="Boolean(loadError)">Voir les groupes</button>
        </div>
      </div>
    </section>
  </main>
</template>
