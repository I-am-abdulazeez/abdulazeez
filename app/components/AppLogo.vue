<template>
  <span
    aria-hidden="true"
    class="logo"
    :style="{ '--logo-size': `${size}px` }"
  >
    <span class="logo__text">aa<span class="logo__dot">.</span></span>
  </span>
</template>

<script setup lang="ts">
type AppLogoProps = {
  size?: number;
};

const { size = 40 } = defineProps<AppLogoProps>();
</script>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: var(--logo-size);
  height: var(--logo-size);
  border-radius: 28%;
  background: var(--color-accent);
  color: var(--color-on-accent);
  font-family: var(--font-body);
  font-weight: 700;
  font-size: calc(var(--logo-size) * 0.6);
  letter-spacing: -0.06em;
  line-height: 1;
}

.logo__text {
  margin-top: calc(var(--logo-size) * -0.04);
}

.logo__dot {
  opacity: 0.7;
}
</style>
