<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getUsers, deleteUser } from '../api/users';
import { useI18n } from '../i18n';

const router = useRouter();
const { t } = useI18n();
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
    error.value = err.response?.data?.error || t('users.loadFailed');
    users.value = [];
  } finally {
    loading.value = false;
  }
}

async function removeUser(id) {
  if (!window.confirm(t('users.deleteConfirm'))) {
    return;
  }

  try {
    await deleteUser(id);
    await loadUsers();
  } catch (err) {
    error.value = err.response?.data?.error || t('users.deleteFailed');
  }
}

onMounted(loadUsers);
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 960px; margin: 2rem auto; padding: 1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
      <div>
        <h1>{{ $t('users.title') }}</h1>
        <p>{{ $t('users.intro') }}</p>
      </div>
      <button @click="() => router.push('/users/new')" style="padding:0.5rem 1rem;">{{ $t('users.create') }}</button>
    </div>

    <section style="margin-top:1rem; border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <p v-if="loading">{{ $t('common.loading') }}</p>
      <p v-else-if="error" style="color: #c00;">{{ error }}</p>
      <table v-else-if="users.length" style="width:100%; border-collapse:collapse;">
        <thead>
          <tr>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.name') }}</th>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.email') }}</th>
            <th style="text-align:left; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.status') }}</th>
            <th style="text-align:right; padding:0.75rem; border-bottom:1px solid #ccc;">{{ $t('common.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id" style="border-bottom:1px solid #eee;">
            <td style="padding:0.75rem;">{{ user.name }}</td>
            <td style="padding:0.75rem;">{{ user.email }}</td>
            <td style="padding:0.75rem;">{{ user.status || $t('common.unknown') }}</td>
            <td style="padding:0.75rem; text-align:right;">
              <button @click="() => router.push(`/users/${user.id}/edit`)" style="margin-right:0.5rem; padding:0.4rem 0.75rem;">{{ $t('common.edit') }}</button>
              <button @click="() => removeUser(user.id)" style="padding:0.4rem 0.75rem; background:#c00; color:#fff; border:none;">{{ $t('common.delete') }}</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else>{{ $t('users.noUsers') }}</p>
    </section>
  </main>
</template>
