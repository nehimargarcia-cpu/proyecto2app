<template>
  <RouterLink :to="item.ruta" class="menu-card" :style="{ '--accent-color': item.color }">
    <span class="icon-badge">
      <ion-icon :icon="item.icono" aria-hidden="true" />
    </span>
    <span class="menu-label">{{ item.nombre }}</span>
  </RouterLink>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';

defineProps({
  item: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
.menu-card {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px solid #e8ecf2;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
  color: inherit;
  cursor: pointer;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.menu-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12);
}

.icon-badge {
  display: grid;
  width: 68px;
  height: 68px;
  place-items: center;
  border-radius: 20px;
  background: color-mix(in srgb, var(--accent-color) 12%, white);
  color: var(--accent-color);
}

.icon-badge ion-icon {
  font-size: 34px;
}

.menu-label {
  text-align: center;
  color: #1e293b;
  font-size: 15px;
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .menu-card {
    transition: none;
  }
}
</style>
