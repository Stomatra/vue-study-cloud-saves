<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <main class="container">
    <nav class="nav">
      <RouterLink to="/" class="link">Todos</RouterLink>
      <RouterLink to="/stats" class="link">Stats</RouterLink>
    </nav>

    <RouterView />
  </main>
</template>

<style scoped>
.container {
  max-width: 720px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
}

.nav {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.link {
  text-decoration: none;
  color: #0969da;
}

.link.router-link-active {
  font-weight: 700;
}
</style>