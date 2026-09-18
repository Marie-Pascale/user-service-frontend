<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getUser, createUser, updateUser } from '../api/users';

const route = useRoute();
const router = useRouter();
const isNew = route.name === 'user-create';
const loading = ref(false);
const status = ref('');
const user = ref({
  name: '',
  email: '',
  status: 'active',
});

async function loadUser() {
  if (isNew) {
    return;
  }

  loading.value = true;
  status.value = '';

  try {
    const response = await getUser(route.params.id);
    user.value = response.data;
  } catch (err) {
    status.value = err.response?.data?.error || 'Impossible de charger l’usager';
  } finally {
    loading.value = false;
  }
}

async function save() {
  loading.value = true;
  status.value = '';

  try {
    if (isNew) {
      await createUser({
        name: user.value.name,
        email: user.value.email,
        auth_method: { provider: 'local', password: user.value.password },
      });
      router.push('/users');
    } else {
      await updateUser(route.params.id, {
        name: user.value.name,
        email: user.value.email,
      });
      router.push('/users');
    }
  } catch (err) {
    status.value = err.response?.data?.error || 'Impossible d’enregistrer l’usager';
  } finally {
    loading.value = false;
  }
}

onMounted(loadUser);

watch(
  () => route.params.id,
  () => {
    if (!isNew) {
      loadUser();
    }
  }
);
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 640px; margin: 2rem auto; padding: 1rem;">
    <h1>{{ isNew ? 'Créer un usager' : 'Modifier un usager' }}</h1>
    <section style="border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <label style="display:block; margin-bottom:0.75rem;">
        Nom
        <input v-model="user.name" placeholder="Nom" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <label style="display:block; margin-bottom:0.75rem;">
        Courriel
        <input v-model="user.email" placeholder="Email" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <label v-if="isNew" style="display:block; margin-bottom:0.75rem;">
        Mot de passe
        <input v-model="user.password" type="password" placeholder="Mot de passe" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <label v-else style="display:block; margin-bottom:0.75rem;">
        Statut
        <select v-model="user.status" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;">
          <option value="active">active</option>
          <option value="suspended">suspended</option>
        </select>
      </label>

      <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
        <button @click="save" :disabled="loading" style="padding:0.5rem 1rem;">{{ isNew ? 'Créer' : 'Enregistrer' }}</button>
        <button @click="() => router.push('/users')" type="button" style="padding:0.5rem 1rem;">Retour</button>
      </div>
      <p style="margin-top:0.75rem; color:#c00;">{{ status }}</p>
    </section>
  </main>
</template>
