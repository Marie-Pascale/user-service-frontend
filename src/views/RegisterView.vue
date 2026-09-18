<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { createUser } from '../api/auth';

const router = useRouter();
const name = ref('Alice Tremblay');
const email = ref('alice@example.com');
const password = ref('secret123');
const status = ref('');

async function handleRegister() {
  status.value = 'Création du compte...';
  try {
    await createUser({
      name: name.value,
      email: email.value,
      auth_method: { provider: 'local', password: password.value },
    });
    status.value = 'Compte créé avec succès.';
    router.push('/login');
  } catch (error) {
    status.value = error.response?.data?.error || 'Échec de création du compte';
  }
}
</script>

<template>
  <main style="font-family: Arial, sans-serif; max-width: 480px; margin: 3rem auto; padding: 1rem;">
    <h1>Créer un compte</h1>
    <p>Inscrivez un nouvel usager via l’API.</p>

    <div style="margin-top: 1.25rem; border: 1px solid #ddd; padding: 1rem; border-radius: 8px;">
      <input v-model="name" placeholder="Nom" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
      <input v-model="email" placeholder="Email" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
      <input v-model="password" type="password" placeholder="Mot de passe" style="display:block; width:100%; padding:0.5rem; margin-bottom:0.75rem;" />
      <button @click="handleRegister" style="padding:0.5rem 1rem;">Créer un compte</button>
      <p style="margin-top:0.75rem;">{{ status }}</p>
    </div>

    <p style="margin-top:1rem;"><router-link to="/login">Retour à la connexion</router-link></p>
  </main>
</template>
