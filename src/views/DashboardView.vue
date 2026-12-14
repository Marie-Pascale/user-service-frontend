<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { getUsers } from '../api/auth';
import { useI18n } from '../i18n';

const auth = useAuthStore();
const router = useRouter();
const { t } = useI18n();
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
    usersError.value = error.response?.data?.error || t('users.loadFailed');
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
    loadError.value = t('dashboard.noSession');
    return;
  }

  try {
    await auth.fetchProfile();
    await loadUsers();
  } catch (error) {
    loadError.value = error.response?.data?.error || t('dashboard.expiredSession');
    router.push('/login');
  }
});
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 960px; margin: 2rem auto; padding: 1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
      <div>
        <h1>{{ $t('dashboard.title') }}</h1>
        <p v-if="auth.user">{{ $t('dashboard.connectedAs', { name: auth.user.name }) }}</p>
      </div>
      <button @click="logout" style="padding:0.5rem 1rem;">{{ $t('common.logout') }}</button>
    </div>

    <section style="margin-top: 1.5rem; border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
      <h2>{{ $t('dashboard.navigation') }}</h2>
      <p>{{ $t('dashboard.intro') }}</p>
      <p v-if="loadError" style="color:#c00;">{{ loadError }}</p>

      <div style="display:flex; gap:1rem; flex-wrap:wrap; margin-top:1rem;">
        <div style="flex:1 1 220px; border:1px solid #eee; padding:1rem; border-radius:8px; background:#fafafa;">
          <h3>{{ $t('common.users') }}</h3>
          <p>{{ $t('dashboard.usersDescription') }}</p>
          <button @click="() => router.push('/users')" style="padding:0.5rem 1rem;" :disabled="Boolean(loadError)">{{ $t('dashboard.viewUsers') }}</button>
        </div>

        <div style="flex:1 1 220px; border:1px solid #eee; padding:1rem; border-radius:8px; background:#fafafa;">
          <h3>{{ $t('common.permissions') }}</h3>
          <p>{{ $t('dashboard.permissionsDescription') }}</p>
          <button @click="() => router.push('/permissions')" style="padding:0.5rem 1rem;" :disabled="Boolean(loadError)">{{ $t('dashboard.viewPermissions') }}</button>
        </div>

        <div style="flex:1 1 220px; border:1px solid #eee; padding:1rem; border-radius:8px; background:#fafafa;">
          <h3>{{ $t('common.roles') }}</h3>
          <p>{{ $t('dashboard.rolesDescription') }}</p>
          <button @click="() => router.push('/roles')" style="padding:0.5rem 1rem;" :disabled="Boolean(loadError)">{{ $t('dashboard.viewRoles') }}</button>
        </div>

        <div style="flex:1 1 220px; border:1px solid #eee; padding:1rem; border-radius:8px; background:#fafafa;">
          <h3>{{ $t('common.groups') }}</h3>
          <p>{{ $t('dashboard.groupsDescription') }}</p>
          <button @click="() => router.push('/groups')" style="padding:0.5rem 1rem;" :disabled="Boolean(loadError)">{{ $t('dashboard.viewGroups') }}</button>
        </div>
      </div>
    </section>
  </main>
</template>
