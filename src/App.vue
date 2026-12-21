<template>
  <div class="site-shell">
    <header class="site-header">
      <nav class="site-nav" :aria-label="$t('nav.label')">
        <RouterLink to="/">{{ $t('nav.me') }}</RouterLink>
        <RouterLink to="/projects">{{ $t('nav.projects') }}</RouterLink>
        <RouterLink to="/guestbook">{{ $t('nav.guestbook') }}</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>
