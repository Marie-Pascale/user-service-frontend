<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getGroup, createGroup, updateGroup } from '../api/groups';

const route = useRoute();
const router = useRouter();
const isNew = route.name === 'group-create';
const loading = ref(false);
const status = ref('');
const item = ref({ name: '', description: '' });

async function load() {
  if (isNew) return;
  loading.value = true;
  status.value = '';
  try {
    const res = await getGroup(route.params.id);
    item.value = res.data;
  } catch (err) {
    status.value = err.response?.data?.error || 'Impossible de charger le groupe';
  } finally {
    loading.value = false;
  }
}

async function save() {
  loading.value = true;
  status.value = '';
  try {
    if (isNew) {
      await createGroup({ name: item.value.name, description: item.value.description });
    } else {
      await updateGroup(route.params.id, { name: item.value.name, description: item.value.description });
    }
    router.push('/groups');
  } catch (err) {
    status.value = err.response?.data?.error || 'Impossible d’enregistrer le groupe';
  } finally {
    loading.value = false;
  }
}

onMounted(load);
watch(() => route.params.id, () => { if (!isNew) load(); });
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 640px; margin: 2rem auto; padding: 1rem;">
    <h1>{{ isNew ? 'Créer un groupe' : 'Modifier le groupe' }}</h1>
    <section style="border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <label style="display:block; margin-bottom:0.75rem;">Nom
        <input v-model="item.name" placeholder="Nom" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <label style="display:block; margin-bottom:0.75rem;">Description
        <input v-model="item.description" placeholder="Description" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
        <button @click="save" :disabled="loading" style="padding:0.5rem 1rem;">{{ isNew ? 'Créer' : 'Enregistrer' }}</button>
        <button @click="() => router.push('/groups')" type="button" style="padding:0.5rem 1rem;">Retour</button>
      </div>
      <p style="margin-top:0.75rem; color:#c00;">{{ status }}</p>
    </section>
  </main>
</template>
