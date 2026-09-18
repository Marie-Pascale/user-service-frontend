<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getRoles, deleteRole } from '../api/roles';

const router = useRouter();
const items = ref([]);
const loading = ref(false);
const error = ref('');

async function load() {
  loading.value = true;
  error.value = '';
  try {
    const res = await getRoles();
    items.value = res.data || [];
  } catch (err) {
    error.value = err.response?.data?.error || 'Impossible de charger les rôles';
    items.value = [];
  } finally {
    loading.value = false;
  }
}

async function remove(id) {
  if (!window.confirm('Supprimer définitivement ce rôle ?')) return;
  try {
    await deleteRole(id);
    await load();
  } catch (err) {
    error.value = err.response?.data?.error || 'Impossible de supprimer le rôle';
  }
}

onMounted(load);
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 960px; margin: 2rem auto; padding: 1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
      <div>
        <h1>Rôles</h1>
        <p>Gérer les rôles et leur association.</p>
      </div>
      <button @click="() => router.push('/roles/new')" style="padding:0.5rem 1rem;">Créer</button>
    </div>

    <section style="margin-top:1rem; border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <p v-if="loading">Chargement…</p>
      <p v-else-if="error" style="color: #c00;">{{ error }}</p>
      <table v-else-if="items.length" style="width:100%; border-collapse:collapse;">
        <thead>
          <tr>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">Nom</th>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">Description</th>
            <th style="text-align:right; padding:0.75rem; border-bottom:1px solid #ccc;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="it in items" :key="it.id" style="border-bottom:1px solid #eee;">
            <td style="padding:0.75rem;">{{ it.name }}</td>
            <td style="padding:0.75rem;">{{ it.description || '' }}</td>
            <td style="padding:0.75rem; text-align:right;">
              <button @click="() => router.push(`/roles/${it.id}/edit`)" style="margin-right:0.5rem; padding:0.4rem 0.75rem;">Modifier</button>
              <button @click="() => remove(it.id)" style="padding:0.4rem 0.75rem; background:#c00; color:#fff; border:none;">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else>Aucun rôle trouvé.</p>
    </section>
  </main>
</template>
