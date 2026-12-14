<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getRoles, deleteRole } from '../api/roles';
import { useI18n } from '../i18n';

const router = useRouter();
const { t } = useI18n();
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
    error.value = err.response?.data?.error || t('roles.loadFailed');
    items.value = [];
  } finally {
    loading.value = false;
  }
}

async function remove(id) {
  if (!window.confirm(t('roles.deleteConfirm'))) return;
  try {
    await deleteRole(id);
    await load();
  } catch (err) {
    error.value = err.response?.data?.error || t('roles.deleteFailed');
  }
}

onMounted(load);
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 960px; margin: 2rem auto; padding: 1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
      <div>
        <h1>{{ $t('roles.title') }}</h1>
        <p>{{ $t('roles.intro') }}</p>
      </div>
      <button @click="() => router.push('/roles/new')" style="padding:0.5rem 1rem;">{{ $t('common.create') }}</button>
    </div>

    <section style="margin-top:1rem; border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <p v-if="loading">{{ $t('common.loading') }}</p>
      <p v-else-if="error" style="color: #c00;">{{ error }}</p>
      <table v-else-if="items.length" style="width:100%; border-collapse:collapse;">
        <thead>
          <tr>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.name') }}</th>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.description') }}</th>
            <th style="text-align:right; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="it in items" :key="it.id" style="border-bottom:1px solid #eee;">
            <td style="padding:0.75rem;">{{ it.name }}</td>
            <td style="padding:0.75rem;">{{ it.description || '' }}</td>
            <td style="padding:0.75rem; text-align:right;">
              <button @click="() => router.push(`/roles/${it.id}/edit`)" style="margin-right:0.5rem; padding:0.4rem 0.75rem;">{{ $t('common.edit') }}</button>
              <button @click="() => remove(it.id)" style="padding:0.4rem 0.75rem; background:#c00; color:#fff; border:none;">{{ $t('common.delete') }}</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else>{{ $t('roles.noRoles') }}</p>
    </section>
  </main>
</template>
