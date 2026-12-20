<template>
  <section aria-label="Highlights" class="container stats">
    <ul ref="list" class="bento">
      <li
        v-for="(stat, index) in stats"
        :key="stat.label"
        class="tile span-3 stats__tile"
        :class="{ 'stats__tile--accent': stat.accent }"
      >
        <p class="heading stats__value">
          {{ formatted(index) }}{{ stat.suffix }}
        </p>
        <p class="stats__label">{{ stat.label }}</p>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
type Stat = {
  accent?: boolean;
  label: string;
  suffix?: string;
  value: number;
};

const stats: Stat[] = [
  { label: "years in production", suffix: "+", value: 7 },
  { label: "GitHub stars on Stunk", suffix: "+", value: 173 },
  { accent: true, label: "weekly npm downloads", suffix: "+", value: 1800 },
  { label: "open-source contributors", value: 8 },
];

const DURATION = 1400;

const list = ref<HTMLElement | null>(null);
const current = ref<number[]>(stats.map((stat) => stat.value));

const formatted = (index: number) =>
  Math.round(current.value[index] ?? 0).toLocaleString("en-US");

function animate() {
  const start = performance.now();

  const tick = (now: number) => {
    const progress = Math.min((now - start) / DURATION, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    current.value = stats.map((stat) => stat.value * eased);
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  current.value = stats.map(() => 0);

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      animate();
    },
    { threshold: 0.4 },
  );

  if (list.value) observer.observe(list.value);
  onBeforeUnmount(() => observer.disconnect());
});
</script>

<style scoped>
.stats {
  padding-block: 0 1rem;
}

.stats__tile {
  padding: 1.25rem;
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.stats__tile:hover {
  transform: translateY(-4px);
  border-color: var(--color-accent);
}

.stats__tile--accent {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-on-accent);
}

.stats__value {
  font-size: clamp(2rem, 6vw, 3rem);
  font-variant-numeric: tabular-nums;
}

.stats__label {
  margin-top: 0.5rem;
  font-size: 0.95rem;
  color: var(--color-muted);
}

.stats__tile--accent .stats__label {
  color: inherit;
}

@media (min-width: 900px) {
  .stats__tile {
    padding: 1.75rem;
  }
}
</style>
