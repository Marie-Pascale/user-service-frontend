<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getUsers, deleteUser } from '../api/users';

const router = useRouter();
const users = ref([]);
const loading = ref(false);
const error = ref('');

async function loadUsers() {
  loading.value = true;
  error.value = '';
  try {
    const response = await getUsers();
    users.value = response.data || [];
  } catch (err) {
    error.value = err.response?.data?.error || 'Impossible de charger les usagers';
    users.value = [];
  } finally {
    loading.value = false;
  }
}

async function removeUser(id) {
  if (!window.confirm('Supprimer définitivement cet usager ?')) {
    return;
  }

  try {
    await deleteUser(id);
    await loadUsers();
  } catch (err) {
    error.value = err.response?.data?.error || 'Impossible de supprimer cet usager';
  }
}

onMounted(loadUsers);
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 960px; margin: 2rem auto; padding: 1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
      <div>
        <h1>Usagers</h1>
        <p>Liste, modification et suppression des usagers.</p>
      </div>
      <button @click="() => router.push('/users/new')" style="padding:0.5rem 1rem;">Créer un usager</button>
    </div>

    <section style="margin-top:1rem; border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <p v-if="loading">Chargement…</p>
      <p v-else-if="error" style="color: #c00;">{{ error }}</p>
      <table v-else-if="users.length" style="width:100%; border-collapse:collapse;">
        <thead>
          <tr>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">Nom</th>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">Email</th>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">Statut</th>
            <th style="text-align:right; padding:0.75rem; border-bottom:1px solid #ccc;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id" style="border-bottom:1px solid #eee;">
            <td style="padding:0.75rem;">{{ user.name }}</td>
            <td style="padding:0.75rem;">{{ user.email }}</td>
            <td style="padding:0.75rem;">{{ user.status || 'unknown' }}</td>
            <td style="padding:0.75rem; text-align:right;">
              <button @click="() => router.push(`/users/${user.id}/edit`)" style="margin-right:0.5rem; padding:0.4rem 0.75rem;">Modifier</button>
              <button @click="() => removeUser(user.id)" style="padding:0.4rem 0.75rem; background:#c00; color:#fff; border:none;">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else>Aucun usager n’a été trouvé.</p>
    </section>
  </main>
</template>
