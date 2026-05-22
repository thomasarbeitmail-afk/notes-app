<template>
  <div>
    <h1 class="text-red-500">Mes notes</h1>
    <input v-model="search" placeholder="Rechercher..." />
    <select v-model="selectedTagId">
      <option value="">Tous les tags</option>
      <option v-for="tag in tags" :key="tag.id" :value="tag.id">
        {{ tag.name }}
      </option>
    </select>
    <button @click="logout">Se déconnecter</button>
    <button @click="createRandomNotes">Creer une note random</button>
    <button @click="createRandomTag">Créer un tag random</button>
    <ul>
      <li v-for="note in notes" :key="note.id">
  {{ note.title }} {{ note.archived }}
        <button @click="archiveNote(note.id)">Archiver</button>
        <select @change="assignTag(note.id, ($event.target as HTMLSelectElement).value)">
          <option value="">Assigner un tag</option>
          <option v-for="tag in tags" :key="tag.id" :value="tag.id">
            {{ tag.name }}
          </option>
        </select>
        <span v-for="tag in note.tags" :key="tag.id">{{ tag.name }}</span>
      </li>
    </ul>
    <p v-if="notes?.length === 0">Aucune note pour l'instant</p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const search = ref('')
const selectedTagId = ref('')

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  navigateTo('/login')
}

async function createRandomNotes() {
  const titles = [
    'Idées de projet', 'Todo du jour', 'Notes de réunion',
    'Lecture en cours', 'Recette à tester', 'Objectifs de la semaine'
  ]
  const contents = [
    'Contenu à compléter...', 'À rédiger plus tard', 'Notes importantes ici'
  ]

  const randomTitle = titles[Math.floor(Math.random() * titles.length)]
  const randomContent = contents[Math.floor(Math.random() * contents.length)]

  await $fetch('/api/notes', {
    method: 'POST',
    body: { title: randomTitle, content: randomContent }
  })
  refresh()
}

async function createRandomTag() {
  const tags = [
    'Dev', 'React', 'Vue', 'TypeScript', 'Design',
    'Cooking', 'Travel', 'Fitness', 'Health', 'Personal'
  ]

  const randomTag = tags[Math.floor(Math.random() * tags.length)]

  await $fetch('/api/tags', {
    method: 'POST',
    body: { name: randomTag }
  })
  refresh()
}

async function archiveNote(noteId: string) {
  await $fetch(`/api/notes/${noteId}/archive`, {
    method: 'POST'
  })
  refresh();
}

const { data: tags } = await useFetch('/api/tags')

const { data: notes, refresh } = await useFetch('/api/notes', {
  query: { search, tagId: selectedTagId }
})

async function assignTag(noteId: string, tagId: string) {
  if (!tagId) return
  await $fetch(`/api/notes/${noteId}/tags`, {
    method: 'POST',
    body: { tagId }
  })
  refresh()
}
</script>