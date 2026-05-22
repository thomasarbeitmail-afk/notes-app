<template>
  <div>
    <h1>Connexion</h1>
    <input v-model="email" type="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Mot de passe" />
    <button @click="login">Se connecter</button>
    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script setup>
const email = ref('')
const password = ref('')
const error = ref('')

async function login() {
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value }
    })
    navigateTo('/')
  } catch (e) {
    error.value = e.data?.message ?? 'Erreur inconnue'
  }
}
</script>