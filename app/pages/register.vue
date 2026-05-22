<template>
  <div>
    <h1>Inscription</h1>
    <input v-model="email" type="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Mot de passe" />
    <button @click="register">S'inscrire</button>
    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script setup>
const email = ref('')
const password = ref('')
const error = ref('')

async function register() {
  try {
    await $fetch('/api/auth/register', {
      method: 'POST',
      body: { email: email.value, password: password.value }
    })
    navigateTo('/')
  } catch (e) {
    error.value = e.data?.message ?? 'Erreur inconnue'
  }
}
</script>