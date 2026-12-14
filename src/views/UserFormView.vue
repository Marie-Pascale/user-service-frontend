<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getUser, createUser, updateUser } from '../api/users';
import { useI18n } from '../i18n';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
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
    status.value = err.response?.data?.error || t('users.loadFailedForm');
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
    status.value = err.response?.data?.error || t('users.saveFailed');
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
    <h1>{{ isNew ? $t('users.createTitle') : $t('users.editTitle') }}</h1>
    <section style="border:1px solid #ddd; padding:1rem; border-radius:8px;">
      <label style="display:block; margin-bottom:0.75rem;">
        {{ $t('common.name') }}
        <input v-model="user.name" :placeholder="$t('common.name')" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <label style="display:block; margin-bottom:0.75rem;">
        {{ $t('common.email') }}
        <input v-model="user.email" :placeholder="$t('common.email')" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <label v-if="isNew" style="display:block; margin-bottom:0.75rem;">
        {{ $t('common.password') }}
        <input v-model="user.password" type="password" :placeholder="$t('common.password')" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;" />
      </label>
      <label v-else style="display:block; margin-bottom:0.75rem;">
        {{ $t('common.status') }}
        <select v-model="user.status" style="display:block; width:100%; padding:0.5rem; margin-top:0.25rem;">
          <option value="active">{{ $t('common.active') }}</option>
          <option value="suspended">{{ $t('common.suspended') }}</option>
        </select>
      </label>

      <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
        <button @click="save" :disabled="loading" style="padding:0.5rem 1rem;">{{ isNew ? $t('common.create') : $t('common.save') }}</button>
        <button @click="() => router.push('/users')" type="button" style="padding:0.5rem 1rem;">{{ $t('common.back') }}</button>
      </div>
      <p style="margin-top:0.75rem; color:#c00;">{{ status }}</p>
    </section>
  </main>
</template>
