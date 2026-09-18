<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getPermission, createPermission, deletePermission } from '../api/permissions';
import { getServices } from '../api/services';

const route = useRoute();
const router = useRouter();
const isNew = route.name === 'permission-create';
const loading = ref(false);
const status = ref('');
const item = ref({ key: '', description: '', service_id: null });

const services = ref([]);
const loadingServices = ref(false);
const servicesError = ref('');

async function loadServices() {
  loadingServices.value = true;
  servicesError.value = '';
  try {
    const res = await getServices();
    services.value = res.data || [];
    // default selection: route.query.service_id or first service
    const qService = route.query.service_id;
    if (!item.value.service_id) {
      if (qService) item.value.service_id = qService;
      else if (services.value.length) item.value.service_id = services.value[0].id;
    }
  } catch (err) {
    servicesError.value = err.response?.data?.error || 'Impossible de charger les services';
    services.value = [];
  } finally {
    loadingServices.value = false;
  }
}

async function load() {
  if (isNew) return;
  loading.value = true;
  status.value = '';
  try {
    const res = await getPermission(route.params.id);
    item.value = res.data;
  } catch (err) {
    status.value = err.response?.data?.error || 'Impossible de charger la permission';
  } finally {
    loading.value = false;
  }
}

async function save() {
  loading.value = true;
  status.value = '';
  try {
    if (!item.value.service_id) {
      throw new Error('Le champ service_id est requis');
    }
    if (!item.value.key) {
      throw new Error('Le champ key est requis');
    }

    const payload = { key: item.value.key, description: item.value.description, service_id: item.value.service_id };
    if (!isNew) {
      status.value = 'Modification non autorisée pour une permission existante.';
      return;
    }

    await createPermission(payload);

    // Return to the permissions list and preserve the selected service in the query
    const q = item.value.service_id ? { service_id: item.value.service_id } : {};
    router.push({ path: '/permissions', query: q });
  } catch (err) {
    status.value = err.response?.data?.error || 'Impossible d’enregistrer la permission';
  } finally {
    loading.value = false;
  }
}

async function remove() {
  if (!window.confirm('Supprimer définitivement cette permission ?')) return;
  try {
    await deletePermission(route.params.id);
    const q = item.value.service_id ? { service_id: item.value.service_id } : {};
    router.push({ path: '/permissions', query: q });
  } catch (err) {
    status.value = err.response?.data?.error || 'Impossible de supprimer la permission';
  }
}

onMounted(async () => {
  await loadServices();
  await load();
});

watch(() => route.params.id, () => { if (!isNew) load(); });
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 640px; margin: 2rem auto; padding: 1rem;">
    <h1>{{ isNew ? 'Créer une permission' : 'Modifier la permission' }}</h1>
    <section style="border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <label style="display:block; margin-bottom:0.75rem;">Service
        <select v-model="item.service_id" :disabled="!isNew" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;">
          <option v-for="s in services" :key="s.id" :value="s.id">{{ s.name || s.id }}</option>
        </select>
      </label>

      <label style="display:block; margin-bottom:0.75rem;">Clé (key)
        <input v-model="item.key" :readonly="!isNew" placeholder="orders:read" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>

      <label style="display:block; margin-bottom:0.75rem;">Description
        <input v-model="item.description" :readonly="!isNew" placeholder="Description" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
        <button v-if="isNew" @click="save" :disabled="loading" style="padding:0.5rem 1rem;">Créer</button>
        <button v-else style="padding:0.5rem 1rem; background:#ddd; color:#666; border:none; cursor:not-allowed;" title="Modification non autorisée">Modifier non autorisé</button>
        <button v-if="!isNew" @click="remove" style="padding:0.5rem 1rem; background:#c00; color:#fff; border:none;">Supprimer</button>
        <button @click="() => router.push({ path: '/permissions', query: item.service_id ? { service_id: item.service_id } : (route.query.service_id ? { service_id: route.query.service_id } : {}) })" type="button" style="padding:0.5rem 1rem;">Retour</button>
      </div>
      <p style="margin-top:0.75rem; color:#c00;">{{ status }}</p>
    </section>
  </main>
</template>
