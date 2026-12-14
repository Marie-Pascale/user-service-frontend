<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { createUser } from '../api/auth';
import { useI18n } from '../i18n';

const router = useRouter();
const { t } = useI18n();
const name = ref('Alice Tremblay');
const email = ref('alice@example.com');
const password = ref('secret123');
const status = ref('');

async function handleRegister() {
  status.value = t('auth.creatingAccount');
  try {
    await createUser({
      name: name.value,
      email: email.value,
      auth_method: { provider: 'local', password: password.value },
    });
    status.value = t('auth.accountCreated');
    router.push('/login');
  } catch (error) {
    status.value = error.response?.data?.error || t('auth.accountCreateFailed');
  }
}
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 480px; margin: 3rem auto; padding: 1rem;">
    <h1>{{ $t('auth.register') }}</h1>
    <p>{{ $t('auth.registerDescription') }}</p>

    <div style="margin-top: 1.25rem; border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
      <input v-model="name" :placeholder="$t('common.name')" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
      <input v-model="email" :placeholder="$t('common.email')" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
      <input v-model="password" type="password" :placeholder="$t('common.password')" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
      <button @click="handleRegister" style="padding:0.5rem 1rem;">{{ $t('auth.register') }}</button>
      <p style="margin-top:0.75rem;">{{ status }}</p>
    </div>

    <p style="margin-top:1rem;"><router-link to="/login">{{ $t('auth.backToLogin') }}</router-link></p>
  </main>
</template>
