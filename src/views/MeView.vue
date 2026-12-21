<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import IntroEn from '../content/intro.en.md'
import IntroZhCN from '../content/intro.zh-CN.md'

const { locale } = useI18n()
const Intro = computed(() => (locale.value === 'zh-CN' ? IntroZhCN : IntroEn))
</script>

<template>
  <main class="me-page">
    <section class="profile" aria-labelledby="profile-name">
      <img
        class="avatar"
        src="/avatar.jpg"
        :alt="$t('me.avatarAlt')"
        width="132"
        height="132"
      />

      <div class="profile-body">
        <div class="intro">
          <h1 id="profile-name">Acbox</h1>
          <p>Developer · Founder</p>
        </div>

        <nav class="social-links" :aria-label="$t('me.socialLinks')">
          <a
            class="social-link social-github"
            href="https://github.com/sheepbox8646"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            data-tooltip="GitHub"
          >
            <span class="social-icon icon-github" aria-hidden="true"></span>
          </a>

          <a
            class="social-link social-x"
            href="https://x.com/AcboxLiu"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
            data-tooltip="X"
          >
            <span class="social-icon icon-x" aria-hidden="true"></span>
          </a>

          <a
            class="social-link social-telegram"
            href="https://t.me/acboxawa"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            data-tooltip="Telegram"
          >
            <span class="social-icon icon-telegram" aria-hidden="true"></span>
          </a>

          <a
            class="social-link social-email"
            href="mailto:me@ac.box"
            aria-label="Email"
            data-tooltip="me@ac.box"
          >
            <span class="social-icon icon-mail" aria-hidden="true"></span>
          </a>
        </nav>
      </div>
    </section>

    <component :is="Intro" />
  </main>
</template>
