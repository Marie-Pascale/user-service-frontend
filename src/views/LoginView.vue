<script setup>
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useI18n } from '../i18n';

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const email = ref('alice@example.com');
const password = ref('secret123');
const status = ref('');
const expiredMessage = computed(() => (route.query.expired === '1' ? t('auth.expired') : ''));
const showExpired = ref(Boolean(route.query.expired === '1'));

function dismissExpired() {
  showExpired.value = false;
  const q = { ...route.query };
  delete q.expired;
  router.replace({ path: route.path, query: q });
}

async function handleLogin() {
  status.value = t('auth.loginProgress');
  try {
    await auth.signIn({ email: email.value, password: password.value });
    router.push('/dashboard');
  } catch (error) {
    status.value = auth.error || t('auth.loginFailed');
  }
}
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 480px; margin: 3rem auto; padding: 1rem;">
    <h1>{{ $t('auth.login') }}</h1>
    <p>{{ $t('auth.loginDescription') }}</p>

    <div style="position:relative;">
      <div v-if="showExpired" style="position:fixed; top:16px; left:50%; transform:translateX(-50%); background:#ffe6e6; color:#8b0000; border:1px solid #ffb3b3; padding:12px 16px; border-radius:6px; box-shadow:0 2px 8px rgba(0,0,0,0.08); z-index:1100; display:flex; gap:12px; align-items:center;">
        <div style="font-weight:600;">{{ expiredMessage }}</div>
        <button @click="dismissExpired" style="background:transparent; border:none; color:#8b0000; font-size:16px; cursor:pointer;">✕</button>
      </div>

      <div style="margin-top: 1.25rem; border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
        <input v-model="email" :placeholder="$t('common.email')" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
        <input v-model="password" type="password" :placeholder="$t('common.password')" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
        <button @click="handleLogin" style="padding:0.5rem 1rem;">{{ $t('auth.login') }}</button>
        <p style="margin-top:0.75rem; color:#c00;">{{ status }}</p>
      </div>
    </div>

    <p style="margin-top:1rem;"><router-link to="/register">{{ $t('auth.newUser') }}</router-link></p>
  </main>
</template>
