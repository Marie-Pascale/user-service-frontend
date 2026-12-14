<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getRole, createRole, updateRole } from '../api/roles';
import { useI18n } from '../i18n';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const isNew = route.name === 'role-create';
const loading = ref(false);
const status = ref('');
const item = ref({ name: '', description: '' });

async function load() {
  if (isNew) return;
  loading.value = true;
  status.value = '';
  try {
    const res = await getRole(route.params.id);
    item.value = res.data;
  } catch (err) {
    status.value = err.response?.data?.error || t('roles.loadFailedForm');
  } finally {
    loading.value = false;
  }
}

async function save() {
  loading.value = true;
  status.value = '';
  try {
    if (isNew) {
      await createRole({ name: item.value.name, description: item.value.description });
    } else {
      await updateRole(route.params.id, { name: item.value.name, description: item.value.description });
    }
    router.push('/roles');
  } catch (err) {
    status.value = err.response?.data?.error || t('roles.saveFailed');
  } finally {
    loading.value = false;
  }
}

onMounted(load);
watch(() => route.params.id, () => { if (!isNew) load(); });
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 640px; margin: 2rem auto; padding: 1rem;">
    <h1>{{ isNew ? $t('roles.createTitle') : $t('roles.editTitle') }}</h1>
    <section style="border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <label style="display:block; margin-bottom:0.75rem;">{{ $t('common.name') }}
        <input v-model="item.name" :placeholder="$t('common.name')" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <label style="display:block; margin-bottom:0.75rem;">{{ $t('common.description') }}
        <input v-model="item.description" :placeholder="$t('common.description')" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
        <button @click="save" :disabled="loading" style="padding:0.5rem 1rem;">{{ isNew ? $t('common.create') : $t('common.save') }}</button>
        <button @click="() => router.push('/roles')" type="button" style="padding:0.5rem 1rem;">{{ $t('common.back') }}</button>
      </div>
      <p style="margin-top:0.75rem; color:#c00;">{{ status }}</p>
    </section>
  </main>
</template>
