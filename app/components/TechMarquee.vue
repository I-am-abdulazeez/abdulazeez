<template>
  <section aria-label="Technologies" class="container marquee">
    <div class="marquee__track">
      <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2" class="marquee__list">
        <li v-for="tech in technologies" :key="tech" class="marquee__item">
          <span aria-hidden="true" class="marquee__dot" />
          {{ tech }}
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const technologies: string[] = [
  "React",
  "Vue 3",
  "Nuxt",
  "Next.js",
  "TypeScript",
  "React Native",
  "Stunk",
  "TanStack Query",
  "Tailwind",
  "HeroUI",
  "Figma",
  "WebSockets",
];
</script>

<style scoped>
.marquee {
  padding-block: 0 1rem;
}

.marquee__track {
  display: flex;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-card);
}

.marquee__list {
  display: flex;
  flex-shrink: 0;
  min-width: 100%;
  animation: scroll 32s linear infinite;
}

.marquee__track:hover .marquee__list {
  animation-play-state: paused;
}

.marquee__item {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.1rem 1.25rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.marquee__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-accent);
}

@keyframes scroll {
  to {
    transform: translateX(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    flex-wrap: wrap;
  }

  .marquee__list {
    flex-wrap: wrap;
    animation: none;
  }
}
</style>
