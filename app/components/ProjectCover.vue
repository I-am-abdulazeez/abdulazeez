<template>
  <div aria-hidden="true" class="cover">
    <svg class="cover__grid" preserveAspectRatio="xMidYMid slice" viewBox="0 0 320 180">
      <rect
        v-for="cell in cells"
        :key="cell.id"
        class="cover__cell"
        :class="{ 'cover__cell--on': cell.on }"
        height="34"
        rx="9"
        width="34"
        :x="cell.x"
        :y="cell.y"
      />
    </svg>
    <span class="cover__initials">{{ initials }}</span>
  </div>
</template>

<script setup lang="ts">
type ProjectCoverProps = {
  name: string;
};

const { name } = defineProps<ProjectCoverProps>();

const initials = computed(() =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join(""),
);

const cells = Array.from({ length: 8 * 5 }, (_, id) => ({
  id,
  on: [3, 9, 14, 20, 27, 33, 38].includes(id),
  x: (id % 8) * 40 + 2,
  y: Math.floor(id / 8) * 40 + 2,
}));
</script>

<style scoped>
.cover {
  position: relative;
  aspect-ratio: 16 / 9;
  background: var(--color-bg-secondary);
}

.cover__grid {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.cover__cell {
  fill: none;
  stroke: var(--color-border);
}

.cover__cell--on {
  fill: var(--color-accent-glow);
  stroke: var(--color-accent-glow);
}

.cover__initials {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: clamp(3rem, 9vw, 5rem);
  color: var(--color-accent);
}
</style>
