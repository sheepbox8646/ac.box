<script setup lang="ts">
import GiscusComments from '../components/GiscusComments.vue'
</script>

<template>
  <main class="content-page guestbook-page">
    <header class="page-heading">
      <h1>{{ $t('guestbook.title') }}</h1>
      <p>{{ $t('guestbook.description') }}</p>
    </header>

    <GiscusComments />
  </main>
</template>
