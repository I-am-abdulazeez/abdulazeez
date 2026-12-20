<template>
  <div aria-hidden="true" class="pattern">
    <span
      v-for="cell in cells"
      :key="cell.id"
      class="pattern__cell"
      :class="{
        'pattern__cell--filled': cell.filled,
        'pattern__cell--live': cell.live,
      }"
      :style="{ '--delay': `${cell.delay}s` }"
    />
  </div>
</template>

<script setup lang="ts">
type Cell = {
  delay: number;
  filled: boolean;
  id: number;
  live: boolean;
};

const COLUMNS = 6;
const ROWS = 2;
const LIVE = new Set([1, 4, 7, 10]);
const FILLED = new Set([2, 6, 11]);

const cells: Cell[] = Array.from({ length: COLUMNS * ROWS }, (_, id) => ({
  delay: (id * 0.37) % 4,
  filled: FILLED.has(id),
  id,
  live: LIVE.has(id),
}));
</script>

<style scoped>
.pattern {
  position: absolute;
  top: -24px;
  right: -24px;
  display: grid;
  grid-template-columns: repeat(6, 56px);
  gap: 12px;
  pointer-events: none;
}

.pattern__cell {
  width: 56px;
  height: 56px;
  border: 1px solid var(--color-line);
  border-radius: 16px;
}

.pattern__cell--filled {
  background: var(--color-chip);
  border-color: var(--color-chip);
}

.pattern__cell--live {
  background: var(--color-chip);
  border-color: var(--color-chip);
  animation: pulse 4s ease-in-out infinite;
  animation-delay: var(--delay);
}

@keyframes pulse {
  0%,
  100% {
    background: transparent;
    border-color: var(--color-line);
  }
  50% {
    background: var(--color-chip);
    border-color: var(--color-accent);
  }
}

@media (max-width: 899px) {
  .pattern {
    opacity: 0.45;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pattern__cell--live {
    animation: none;
  }
}
</style>
