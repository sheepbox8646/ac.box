<script setup lang="ts">
import ProjectCard from '../components/ProjectCard.vue'
import { projectCategories } from '../data/projects'
</script>

<template>
  <main class="content-page projects-page">
    <header class="page-heading">
      <h1>{{ $t('projects.title') }}</h1>
      <p>{{ $t('projects.description') }}</p>
    </header>

    <section
      v-for="category in projectCategories"
      :key="category.id"
      class="project-category"
      :aria-labelledby="`category-${category.id}`"
    >
      <h2 :id="`category-${category.id}`">
        {{ $t(`projects.categories.${category.id}`) }}
      </h2>
      <div class="project-list">
        <ProjectCard
          v-for="project in category.projects"
          :key="project.name"
          :project="project"
        />
      </div>
    </section>
  </main>
</template>
